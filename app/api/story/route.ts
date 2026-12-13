// POST /api/story makes up the next scene through OpenRouter.
// The key comes from the OPENROUTER_API_KEY environment variable (.env.local, or Vercel settings).
import { allow, errorMessage, key, story, StoryError, type StoryRequest } from "@/lib/openrouter";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  if (!key()) return json({ error: "AI stories aren't switched on yet." }, 503);

  const visitor = (req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "unknown").split(",")[0].trim();
  if (!allow(visitor)) return json({ error: "That's a lot of stories! Take a break and try again later." }, 429);

  const raw = await req.text();
  let body: unknown = null;
  if (raw.length <= 40000) {
    try { body = JSON.parse(raw); } catch { body = null; }
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "Bad request." }, 400);

  try {
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || "localhost";
    const proto = host.startsWith("localhost") || host.startsWith("127.0.0.1") ? "http" : "https";
    return json(await story(body as StoryRequest, { referer: `${proto}://${host}` }));
  } catch (e) {
    console.error("[story]", e instanceof Error ? e.message : e);
    return json({ error: errorMessage(e) }, e instanceof StoryError ? e.status : 500);
  }
}
