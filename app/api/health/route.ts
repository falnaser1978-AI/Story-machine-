// GET /api/health tells the page whether AI stories and the storyteller voice are switched on.
import { voiceOn } from "@/lib/elevenlabs";
import { key, model } from "@/lib/openrouter";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ ai: Boolean(key()), model: model(), voice: voiceOn() }, { headers: { "Cache-Control": "no-store" } });
}
