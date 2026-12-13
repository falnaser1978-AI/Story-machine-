// POST /api/illustrate paints the picture for an AI-made scene with Replicate.
// Built-in scenes don't use this: their pictures are painted once by `npm run illustrate`.
// Needs REPLICATE_API_TOKEN (.env.local, or Vercel settings).
import { picturePrompt } from "@/lib/art";
import { makeLimiter, visitorOf } from "@/lib/limit";
import { ArtError, artToken, paint } from "@/lib/replicate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** Pictures one visitor may ask for per hour. */
const allow = makeLimiter(Number(process.env.ART_LIMIT_PER_HOUR) || 30);

const fail = (error: string, status: number) =>
  Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  if (!artToken()) return fail("Pictures aren't switched on yet.", 503);
  if (!allow(visitorOf(req))) return fail("That's a lot of pictures! Take a break and try again later.", 429);

  const raw = await req.text();
  let picture = "";
  if (raw.length <= 4000) {
    try {
      const body = JSON.parse(raw) as { picture?: unknown };
      picture = typeof body?.picture === "string" ? body.picture.trim() : "";
    } catch { /* bad JSON */ }
  }
  if (!picture || picture.length > 1500) return fail("Bad request.", 400);

  try {
    const { bytes, type } = await paint(picturePrompt(picture), { seconds: 50 });
    return new Response(bytes, { headers: { "Content-Type": type, "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("[illustrate]", e instanceof Error ? e.message : e);
    const msg = e instanceof Error && e.name === "TimeoutError" ? "The picture took too long. Try again." : e instanceof Error ? e.message : "Something went wrong.";
    return fail(msg, e instanceof ArtError ? e.status : 500);
  }
}
