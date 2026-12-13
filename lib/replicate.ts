// Paints one illustration with Replicate. Used by the /api/illustrate route and by
// scripts/illustrate.mjs. No runtime imports, so Node can load it directly.
// The token only ever comes from the environment.

export const artToken = () => (process.env.REPLICATE_API_TOKEN || "").trim();
/** flux-schnell is fast and costs about $0.003 a picture. Any Replicate text-to-image model works. */
export const artModel = () => (process.env.REPLICATE_MODEL || "black-forest-labs/flux-schnell").trim();

export class ArtError extends Error {
  status: number;
  constructor(message: string, status = 502) {
    super(message);
    this.status = status;
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

interface Prediction {
  status?: string;
  output?: unknown;
  error?: unknown;
  urls?: { get?: string };
  detail?: unknown;
}

/** Makes one picture and returns its bytes. Gives up after `seconds`. */
export async function paint(prompt: string, { seconds = 50 } = {}): Promise<{ bytes: ArrayBuffer; type: string }> {
  const deadline = Date.now() + seconds * 1000;
  const headers = { Authorization: `Bearer ${artToken()}`, "Content-Type": "application/json" };
  const model = artModel();
  if (!/^[\w.-]+\/[\w.-]+$/.test(model)) throw new ArtError("REPLICATE_MODEL should look like owner/name.", 500);

  const create = (input: Record<string, unknown>) =>
    fetch(`https://api.replicate.com/v1/models/${model}/predictions`, {
      method: "POST",
      headers: { ...headers, Prefer: `wait=${Math.max(1, Math.min(60, seconds - 5))}` },
      body: JSON.stringify({ input }),
      signal: AbortSignal.timeout(seconds * 1000),
    });

  // A wide picture-book page. If the model doesn't know these settings, try again with the prompt alone.
  let r = await create({ prompt, aspect_ratio: "3:2", output_format: "webp" });
  if (r.status === 422) r = await create({ prompt });
  let p = (await r.json().catch(() => ({}))) as Prediction;
  if (!r.ok) {
    const why =
      ({
        401: "Replicate didn't accept the token. Check REPLICATE_API_TOKEN.",
        402: "The Replicate account needs billing set up or more credit.",
        429: "The painter is busy. Try again in a moment.",
      } as Record<number, string>)[r.status] || `Replicate error ${r.status}: ${String(typeof p.detail === "string" ? p.detail : JSON.stringify(p.detail ?? "")).slice(0, 200)}`;
    throw new ArtError(why, r.status === 429 ? 429 : 502);
  }

  // Still painting after the wait: check back until it's done.
  while (p.status !== "succeeded" && p.status !== "failed" && p.status !== "canceled") {
    if (!p.urls?.get || Date.now() > deadline) throw new ArtError("The picture took too long. Try again.");
    await sleep(1500);
    p = (await (await fetch(p.urls.get, { headers })).json().catch(() => ({}))) as Prediction;
  }
  if (p.status !== "succeeded") {
    const err = String(p.error ?? "");
    throw new ArtError(/nsfw|safety|sensitive/i.test(err) ? "That picture couldn't be painted. Try another page." : `The picture couldn't be painted. ${err.slice(0, 150)}`);
  }

  const url = (Array.isArray(p.output) ? p.output[0] : p.output) as unknown;
  if (typeof url !== "string" || !url.startsWith("https://")) throw new ArtError("Replicate sent no picture.");
  // Replicate's files need the token and disappear after an hour, so fetch the bytes now.
  const img = await fetch(url, { headers: { Authorization: headers.Authorization }, signal: AbortSignal.timeout(20000) });
  if (!img.ok) throw new ArtError(`Couldn't download the picture (${img.status}).`);
  return { bytes: await img.arrayBuffer(), type: img.headers.get("content-type") || "image/webp" };
}
