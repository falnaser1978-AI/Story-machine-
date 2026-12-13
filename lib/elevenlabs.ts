// Server-only: turns story text into speech with ElevenLabs.
// The API key and voice come from the environment, never from the page.

import { makeLimiter } from "./limit";

export const voiceKey = () => (process.env.ELEVENLABS_API_KEY || "").trim();
export const voiceId = () => (process.env.ELEVENLABS_VOICE_ID || "").trim();
/** eleven_multilingual_v2 speaks both English and Arabic. */
export const voiceModel = () => (process.env.ELEVENLABS_MODEL || "eleven_multilingual_v2").trim();
export const voiceOn = () => Boolean(voiceKey() && voiceId());

/** Longest text one request may read aloud. Built-in scenes are under 800 characters; AI scenes can reach about 3,800. */
export const MAX_CHARS = 4000;

/** Scenes one visitor may hear per hour. */
export const allowVoice = makeLimiter(Number(process.env.VOICE_LIMIT_PER_HOUR) || 60);

export class VoiceError extends Error {
  constructor(message: string, public status = 502) {
    super(message);
  }
}

export async function speak(text: string): Promise<ArrayBuffer> {
  const r = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId())}?output_format=mp3_44100_64`,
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
    console.error("[speak]", r.status, (await r.text().catch(() => "")).slice(0, 300));
    throw new VoiceError(why, r.status === 429 ? 429 : 502);
  }
  return r.arrayBuffer();
}
