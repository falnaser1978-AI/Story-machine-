// POST /api/share {story}  saves a finished story and returns its link, /s/ID.
import { makeLimiter, visitorOf } from "@/lib/limit";
import { cleanShared } from "@/lib/saved";
import { newId, saveJSON, storeOn } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const allow = makeLimiter(Number(process.env.SHARE_LIMIT_PER_HOUR) || 30);
const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  if (!storeOn()) return reply({ error: "Sharing isn't switched on yet." }, 503);
  if (!allow(visitorOf(req))) return reply({ error: "That's a lot of sharing! Try again later." }, 429);
  const raw = await req.text();
  if (raw.length > 100_000) return reply({ error: "That story is too long to share." }, 413);
  let body: { story?: unknown } = {};
  try { body = JSON.parse(raw); } catch { /* bad JSON */ }
  const story = cleanShared(body.story);
  if (!story) return reply({ error: "Bad request." }, 400);
  const id = newId(10);
  try {
    await saveJSON(`stories/${id}.json`, story);
    return reply({ id, path: `/s/${id}` });
  } catch (e) {
    console.error("[share]", e instanceof Error ? e.message : e);
    return reply({ error: "Couldn't save the story. Try again." }, 502);
  }
}
