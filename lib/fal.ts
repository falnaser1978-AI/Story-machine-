// Paints one illustration with fal (fal.ai). Used by the /api/illustrate route and by
// scripts/illustrate.mjs. No runtime imports, so Node can load it directly.
// The key only ever comes from the environment.

export const artToken = () => (process.env.FAL_KEY || "").trim();
/** FLUX.1 [schnell] is fast and costs about $0.003 a megapixel. Any fal text-to-image model works. */
export const artModel = () => (process.env.FAL_MODEL || "fal-ai/flux/schnell").trim();

export class ArtError extends Error {
  status: number;
  constructor(message: string, status = 502) {
    super(message);
    this.status = status;
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

interface Queued {
  status?: string;
  status_url?: string;
  response_url?: string;
  error?: unknown;
  detail?: unknown;
}
interface Result {
  images?: { url?: string; content_type?: string }[];
  has_nsfw_concepts?: boolean[];
  detail?: unknown;
}

const said = (detail: unknown) =>
  String(typeof detail === "string" ? detail : JSON.stringify(detail ?? "")).slice(0, 200);

/** Turns a fal error reply into a message a parent can act on. */
function why(status: number, detail: unknown): ArtError {
  const text = said(detail);
  if (status === 401 || (status === 403 && !/balance|credit|billing|locked/i.test(text)))
    return new ArtError("fal didn't accept the key. Check FAL_KEY.");
  if (status === 402 || /balance|credit|billing|locked|payment/i.test(text))
    return new ArtError("The fal account needs billing set up or more credit.");
  if (status === 429) return new ArtError("The painter is busy. Try again in a moment.", 429);
  if (/content_policy|nsfw|safety/i.test(text)) return new ArtError("That picture couldn't be painted. Try another page.");
  return new ArtError(`fal error ${status}: ${text}`);
}

/** Makes one picture and returns its bytes. Gives up after `seconds`. */
export async function paint(prompt: string, { seconds = 50 } = {}): Promise<{ bytes: ArrayBuffer; type: string }> {
  const deadline = Date.now() + seconds * 1000;
  const headers = { Authorization: `Key ${artToken()}`, "Content-Type": "application/json" };
  const model = artModel();
  if (!/^[\w.-]+(\/[\w.-]+)+$/.test(model)) throw new ArtError("FAL_MODEL should look like fal-ai/flux/schnell.", 500);

  const submit = (input: Record<string, unknown>) =>
    fetch(`https://queue.fal.run/${model}`, {
      method: "POST",
      headers,
      body: JSON.stringify(input),
      signal: AbortSignal.timeout(30000),
    });

  // A wide picture-book page. If the model doesn't know these settings, try again with the prompt alone.
  let r = await submit({ prompt, image_size: "landscape_4_3", num_images: 1, output_format: "jpeg" });
  if (r.status === 422) r = await submit({ prompt });
  let q = (await r.json().catch(() => ({}))) as Queued;
  if (!r.ok) throw why(r.status, q.detail ?? q.error);
  const { status_url, response_url } = q;
  if (!status_url || !response_url) throw new ArtError("fal didn't start the picture.");

  // Wait in the queue until the picture is ready.
  while (q.status !== "COMPLETED") {
    if (Date.now() > deadline) throw new ArtError("The picture took too long. Try again.");
    await sleep(1000);
    const s = await fetch(status_url, { headers, signal: AbortSignal.timeout(15000) });
    const next = (await s.json().catch(() => ({}))) as Queued;
    if (!s.ok) throw why(s.status, next.detail ?? next.error);
    q = { ...q, status: next.status, error: next.error };
  }
  if (q.error) throw why(500, q.error);

  const res = await fetch(response_url, { headers, signal: AbortSignal.timeout(20000) });
  const out = (await res.json().catch(() => ({}))) as Result;
  if (!res.ok) throw why(res.status, out.detail);
  if (out.has_nsfw_concepts?.[0]) throw new ArtError("That picture couldn't be painted. Try another page.");

  const img = out.images?.[0];
  if (!img?.url || !img.url.startsWith("https://")) throw new ArtError("fal sent no picture.");
  // fal's files are public but don't last forever, so fetch the bytes now.
  const file = await fetch(img.url, { signal: AbortSignal.timeout(20000) });
  if (!file.ok) throw new ArtError(`Couldn't download the picture (${file.status}).`);
  return { bytes: await file.arrayBuffer(), type: file.headers.get("content-type") || img.content_type || "image/jpeg" };
}
