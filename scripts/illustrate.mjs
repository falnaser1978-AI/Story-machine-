// Paints a picture-book illustration for every built-in scene with Replicate.
// Two parts: the writer's one-line picture prompt for each scene (lib/pictures.ts),
// and the illustrator (Replicate), which paints it in the shared style (lib/art.ts).
//
//   npm run illustrate              paints the scenes that don't have a picture yet
//   npm run illustrate -- start     repaints just these scenes (scene ids, e.g. start sp_start)
//   npm run illustrate -- --all     repaints every scene
//
// Pictures go to public/illustrations/, and lib/illustrations.ts lists them for the page.
// English and Arabic share the same pictures. Reads REPLICATE_API_TOKEN from .env.local.
// Needs Node 22.18 or newer (it loads the TypeScript story files directly).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
for (const f of [".env.local", ".env"]) {
  try { process.loadEnvFile(path.join(root, f)); } catch { /* file not there */ }
}

const { STORIES } = await import(path.join(root, "lib/stories.ts"));
const { scenePrompt } = await import(path.join(root, "lib/art.ts"));
const { PICTURES } = await import(path.join(root, "lib/pictures.ts")); // the writer's one-line prompts
const { paint, artToken, artModel } = await import(path.join(root, "lib/replicate.ts"));

if (!artToken()) {
  console.error("No REPLICATE_API_TOKEN found. Add it to .env.local first (see .env.example).");
  process.exit(1);
}

const DIR = path.join(root, "public/illustrations");
const LIST = path.join(root, "lib/illustrations.ts");
fs.mkdirSync(DIR, { recursive: true });

// Pictures already on disk.
const have = {};
for (const f of fs.readdirSync(DIR)) {
  const m = f.match(/^([\w-]+)\.(webp|jpg|jpeg|png)$/);
  if (m && STORIES.en[m[1]]) have[m[1]] = `/illustrations/${f}`;
}
const saveList = () => {
  const sorted = Object.fromEntries(Object.entries(have).sort(([a], [b]) => a.localeCompare(b)));
  fs.writeFileSync(LIST, `// Written by \`npm run illustrate\`: which built-in scenes have a picture in public/illustrations/.\nexport const ILLUSTRATIONS: Record<string, string> = ${JSON.stringify(sorted, null, 2)};\n`);
};

const args = process.argv.slice(2);
const all = Object.keys(STORIES.en);
const unknown = args.filter((a) => a !== "--all" && !STORIES.en[a]);
if (unknown.length) {
  console.error(`Unknown scene ids: ${unknown.join(", ")}`);
  process.exit(1);
}
const todo = args.includes("--all") ? all : args.length ? args : all.filter((id) => !have[id]);

if (!todo.length) {
  saveList();
  console.log(`All ${all.length} scenes already have pictures. Use --all to repaint them.`);
  process.exit(0);
}
console.log(`Painting ${todo.length} picture${todo.length > 1 ? "s" : ""} with ${artModel()}, one at a time…\n`);

let failed = 0;
for (const [i, id] of todo.entries()) {
  const label = `${String(i + 1).padStart(2)}/${todo.length}  ${id}`;
  try {
    const { bytes, type } = await paint(scenePrompt(STORIES.en[id], PICTURES[id]), { seconds: 120 });
    const ext = type.includes("png") ? "png" : type.includes("jpeg") || type.includes("jpg") ? "jpg" : "webp";
    for (const old of fs.readdirSync(DIR)) if (old.startsWith(`${id}.`)) fs.rmSync(path.join(DIR, old));
    fs.writeFileSync(path.join(DIR, `${id}.${ext}`), Buffer.from(bytes));
    have[id] = `/illustrations/${id}.${ext}`;
    saveList(); // save as we go, so a stop halfway keeps what's done
    console.log(`${label}  done (${Math.round(bytes.byteLength / 1024)} KB)`);
  } catch (e) {
    failed++;
    console.log(`${label}  FAILED: ${e.message}`);
    if (/token|billing|credit/i.test(e.message)) break; // no point trying the rest
  }
}
saveList();
console.log(`\n${Object.keys(have).length} of ${all.length} scenes have pictures.` + (failed ? ` ${failed} failed: run npm run illustrate again to retry them.` : ""));
console.log("Look at them in public/illustrations/, then run npm run dev to see them in the story.");
process.exit(failed ? 1 : 0);
