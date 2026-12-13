// The picture-book style every illustration shares, and the prompt for one scene.
// No runtime imports, so scripts/illustrate.mjs can load this file directly with Node.

import type { Prop, Scene } from "./types";

/** The same look and the same Bu Darya on every page. */
export const STYLE =
  "Warm hand-painted children's picture-book illustration, soft watercolor and gouache textures, " +
  "gentle rounded shapes, cozy palette of deep teal, sand gold and coral pink, soft light. " +
  "Setting: old Kuwait in the 1930s, before oil: mud-brick houses with wooden doors, the old town wall, " +
  "wooden dhow sailing boats, palm trees, sandy beach and the calm Gulf sea. " +
  "Main character Bu Darya: a big, round, friendly bubblegum-pink sea creature with a goofy face, " +
  "one big eye and one small eye, three green seaweed tufts on top of his head, rosy cheeks, " +
  "small flippers, a wide silly smile with one buck tooth. Cute and huggable, never scary. " +
  "Children wear traditional Kuwaiti clothes. Kind, funny and safe for young children. " +
  "No text, no letters, no words, no writing anywhere in the picture.";

const PROP_HINTS: Record<Prop, string> = {
  donkey: "a sleepy grey donkey",
  dallah: "a shiny brass Arabic coffee pot (dallah)",
  pearls: "a string of glowing pearls",
  hat: "Bu Darya wearing a woven palm-leaf hat",
  palm: "a tall palm tree",
  eyes: "two glowing eyes peeking from the palm leaves",
  bag: "a red cloth bag full of sweets and nuts",
};

const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n).replace(/\s+\S*$/, "")}…` : s);

/** Names stay out of pictures: the reader's hero can look like anyone. */
const unname = (s: string) =>
  s.replaceAll("{N}", "the child").replaceAll("{F1}", "a friend").replaceAll("{F2}", "another friend");

/**
 * Prompt for a built-in scene. `line` is the writer's one-line picture prompt from lib/pictures.ts;
 * without one, the scene's own text is used.
 */
export function scenePrompt(scene: Scene, line?: string): string {
  if (line) return `${STYLE}\n\nScene: ${line}`;
  const things = scene.p.map((p) => PROP_HINTS[p]).filter(Boolean);
  const text = unname([scene.t, ...scene.x].join(" "));
  return `${STYLE}\n\nScene: ${clip(text, 700)}${things.length ? `\nIn the picture: ${things.join(", ")}.` : ""}`;
}

/** Prompt for an AI-made scene, from the English picture description the story model wrote. */
export function picturePrompt(description: string): string {
  return `${STYLE}\n\nScene: ${clip(description.replace(/\s+/g, " ").trim(), 600)}`;
}
