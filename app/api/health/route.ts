// GET /api/health tells the page whether AI stories are switched on.
import { key, model } from "@/lib/openrouter";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ ai: Boolean(key()), model: model() }, { headers: { "Cache-Control": "no-store" } });
}
