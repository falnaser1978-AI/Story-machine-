// GET /api/health tells the page whether AI stories and the storyteller voice are switched on.
import { voiceOn } from "@/lib/elevenlabs";
import { key, model, provider } from "@/lib/ai";
import { artToken } from "@/lib/replicate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ ai: Boolean(key()), provider: provider(), model: model(), voice: voiceOn(), art: Boolean(artToken()) }, { headers: { "Cache-Control": "no-store" } });
}
