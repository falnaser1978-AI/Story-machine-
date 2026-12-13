// GET  /api/progress?reader=ID  gives back where this reader left off (404 if nowhere yet).
// POST /api/progress {reader, state}  saves their place after each page.
// The reader id is a long random id the page keeps in the reader's browser.
import { makeLimiter, visitorOf } from "@/lib/limit";
import { cleanProgress } from "@/lib/saved";
import { loadJSON, saveJSON, storeOn } from "@/lib/store";
import type { Progress } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const allow = makeLimiter(Number(process.env.SAVE_LIMIT_PER_HOUR) || 600);
const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const readerOf = (v: unknown) => (typeof v === "string" && /^[A-Za-z0-9_-]{16,64}$/.test(v) ? v : "");

export async function GET(req: Request) {
  if (!storeOn()) return reply({ error: "Saving isn't switched on yet." }, 503);
  const reader = readerOf(new URL(req.url).searchParams.get("reader"));
  if (!reader) return reply({ error: "Bad request." }, 400);
  const state = await loadJSON<Progress>(`progress/${reader}.json`);
  return state ? reply({ state }) : reply({ error: "Nothing saved yet." }, 404);
}

export async function POST(req: Request) {
  if (!storeOn()) return reply({ error: "Saving isn't switched on yet." }, 503);
  if (!allow(visitorOf(req))) return reply({ error: "Too many saves. Try again later." }, 429);
  const raw = await req.text();
  if (raw.length > 200_000) return reply({ error: "That's too much to save." }, 413);
  let body: { reader?: unknown; state?: unknown } = {};
  try { body = JSON.parse(raw); } catch { /* bad JSON */ }
  const reader = readerOf(body.reader);
  const state = cleanProgress(body.state);
  if (!reader || !state) return reply({ error: "Bad request." }, 400);
  try {
    await saveJSON(`progress/${reader}.json`, state);
    return reply({ ok: true });
  } catch (e) {
    console.error("[progress]", e instanceof Error ? e.message : e);
    return reply({ error: "Couldn't save your place." }, 502);
  }
}
