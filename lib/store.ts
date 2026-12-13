// Server-only storage for readers' places and shared stories.
// On Vercel it uses the project's private Blob store (BLOB_READ_WRITE_TOKEN, added when
// the store was connected). On your own computer, with no token, it keeps small JSON
// files in .data/ instead, so everything works while you build.

import { promises as fs } from "node:fs";
import path from "node:path";
import { get, put } from "@vercel/blob";

const token = () => (process.env.BLOB_READ_WRITE_TOKEN || "").trim();
const LOCAL = path.join(process.cwd(), ".data");

/** Saving works with a Blob store, or on your own computer. A Vercel deploy without a store can't save. */
export const storeOn = () => Boolean(token()) || !process.env.VERCEL;

/** Only simple names like "progress/abc123.json", so a path can never leave its folder. */
const safe = (name: string) => {
  if (!/^(progress|stories)\/[A-Za-z0-9_-]{6,64}\.json$/.test(name)) throw new Error("bad storage name");
  return name;
};

export async function saveJSON(name: string, data: unknown): Promise<void> {
  const body = JSON.stringify(data);
  if (token()) {
    await put(safe(name), body, { access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true });
    return;
  }
  const file = path.join(LOCAL, safe(name));
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, body);
}

export async function loadJSON<T>(name: string): Promise<T | null> {
  try {
    if (token()) {
      const r = await get(safe(name), { access: "private", useCache: false });
      if (!r || r.statusCode !== 200) return null;
      return JSON.parse(await new Response(r.stream).text()) as T;
    }
    return JSON.parse(await fs.readFile(path.join(LOCAL, safe(name)), "utf8")) as T;
  } catch {
    return null;
  }
}

/** A random id for links and readers, hard to guess. */
export function newId(length = 10) {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  return Array.from(bytes, (b) => abc[b % abc.length]).join("");
}
