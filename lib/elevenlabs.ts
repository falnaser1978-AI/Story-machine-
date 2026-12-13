// Server-only: turns story text into speech with ElevenLabs.
// The API key and voice come from the environment, never from the page.

import { makeLimiter } from "./limit";

export const voiceKey = () => (process.env.ELEVENLABS_API_KEY || "").trim();
export const voiceId = () => (process.env.ELEVENLABS_VOICE_ID || "").trim();
/** Arabic stories can have their own voice (ELEVENLABS_VOICE_ID_AR); otherwise the main voice reads them too. */
export const arabicVoiceId = () => (process.env.ELEVENLABS_VOICE_ID_AR || "").trim();
export type SpeechLang = "en" | "ar";
/** eleven_multilingual_v2 speaks both English and Arabic. */
export const voiceModel = () => (process.env.ELEVENLABS_MODEL || "eleven_multilingual_v2").trim();
export const voiceOn = () => Boolean(voiceKey() && voiceId());

/** Longest text one request may read aloud. Built-in scenes are under 800 characters; AI scenes can reach about 3,800. */
export const MAX_CHARS = 4000;

/** Scenes one visitor may hear per hour. */
export const allowVoice = makeLimiter(Number(process.env.VOICE_LIMIT_PER_HOUR) || 60);

export class VoiceError extends Error {
  /** True when another voice might still work (this voice is missing or needs a paid plan). */
  fallback = false;
  constructor(message: string, public status = 502) {
    super(message);
  }
}

export async function speak(text: string, lang: SpeechLang = "en"): Promise<ArrayBuffer> {
  const arabic = lang === "ar" ? arabicVoiceId() : "";
  if (arabic && arabic !== voiceId()) {
    try {
      return await speakWith(arabic, text);
    } catch (e) {
      // The Arabic voice can be out of reach (a library voice needs a paid ElevenLabs plan,
      // or it was removed). Then the main voice reads the Arabic instead of failing.
      if (!(e instanceof VoiceError) || !e.fallback) throw e;
      console.error("[speak] Arabic voice unavailable, using the main voice:", e.message);
    }
  }
  return speakWith(voiceId(), text);
}

async function speakWith(voice: string, text: string): Promise<ArrayBuffer> {
  const r = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voice)}?output_format=mp3_44100_64`,
    {
      method: "POST",
      signal: AbortSignal.timeout(45000),
      headers: { "xi-api-key": voiceKey(), "Content-Type": "application/json", Accept: "audio/mpeg" },
      body: JSON.stringify({
        text,
        model_id: voiceModel(),
        // A little expressive and a touch slow, for reading aloud to small children.
        voice_settings: { stability: 0.45, similarity_boost: 0.75, style: 0.3, use_speaker_boost: true, speed: 0.92 },
      }),
    },
  );
  if (!r.ok) {
    const why =
      ({
        401: "ElevenLabs didn't accept the API key.",
        402: "The ElevenLabs account is out of credits.",
        404: "ElevenLabs couldn't find that voice. Check ELEVENLABS_VOICE_ID.",
        429: "The storyteller is busy. Try again in a moment.",
      } as Record<number, string>)[r.status] || `ElevenLabs error ${r.status}.`;
    const detail = (await r.text().catch(() => "")).slice(0, 300);
    console.error("[speak]", r.status, detail);
    const err = new VoiceError(
      /paid_plan_required|library voices/i.test(detail) ? "That voice needs a paid ElevenLabs plan." : why,
      r.status === 429 ? 429 : 502,
    );
    err.fallback = r.status === 404 || (r.status === 402 && /paid_plan_required|library voices/i.test(detail));
    throw err;
  }
  return r.arrayBuffer();
}
