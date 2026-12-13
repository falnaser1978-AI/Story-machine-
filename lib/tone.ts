// Works out the tone of a scene, so the background music can match it.
// Reads Bu Darya's mood (set by the story writer or the AI), the story's theme,
// whether it's the ending, and a few telltale words in the scene itself.

import type { Mood, ThemeId } from "./types";

export type Tone = "lullaby" | "bouncy" | "mystery" | "spooky";
export const TONES: Tone[] = ["lullaby", "bouncy", "mystery", "spooky"];

const WORDS: Record<Tone, RegExp> = {
  lullaby: /\b(sleep\w*|snor\w*|yawn\w*|cozy|cosy|dream\w*|blanket|goodnight|good night|quiet\w*|lullab\w*|tuck\w*)\b|نوم|نام|ينام|نعس|أحلام|حلم|هدوء|بطانية/giu,
  bouncy: /\b(giggl\w*|laugh\w*|danc\w*|splash\w*|sploosh|boink|hooray|yay|sing\w*|song|party|jump\w*|wobbl\w*)\b|ضحك|يضحك|رقص|يرقص|غنى|يغني|قفز/giu,
  mystery: /\b(secret\w*|sneak\w*|trick\w*|scheme\w*|plan\w*|villain|whisper\w*|map|clue\w*|hidden|hide\w*)\b|سر|خطة|خدعة|شرير|يهمس|خريطة|مخفي/giu,
  spooky: /\b(creak\w*|shadow\w*|glow\w*|dark\w*|rustl\w*|ghost\w*|spook\w*|eyes|shiver\w*|footsteps)\b|ظل|ظلام|عيون|يتوهج|حفيف|شبح|ارتجف/giu,
};

/** The best-fitting music for a scene. */
export function toneFor(theme: ThemeId, mood: Mood, text: string, ending = false): Tone {
  const score: Record<Tone, number> = { lullaby: 0, bouncy: 0, mystery: 0, spooky: 0 };
  const spookyTale = theme === "spooky";

  // Bu Darya's face says the most about the scene.
  if (mood === "sleepy") score.lullaby += 3;
  if (mood === "happy") score.bouncy += 2;
  if (mood === "giggle" || mood === "silly") score.bouncy += 3;
  if (mood === "worried") score[spookyTale ? "spooky" : "mystery"] += 3;
  if (mood === "shock") { score[spookyTale ? "spooky" : "mystery"] += 2; score.bouncy += 1; }

  if (spookyTale) score.spooky += 2;
  if (ending && theme === "bed") score.lullaby += 3;

  // Then the scene's own words: each kind counts up to three.
  for (const t of Object.keys(WORDS) as Tone[]) score[t] += Math.min(3, text.match(WORDS[t])?.length ?? 0);

  return TONES.reduce((best, t) => (score[t] > score[best] ? t : best), "bouncy" as Tone);
}
