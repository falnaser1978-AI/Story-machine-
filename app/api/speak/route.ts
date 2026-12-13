// POST /api/speak reads one scene aloud in Bu Darya's storyteller voice.
// Arabic scenes use Gemini speech when GEMINI_API_KEY is set (lib/gemini-speech.ts).
// Otherwise ElevenLabs reads them (ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID; ELEVENLABS_VOICE_ID_AR for an Arabic voice of its own).
import { allowVoice, MAX_CHARS, speak, type SpeechLang, VoiceError, voiceOn } from "@/lib/elevenlabs";
import { GeminiSpeechError, geminiOn, speakArabicWithGemini } from "@/lib/gemini-speech";
import { visitorOf } from "@/lib/limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const fail = (error: string, status: number) =>
  Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  const raw = await req.text();
  let text = "";
  let lang: SpeechLang = "en";
  if (raw.length <= MAX_CHARS * 4) {
    try {
      const body = JSON.parse(raw) as { text?: unknown; lang?: unknown };
      text = typeof body?.text === "string" ? body.text.replace(/\s+/g, " ").trim() : "";
      // The story's language picks the voice; Arabic letters decide it if the page didn't say.
      lang = body?.lang === "ar" || (body?.lang !== "en" && /[؀-ۿ]/.test(text)) ? "ar" : "en";
    } catch { /* bad JSON */ }
  }
  if (!text || text.length > MAX_CHARS) return fail("Bad request.", 400);

  const useGemini = lang === "ar" && geminiOn();
  if (!useGemini && !voiceOn()) return fail("The storyteller voice isn't switched on yet.", 503);
  if (!allowVoice(visitorOf(req))) return fail("That's a lot of listening! Take a break and try again later.", 429);

  try {
    if (useGemini) {
      try {
        const wav = await speakArabicWithGemini(text);
        return new Response(wav, { headers: { "Content-Type": "audio/wav", "Cache-Control": "no-store" } });
      } catch (e) {
        // If Gemini can't read it, ElevenLabs reads the Arabic instead (when it's set up).
        if (!voiceOn()) throw e;
        console.error("[speak] Gemini failed, using ElevenLabs:", e instanceof Error ? e.message : e);
      }
    }
    const audio = await speak(text, lang);
    return new Response(audio, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" } });
  } catch (e) {
    const msg = e instanceof Error && e.name === "TimeoutError" ? "The storyteller took too long. Try again." : e instanceof Error ? e.message : "Something went wrong.";
    return fail(msg, e instanceof VoiceError || e instanceof GeminiSpeechError ? e.status : 500);
  }
}
