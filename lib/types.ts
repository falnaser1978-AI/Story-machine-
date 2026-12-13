export type Lang = "en" | "ar";
export type ThemeId = "bed" | "spooky" | "friends";
export type Mood = "happy" | "shock" | "silly" | "sleepy" | "giggle" | "worried";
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
}
