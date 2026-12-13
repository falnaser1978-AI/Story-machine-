// Server-only: reads Arabic story text aloud with Gemini's text-to-speech model.
// The API key and voice come from the environment, never from the page.

export const geminiKey = () => (process.env.GEMINI_API_KEY || "").trim();
/** Gemini speech reads the Arabic stories when a key is set. */
export const geminiOn = () => Boolean(geminiKey());
/** A prebuilt Gemini voice name, such as Kore, Puck or Charon. */
export const geminiVoice = () => (process.env.GEMINI_VOICE_AR || "Kore").trim();
export const geminiModel = () => (process.env.GEMINI_TTS_MODEL || "gemini-2.5-flash-preview-tts").trim();

export class GeminiSpeechError extends Error {
  constructor(message: string, public status = 502) {
    super(message);
  }
}

/** Gemini returns raw 16-bit mono PCM at 24 kHz. A WAV header lets the browser play it. */
function pcmToWav(pcm: Uint8Array, rate = 24000): ArrayBuffer {
  const out = new ArrayBuffer(44 + pcm.length);
  const v = new DataView(out);
  const str = (o: number, s: string) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  str(0, "RIFF");
  v.setUint32(4, 36 + pcm.length, true);
  str(8, "WAVE");
  str(12, "fmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true); // PCM
  v.setUint16(22, 1, true); // mono
  v.setUint32(24, rate, true);
  v.setUint32(28, rate * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  str(36, "data");
  v.setUint32(40, pcm.length, true);
  new Uint8Array(out, 44).set(pcm);
  return out;
}

/** Reads Arabic text aloud and returns a WAV file. */
export async function speakArabicWithGemini(text: string): Promise<ArrayBuffer> {
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(geminiModel())}:generateContent`, {
    method: "POST",
    signal: AbortSignal.timeout(60000),
    headers: { "Content-Type": "application/json", "x-goog-api-key": geminiKey() },
    body: JSON.stringify({
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: geminiVoice() } } },
      },
    }),
  });
  if (!r.ok) {
    const detail = (await r.text().catch(() => "")).slice(0, 300);
    console.error("[speak:gemini]", r.status, detail);
    const why = ({
      400: "Gemini didn't accept that text.",
      403: "Gemini refused the request. Check GEMINI_API_KEY.",
      404: "Gemini couldn't find that speech model. Check GEMINI_TTS_MODEL.",
      429: "The storyteller is busy. Try again in a moment.",
    } as Record<number, string>)[r.status] || `Gemini error ${r.status}.`;
    throw new GeminiSpeechError(why, r.status === 429 ? 429 : 502);
  }
  const data = (await r.json()) as { candidates?: { content?: { parts?: { inlineData?: { data?: string; mimeType?: string } }[] } }[] };
  const audio = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)?.inlineData;
  if (!audio?.data) throw new GeminiSpeechError("Gemini returned no audio.", 502);
  const bytes = Uint8Array.from(Buffer.from(audio.data, "base64"));
  // Older speech models send raw sound (audio/L16;rate=24000); newer ones send a finished WAV file.
  if (Buffer.from(bytes.subarray(0, 4)).toString("latin1") === "RIFF") return bytes.slice().buffer;
  return pcmToWav(bytes, Number(/rate=(\d+)/.exec(audio.mimeType || "")?.[1]) || 24000);
}
