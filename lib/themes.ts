import type { Lang, ThemeId } from "./types";

interface ThemeText {
  tab: string;
  h: string;
  sub: string;
  end: (hero: string) => string;
}

export interface Theme {
  start: string;
  /** Every scene is five sentences, one per line */
  five?: boolean;
  /** Asks for two friends' names */
  friends?: boolean;
  en: ThemeText;
  ar: ThemeText;
}

export const THEME_IDS: ThemeId[] = ["bed", "spooky", "friends"];

export const THEMES: Record<ThemeId, Theme> = {
  bed: {
    start: "start",
    en: { tab: "Bedtime", h: "Bu Darya can't sleep", sub: "A bedtime adventure from old Kuwait. You choose what happens next.", end: (n) => `The end. Goodnight, ${n}.` },
    ar: { tab: "قبل النوم", h: "بو دريا لا يستطيع النوم", sub: "مغامرة قبل النوم من الكويت القديمة. أنت تختار ماذا يحدث بعد ذلك.", end: (n) => `النهاية. تصبح على خير يا ${n}.` },
  },
  spooky: {
    start: "sp_start",
    five: true,
    en: { tab: "Spooky in 5 sentences", h: "The rustle in the palm grove", sub: "A shivery tale told five sentences at a time, with a silly surprise at the end.", end: () => "The end. Not scary at all… right?" },
    ar: { tab: "رعب في خمس جمل", h: "الخشخشة في بستان النخيل", sub: "حكاية تُرعش قليلاً، خمس جمل في كل مرة، وفي آخرها مفاجأة مضحكة.", end: () => "النهاية. لم تكن مخيفة أبداً… صح؟" },
  },
  friends: {
    start: "fr_start",
    friends: true,
    en: { tab: "Friends adventure", h: "The great Gergee'an night", sub: "You, two friends and Bu Darya on the sweetest night in old Kuwait.", end: (n) => `The end. What a night, ${n}!` },
    ar: { tab: "مغامرة مع الأصدقاء", h: "ليلة القرقيعان الكبرى", sub: "أنت وصديقان وبو دريا في أحلى ليلة في الكويت القديمة.", end: (n) => `النهاية. يا لها من ليلة يا ${n}!` },
  },
};

export const UI: Record<Lang, Record<string, string>> = {
  en: {
    hero: "Who is the hero tonight?", you: "Your name", friends: "Who's coming along?", f1: "Friend 1", f2: "Friend 2",
    nh: "Noura", d1: "Hamad", d2: "Dana",
    dictH: "Old Kuwait words in this story", dictNote: "Tap any underlined word in the story to see what it means.",
    switchLang: "العربية", pick: "Pick a story", read: "Read it to me", stop: "Stop reading", funny: "Make a funny face",
    back: "Go back a step", again: "Start a new story", another: "Read another path", step: "Step",
    ideaLabel: "Want a brand-new story? Say what it's about (or leave it empty for a surprise)",
    ideaHint: "Bu Darya learns to dive for pearls", magic: "Make up a new story",
    thinking: "Bu Darya is dreaming up what happens next…", oops: "Something went wrong. Try again.",
    whatNext: "What should we do?", or: "Or,", painting: "Painting the picture…",
    sceneLabel: "A moonlit sea in old Kuwait: a wooden dhow, the town wall with mud houses, and Bu Darya, a big pink sea creature with a funny face, poking out of the water",
    heroW: "Hero writer", villainW: "Villain writer", duel: "Two AIs take turns: one writes the hero, one writes the villain.",
    music: "Music", lullaby: "lullaby", bouncy: "bouncy tune", mystery: "mystery tune", spooky: "spooky tune",
    welcome: "Welcome back! You were reading", cont: "Keep reading",
    share: "Share this story", sharing: "Making your link…", shared: "Your story's link:", copy: "Copy link", copied: "Copied!",
    storyFor: "A story for {N}", chose: "{N} chose:", theEnd: "The end", makeOwn: "Make your own story", notFound: "We couldn't find that story.",
  },
  ar: {
    hero: "من بطل الليلة؟", you: "اسمك", friends: "من سيأتي معك؟", f1: "الصديق الأول", f2: "الصديق الثاني",
    nh: "نورة", d1: "حمد", d2: "دانة",
    dictH: "كلمات الكويت القديمة في هذه القصة", dictNote: "اضغط على أي كلمة تحتها خط في القصة لترى معناها.",
    switchLang: "English", pick: "اختر قصة", read: "اقرأها لي", stop: "أوقف القراءة", funny: "اصنع وجهاً مضحكاً",
    back: "ارجع خطوة", again: "ابدأ قصة جديدة", another: "اقرأ طريقاً آخر", step: "الخطوة",
    ideaLabel: "تريد قصة جديدة تماماً؟ قل عمّ تكون (أو اتركها فارغة للمفاجأة)",
    ideaHint: "بو دريا يتعلم الغوص على اللؤلؤ", magic: "اخترع قصة جديدة",
    thinking: "بو دريا يحلم بما سيحدث بعد ذلك…", oops: "حدث خطأ ما. حاول مرة أخرى.",
    whatNext: "ماذا نفعل؟", or: "أو", painting: "نرسم الصورة…",
    sceneLabel: "بحر مقمر في الكويت القديمة: سفينة خشبية، وسور البلدة وبيوت الطين، وبو دريا، مخلوق بحري وردي كبير بوجه مضحك، يطل من الماء",
    heroW: "كاتب البطل", villainW: "كاتب الشرير", duel: "ذكاءان اصطناعيان يتناوبان: واحد يكتب البطل، والآخر يكتب الشرير.",
    music: "موسيقى", lullaby: "تهويدة", bouncy: "لحن مرح", mystery: "لحن غامض", spooky: "لحن مخيف",
    welcome: "أهلاً بعودتك! كنت تقرأ", cont: "تابع القراءة",
    share: "شارك هذه القصة", sharing: "نصنع الرابط…", shared: "رابط قصتك:", copy: "انسخ الرابط", copied: "تم النسخ!",
    storyFor: "قصة لـ {N}", chose: "اختار {N}:", theEnd: "النهاية", makeOwn: "اصنع قصتك", notFound: "لم نجد هذه القصة.",
  },
};
