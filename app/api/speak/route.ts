// POST /api/speak reads one scene aloud in Bu Darya's storyteller voice (ElevenLabs).
// Needs ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID (.env.local, or Vercel settings).
import { allowVoice, MAX_CHARS, speak, VoiceError, voiceOn } from "@/lib/elevenlabs";
import { visitorOf } from "@/lib/limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const fail = (error: string, status: number) =>
  Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  if (!voiceOn()) return fail("The storyteller voice isn't switched on yet.", 503);
  if (!allowVoice(visitorOf(req))) return fail("That's a lot of listening! Take a break and try again later.", 429);

  const raw = await req.text();
  let text = "";
  if (raw.length <= MAX_CHARS * 4) {
    try {
      const body = JSON.parse(raw) as { text?: unknown };
      text = typeof body?.text === "string" ? body.text.replace(/\s+/g, " ").trim() : "";
    } catch { /* bad JSON */ }
  }
  if (!text || text.length > MAX_CHARS) return fail("Bad request.", 400);

  try {
    const audio = await speak(text);
    return new Response(audio, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" } });
  } catch (e) {
    const msg = e instanceof Error && e.name === "TimeoutError" ? "The storyteller took too long. Try again." : e instanceof Error ? e.message : "Something went wrong.";
    return fail(msg, e instanceof VoiceError ? e.status : 500);
  }
}
