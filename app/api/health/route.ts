// GET /api/health tells the page which extras are switched on: AI stories, the voice, pictures and saving.
import { voiceOn } from "@/lib/elevenlabs";
import { geminiOn } from "@/lib/gemini-speech";
import { key, model, provider, villainModel } from "@/lib/ai";
import { artToken } from "@/lib/fal";
import { storeOn } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ ai: Boolean(key()), provider: provider(), model: model(), villain: villainModel(), voice: voiceOn() || geminiOn(), art: Boolean(artToken()), save: storeOn() }, { headers: { "Cache-Control": "no-store" } });
}
