export type Lang = "en" | "ar";
export type ThemeId = "bed" | "spooky" | "friends";
export type Mood = "happy" | "shock" | "silly" | "sleepy" | "giggle" | "worried";
/** Which of the two AI writers made a scene. */
export type Writer = "hero" | "villain";
export type Prop = "donkey" | "dallah" | "pearls" | "hat" | "palm" | "eyes" | "bag";

/** One scene of a story. Text may contain {N} (hero), {F1} and {F2} (friends). */
export interface Scene {
  /** Title */
  t: string;
  /** Bu Darya's face */
  m: Mood;
  /** Things drawn in the picture */
  p: Prop[];
  /** Paragraphs (for spooky stories: exactly five sentences) */
  x: string[];
  /** Choices: [label, id of the next scene] */
  c?: [string, string][];
  /** Ending */
  e?: 1;
  /** Made up by the AI */
  ai?: 1;
  /** AI scenes: English description for the illustration */
  pic?: string;
  /** AI scenes: which writer made it */
  w?: Writer;
  /** AI scenes: that writer's tease to the other writer */
  tt?: string;
}

export type StoryBook = Record<string, Scene>;

/** What /api/story returns for one AI scene. */
export interface AiScene {
  title: string;
  paragraphs: string[];
  mood: Mood;
  props: Prop[];
  choices: string[];
  ending: boolean;
  /** English description of the scene, used to paint its illustration */
  picture: string;
  /** Which AI wrote this scene: the hero writer or the villain writer */
  writer: Writer;
  /** The writer's one-line tease to the other writer */
  taunt: string;
}

/** A finished story saved for sharing: names already filled in, in reading order. */
export interface SharedStory {
  v: 1;
  lang: Lang;
  theme: ThemeId;
  hero: string;
  /** Made up by the two AIs, or read from the built-in book */
  ai: boolean;
  scenes: { title: string; paragraphs: string[]; mood: Mood; writer?: Writer; taunt?: string; picked?: string }[];
  /** When it was shared (ms since 1970) */
  at: number;
}

/** Where a reader is in a story, saved so they can come back to it. */
export interface Progress {
  v: 1;
  lang: Lang;
  theme: ThemeId;
  id: string;
  hist: string[];
  aiBook: StoryBook;
  picked: Record<string, string>;
  idea: string;
  at: number;
}
