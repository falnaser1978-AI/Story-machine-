// Designs Bu Darya's storyteller voice with ElevenLabs, then saves the one you like.
//
//   npm run voice:design            makes 3 sample voices in voice-previews/ to listen to
//   npm run voice:design -- "..."   same, with your own description of the voice
//   npm run voice:save -- 2         keeps sample 2 as a voice and prints its ELEVENLABS_VOICE_ID
//   npm run voice:list              lists the voices you can already use (works on the free plan)
//
// Designing a new voice needs a paid ElevenLabs plan; voice:list does not.
//
// Reads ELEVENLABS_API_KEY from .env.local. The key is never printed.

import fs from "node:fs";
import path from "node:path";

const API = "https://api.elevenlabs.io/v1";
const DIR = path.resolve("voice-previews");
const LIST = path.join(DIR, "previews.json");

const DEFAULT_DESCRIPTION =
  "A warm, playful grandfather storyteller from old Kuwait, telling bedtime stories to young children. " +
  "Middle-aged to older man with a gentle, slightly husky voice, a soft Gulf Arabic accent, " +
  "a smile you can hear, and a cheeky sense of humor. Calm and cozy, but bursts into silly sound effects " +
  "and giggles at the funny parts. Clear, slow and easy for little kids to follow.";

const SAMPLE =
  "Long, long ago, before tall towers and air conditioners, Kuwait was a little town of mud houses by the sea. " +
  "One hot summer night, Noura couldn't sleep. Then, from the water, came a sound: blub… blub… BLUB! " +
  "Up popped a giant pink face. One eye was big, one eye was small, and both of them wobbled like jelly. " +
  "\"Don't scream!\" it squeaked. \"I'm Bu Darya. And I have the hiccups. HIC!\"";

for (const f of [".env.local", ".env"]) {
  try { process.loadEnvFile(f); } catch { /* file not there */ }
}
const key = (process.env.ELEVENLABS_API_KEY || "").trim();
if (!key) {
  console.error("No ELEVENLABS_API_KEY found. Add it to .env.local first (see .env.example).");
  process.exit(1);
}

async function call(url, body) {
  const r = await fetch(`${API}${url}`, {
    method: body === undefined ? "GET" : "POST",
    headers: { "xi-api-key": key, "Content-Type": "application/json" },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const why = { 401: "ElevenLabs didn't accept the API key.", 402: "The ElevenLabs account needs more credits or a paid plan for this." }[r.status];
    const detail = typeof data?.detail === "string" ? data.detail : data?.detail?.message || JSON.stringify(data?.detail || data).slice(0, 300);
    const paidOnly = r.status === 403 && /paid plan/i.test(detail);
    throw new Error(
      why || `ElevenLabs error ${r.status}: ${detail}` +
        (paidOnly ? "\n\nOn the free plan, pick a ready-made voice instead:  npm run voice:list" : ""),
    );
  }
  return data;
}

async function design(description) {
  console.log("Designing voices… (this takes a little while)");
  const data = await call("/text-to-voice/design?output_format=mp3_44100_128", {
    voice_description: description,
    model_id: "eleven_multilingual_ttv_v2",
    text: SAMPLE,
  });
  fs.mkdirSync(DIR, { recursive: true });
  const kept = data.previews.map((p, i) => {
    const file = path.join(DIR, `sample-${i + 1}.mp3`);
    fs.writeFileSync(file, Buffer.from(p.audio_base_64, "base64"));
    return { n: i + 1, file, generated_voice_id: p.generated_voice_id };
  });
  fs.writeFileSync(LIST, JSON.stringify({ description, previews: kept }, null, 2));
  console.log(`\nSaved ${kept.length} samples. Listen to them:`);
  for (const p of kept) console.log(`  ${p.n}: ${p.file}`);
  console.log(`\nThen keep the one you like, for example:  npm run voice:save -- 1`);
  console.log(`Not happy? Run npm run voice:design again, or describe the voice yourself:`);
  console.log(`  npm run voice:design -- "a cheerful young woman with a bubbly, giggly voice"`);
}

async function save(n) {
  if (!fs.existsSync(LIST)) throw new Error("No samples yet. Run npm run voice:design first.");
  const { description, previews } = JSON.parse(fs.readFileSync(LIST, "utf8"));
  const pick = previews.find((p) => p.n === n);
  if (!pick) throw new Error(`There's no sample ${n}. Pick one of: ${previews.map((p) => p.n).join(", ")}.`);
  const data = await call("/text-to-voice", {
    voice_name: "Bu Darya Storyteller",
    voice_description: description.slice(0, 1000),
    generated_voice_id: pick.generated_voice_id,
    played_not_selected_voice_ids: previews.filter((p) => p.n !== n).map((p) => p.generated_voice_id),
  });
  console.log(`\nSaved "Bu Darya Storyteller" to your ElevenLabs voices.`);
  console.log(`Add this line to .env.local (and to Vercel's environment variables):\n`);
  console.log(`  ELEVENLABS_VOICE_ID=${data.voice_id}\n`);
}

async function list() {
  const { voices = [] } = await call("/voices");
  if (!voices.length) return console.log("No voices found on this account.");
  // Storyteller-ish voices first.
  const score = (v) => /narrat|story|grand|old|warm|calm|soft|kid|child|audiobook/i.test(JSON.stringify(v.labels || {}) + (v.description || "")) ? 0 : 1;
  voices.sort((a, b) => score(a) - score(b) || a.name.localeCompare(b.name));
  console.log(`\n${voices.length} voices you can use. Click a "hear it" link to listen.\n`);
  for (const v of voices) {
    const l = v.labels || {};
    const about = [l.gender, l.age, l.accent, l.description || l.descriptive, l.use_case].filter(Boolean).join(", ");
    console.log(`  ${v.name}${about ? `  (${about})` : ""}`);
    console.log(`     ELEVENLABS_VOICE_ID=${v.voice_id}`);
    if (v.preview_url) console.log(`     hear it: ${v.preview_url}`);
  }
  console.log(`\nCopy the ELEVENLABS_VOICE_ID=... line of the one you like into .env.local.`);
}

const [cmd, ...rest] = process.argv.slice(2);
try {
  if (cmd === "list") await list();
  else if (cmd === "save") await save(Number(rest[0]));
  else await design(rest.join(" ").trim() || DEFAULT_DESCRIPTION);
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
