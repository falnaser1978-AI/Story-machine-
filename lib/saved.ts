// Checks what the page sends before it's stored: right shape, sensible sizes, plain text only.
// Used by /api/progress (a reader's place) and /api/share (a finished story).

import type { Lang, Mood, Progress, Prop, Scene, SharedStory, StoryBook, ThemeId, Writer } from "./types";

const LANGS: Lang[] = ["en", "ar"];
const THEMES: ThemeId[] = ["bed", "spooky", "friends"];
const MOODS: Mood[] = ["happy", "shock", "silly", "sleepy", "giggle", "worried"];
const PROPS: Prop[] = ["donkey", "dallah", "pearls", "hat", "palm", "eyes", "bag"];
const WRITERS: Writer[] = ["hero", "villain"];

const text = (v: unknown, n: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, n) : "");
const arr = (v: unknown, n: number): unknown[] => (Array.isArray(v) ? v.slice(0, n) : []);
const obj = (v: unknown): Record<string, unknown> => (v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {});
const one = <T>(v: unknown, list: T[], fallback: T): T => (list.includes(v as T) ? (v as T) : fallback);
const sceneId = (v: unknown) => (typeof v === "string" && /^[A-Za-z0-9_]{1,24}$/.test(v) ? v : "");

function cleanScene(raw: unknown): Scene | null {
  const s = obj(raw);
  const x = arr(s.x, 6).map((p) => text(p, 800)).filter(Boolean);
  if (!x.length) return null;
  const scene: Scene = {
    ai: 1,
    t: text(s.t, 80),
    m: one(s.m, MOODS, "happy"),
    p: arr(s.p, 7).filter((p): p is Prop => PROPS.includes(p as Prop)),
    x,
  };
  if (s.e) scene.e = 1;
  else scene.c = arr(s.c, 3).map((c) => [text(arr(c, 1)[0], 100), ""] as [string, string]).filter(([l]) => l);
  if (s.pic) scene.pic = text(s.pic, 400);
  if (s.w) scene.w = one(s.w, WRITERS, "hero");
  if (s.tt) scene.tt = text(s.tt, 160);
  return scene;
}

export function cleanProgress(raw: unknown): Progress | null {
  const r = obj(raw);
  const id = sceneId(r.id);
  if (!id) return null;
  const aiBook: StoryBook = {};
  for (const [k, v] of Object.entries(obj(r.aiBook)).slice(0, 40)) {
    const s = /^ai\d{1,4}$/.test(k) ? cleanScene(v) : null;
    if (s) aiBook[k] = s;
  }
  const picked: Record<string, string> = {};
  for (const [k, v] of Object.entries(obj(r.picked)).slice(0, 60)) if (sceneId(k)) picked[k] = text(v, 100);
  return {
    v: 1,
    lang: one(r.lang, LANGS, "en"),
    theme: one(r.theme, THEMES, "bed"),
    id,
    hist: arr(r.hist, 60).map(sceneId).filter(Boolean),
    aiBook,
    picked,
    idea: text(r.idea, 120),
    at: Date.now(),
  };
}

export function cleanShared(raw: unknown): SharedStory | null {
  const r = obj(raw);
  const scenes = arr(r.scenes, 40)
    .map((v) => {
      const s = obj(v);
      const paragraphs = arr(s.paragraphs, 6).map((p) => text(p, 800)).filter(Boolean);
      if (!paragraphs.length) return null;
      return {
        title: text(s.title, 80),
        paragraphs,
        mood: one(s.mood, MOODS, "happy"),
        ...(s.writer ? { writer: one(s.writer, WRITERS, "hero") } : {}),
        ...(text(s.taunt, 160) && { taunt: text(s.taunt, 160) }),
        ...(text(s.picked, 100) && { picked: text(s.picked, 100) }),
      };
    })
    .filter((s): s is NonNullable<typeof s> => s !== null);
  if (scenes.length < 2) return null;
  return {
    v: 1,
    lang: one(r.lang, LANGS, "en"),
    theme: one(r.theme, THEMES, "bed"),
    hero: text(r.hero, 20) || "Noura",
    ai: r.ai === true,
    scenes,
    at: Date.now(),
  };
}
