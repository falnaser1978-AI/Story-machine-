"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import Scene from "./Scene";
import { FACES, SILLY_FACES, type Face } from "@/lib/faces";
import { GLOSSARY } from "@/lib/glossary";
import { ILLUSTRATIONS } from "@/lib/illustrations";
import { STORIES } from "@/lib/stories";
import { Music } from "@/lib/music";
import { THEMES, THEME_IDS, UI } from "@/lib/themes";
import { toneFor } from "@/lib/tone";
import type { AiScene, Lang, Progress, Scene as SceneData, SharedStory, StoryBook, ThemeId } from "@/lib/types";

type Note = { word: string; meaning: string } | { msg: string } | null;

const escapeRx = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function load<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v == null ? fallback : (JSON.parse(v) as T);
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage may be off */ }
}

export default function StoryMachine() {
  const [lang, setLang] = useState<Lang>("en");
  const [theme, setTheme] = useState<ThemeId>("bed");
  const [id, setId] = useState("start");
  const [hist, setHist] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [f1, setF1] = useState("");
  const [f2, setF2] = useState("");
  const [idea, setIdea] = useState("");
  const [note, setNote] = useState<Note>(null);
  const [aiOn, setAiOn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [aiBook, setAiBook] = useState<StoryBook>({});
  const [artOn, setArtOn] = useState(false);
  /** AI scenes' pictures: a picture URL, or "loading" / "failed" */
  const [aiArt, setAiArt] = useState<Record<string, string>>({});
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [silly, setSilly] = useState<Face | null>(null);
  const [boing, setBoing] = useState(0);
  const [talking, setTalking] = useState(false);
  const [canTalk, setCanTalk] = useState(false);

  const cardRef = useRef<HTMLElement>(null);
  const sillyIdx = useRef(0);
  const sillyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const aiCount = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const speakCtrl = useRef<AbortController | null>(null);
  const [voiceOn, setVoiceOn] = useState(false);

  const musicRef = useRef<Music | null>(null);
  const [musicOn, setMusicOn] = useState(false);

  /** Saving: where the reader left off, and links to finished stories. */
  const [saveOn, setSaveOn] = useState(false);
  const [checked, setChecked] = useState(false);
  const [resume, setResume] = useState<Progress | null>(null);
  const [share, setShare] = useState<{ state: "idle" | "busy" | "done" | "error"; url?: string; msg?: string }>({ state: "idle" });
  const [copied, setCopied] = useState(false);
  const readerRef = useRef("");

  const U = UI[lang];
  const T = THEMES[theme];
  const hero = name.trim() || U.nh;
  const pal1 = f1.trim() || U.d1;
  const pal2 = f2.trim() || U.d2;

  // Names are remembered in this browser only.
  useEffect(() => {
    setName(load("bd-name", ""));
    const fr = load<string[]>("bd-friends", []);
    setF1(fr[0] || "");
    setF2(fr[1] || "");
    setCanTalk(typeof window !== "undefined" && "speechSynthesis" in window);
    fetch("/api/health", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then(async (j) => {
        setAiOn(j?.ai === true);
        setArtOn(j?.art === true);
        if (j?.voice === true) { setVoiceOn(true); setCanTalk(true); }
        if (j?.save !== true) return;
        setSaveOn(true);
        // A reader who comes back can carry on where they left off.
        const r = await fetch(`/api/progress?reader=${readerId()}`, { cache: "no-store" });
        const saved = r.ok ? ((await r.json()) as { state?: Progress }).state : null;
        if (saved && (saved.hist.length > 0 || saved.id.startsWith("ai"))) setResume(saved);
      })
      .catch(() => {})
      .finally(() => setChecked(true));
  }, []);

  /** This browser's reader id: random, kept in localStorage, used to save their place. */
  function readerId() {
    if (!readerRef.current) {
      let r = load<string>("bd-reader", "");
      if (!/^[A-Za-z0-9_-]{16,64}$/.test(r)) {
        r = crypto.randomUUID().replaceAll("-", "");
        save("bd-reader", r);
      }
      readerRef.current = r;
    }
    return readerRef.current;
  }

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const scene: SceneData = aiBook[id] || STORIES[lang][id] || STORIES.en[id] || STORIES.en[T.start];
  const fill = useCallback(
    (s: string) => s.replaceAll("{N}", hero).replaceAll("{F1}", pal1).replaceAll("{F2}", pal2),
    [hero, pal1, pal2],
  );
  const lines = scene.x.map(fill);

  // Old-Kuwait words become tappable buttons.
  const gloss = GLOSSARY[lang];
  const wordRx = useMemo(() => {
    const terms = Object.keys(gloss).sort((a, b) => b.length - a.length);
    return new RegExp(`(?<!\\p{L})(${terms.map(escapeRx).join("|")})(?!\\p{L})`, "gu");
  }, [gloss]);
  const termFor = (w: string) => Object.keys(gloss).find((t) => t.toLowerCase() === w.toLowerCase()) || w;
  const mark = (s: string): ReactNode[] => {
    const out: ReactNode[] = [];
    let i = 0;
    for (const m of s.matchAll(wordRx)) {
      const at = m.index ?? 0;
      if (at > i) out.push(s.slice(i, at));
      const term = termFor(m[1]);
      out.push(
        <button key={at} type="button" className="w" onClick={() => setNote({ word: term, meaning: gloss[term] || "" })}>
          {m[1]}
        </button>,
      );
      i = at + m[0].length;
    }
    if (i < s.length) out.push(s.slice(i));
    return out;
  };

  const stopTalk = useCallback(() => {
    try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch { /* ignore */ }
    speakCtrl.current?.abort();
    speakCtrl.current = null;
    if (audioRef.current) {
      audioRef.current.pause();
      if (audioRef.current.src.startsWith("blob:")) URL.revokeObjectURL(audioRef.current.src);
      audioRef.current = null;
    }
    setTalking(false);
  }, []);

  const bounce = () => setBoing((b) => b + 1);
  const scrollToCard = () => {
    if (window.innerWidth >= 900 || !cardRef.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cardRef.current.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const show = (next: string, history: string[]) => {
    stopTalk();
    setHist(history);
    setId(next);
    setNote(null);
    setShare({ state: "idle" });
    setCopied(false);
    bounce();
  };
  const go = (next: string) => { show(next, [...hist, id]); scrollToCard(); };
  const back = () => { if (hist.length) show(hist[hist.length - 1], hist.slice(0, -1)); };
  const restart = () => show(T.start, []);
  const pickTheme = (t: ThemeId) => { setTheme(t); show(THEMES[t].start, []); };

  /** Paints the picture for an AI-made scene while the reader reads it. */
  async function paintAi(sid: string, picture: string) {
    setAiArt((a) => ({ ...a, [sid]: "loading" }));
    try {
      const r = await fetch("/api/illustrate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ picture: picture.slice(0, 1500) }),
      });
      if (!r.ok) throw new Error(((await r.json().catch(() => ({}))) as { error?: string }).error || "no picture");
      const url = URL.createObjectURL(await r.blob());
      setAiArt((a) => ({ ...a, [sid]: url }));
    } catch (e) {
      console.warn("[illustrate]", e instanceof Error ? e.message : e);
      setAiArt((a) => ({ ...a, [sid]: "failed" }));
    }
  }

  async function makeUp(label: string | null) {
    if (busy) return;
    const fresh = label === null;
    const chain: { text: string; picked: string }[] = [];
    if (!fresh) {
      const picks = { ...picked, [id]: label };
      setPicked(picks);
      for (const sid of [...hist, id]) {
        const s = aiBook[sid];
        if (s) chain.push({ text: s.x.join(" "), picked: picks[sid] || "" });
      }
    }
    stopTalk();
    setBusy(true);
    setNote({ msg: U.thinking });
    try {
      const r = await fetch("/api/story", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: hero, friends: [pal1, pal2], theme, idea: idea.trim(), history: chain, lang }),
      });
      const j = (await r.json().catch(() => ({}))) as Partial<AiScene> & { error?: string };
      if (!r.ok || !Array.isArray(j.paragraphs)) throw new Error(j.error || U.oops);
      const sid = `ai${++aiCount.current}`;
      const made: SceneData = {
        ai: 1,
        t: String(j.title || ""),
        m: j.mood && FACES[j.mood] ? j.mood : "happy",
        p: Array.isArray(j.props) ? j.props : [],
        x: j.paragraphs.map(String),
        pic: typeof j.picture === "string" ? j.picture : "",
        ...(j.writer === "hero" || j.writer === "villain" ? { w: j.writer } : {}),
        ...(typeof j.taunt === "string" && j.taunt ? { tt: j.taunt } : {}),
        ...(j.ending ? { e: 1 as const } : { c: (j.choices || []).map((c): [string, string] => [String(c), ""]) }),
      };
      setAiBook((b) => ({ ...b, [sid]: made }));
      if (artOn) void paintAi(sid, made.pic || [made.t, ...made.x].join(" "));
      if (fresh) show(sid, []);
      else show(sid, [...hist, id]);
      scrollToCard();
    } catch (e) {
      setNote({ msg: e instanceof Error ? e.message : U.oops });
    } finally {
      setBusy(false);
    }
  }

  const choose = (i: number) => {
    const c = scene.c?.[i];
    if (!c) return;
    if (scene.ai) void makeUp(c[0]);
    else go(c[1]);
  };

  const funny = () => {
    setSilly(SILLY_FACES[sillyIdx.current++ % SILLY_FACES.length]);
    bounce();
    clearTimeout(sillyTimer.current);
    sillyTimer.current = setTimeout(() => setSilly(null), 2200);
  };
  useEffect(() => () => clearTimeout(sillyTimer.current), []);
  useEffect(() => stopTalk, [stopTalk]);

  /** The browser's own voice: used when the storyteller voice is off or fails. */
  const browserSpeak = (text: string) => {
    try {
      if (!("speechSynthesis" in window)) return setTalking(false);
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === "ar" ? "ar" : "en";
      u.rate = 0.9;
      u.pitch = 1.1;
      u.onend = () => setTalking(false);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
      setTalking(true);
    } catch {
      setTalking(false);
    }
  };

  const read = async () => {
    if (talking) return stopTalk();
    const end = scene.e ? ` ${T[lang].end(hero)}` : ` ${U.whatNext} ${(scene.c || []).map((c) => fill(c[0])).join(`. ${U.or} `)}.`;
    const text = [scene.t, ...lines].join(" ") + end;
    if (!voiceOn) return browserSpeak(text);

    // Bu Darya's storyteller voice, from ElevenLabs through /api/speak.
    const ctrl = new AbortController();
    speakCtrl.current = ctrl;
    setTalking(true);
    try {
      const r = await fetch("/api/speak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, lang }),
        signal: ctrl.signal,
      });
      if (!r.ok) throw new Error(((await r.json().catch(() => ({}))) as { error?: string }).error || U.oops);
      const url = URL.createObjectURL(await r.blob());
      if (ctrl.signal.aborted) return URL.revokeObjectURL(url);
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.onended = () => { URL.revokeObjectURL(url); setTalking(false); };
      await audio.play();
    } catch (e) {
      if (ctrl.signal.aborted) return;
      console.warn("[speak]", e instanceof Error ? e.message : e);
      browserSpeak(text);
    }
  };

  // Save the reader's place a moment after each change (not before they've said whether to carry on).
  useEffect(() => {
    if (!checked || resume || !saveOn) return;
    const state: Progress = { v: 1, lang, theme, id, hist, aiBook, picked, idea: idea.trim(), at: 0 };
    const t = setTimeout(() => {
      fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reader: readerId(), state }),
        keepalive: true,
      }).catch(() => {});
    }, 700);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checked, resume, saveOn, lang, theme, id, hist, aiBook, picked, idea]);

  const keepReading = () => {
    const s = resume;
    if (!s) return;
    setResume(null);
    setLang(s.lang);
    setTheme(s.theme);
    setAiBook(s.aiBook);
    setPicked(s.picked);
    setIdea(s.idea);
    aiCount.current = Math.max(0, ...Object.keys(s.aiBook).map((k) => Number(k.slice(2)) || 0));
    show(s.id, s.hist);
    const here = s.aiBook[s.id];
    if (here && artOn) void paintAi(s.id, here.pic || [here.t, ...here.x].join(" "));
  };
  const resumeTitle = resume ? (resume.aiBook[resume.id] || STORIES[resume.lang][resume.id])?.t || "" : "";

  // Background music that follows the tone of each scene.
  const tone = useMemo(() => toneFor(theme, scene.m, [scene.t, ...scene.x].join(" "), Boolean(scene.e)), [theme, scene]);
  const toggleMusic = () => {
    if (musicRef.current) {
      musicRef.current.stop();
      musicRef.current = null;
      setMusicOn(false);
      return;
    }
    const m = new Music();
    m.start();
    m.duck(talking);
    m.play(tone);
    musicRef.current = m;
    setMusicOn(true);
  };
  useEffect(() => { musicRef.current?.play(tone); }, [tone]);
  useEffect(() => { musicRef.current?.duck(talking); }, [talking]);
  useEffect(() => () => musicRef.current?.stop(), []);

  /** Saves the finished story and shows its link. */
  async function shareStory() {
    if (share.state === "busy") return;
    setShare({ state: "busy" });
    const ids = [...hist, id];
    const scenes: SharedStory["scenes"] = [];
    ids.forEach((sid, i) => {
      const s = aiBook[sid] || STORIES[lang][sid] || STORIES.en[sid];
      if (!s) return;
      const label = s.ai ? picked[sid] : s.c?.find((c) => c[1] === ids[i + 1])?.[0];
      scenes.push({
        title: s.t,
        paragraphs: s.x.map(fill),
        mood: s.m,
        ...(s.w && { writer: s.w }),
        ...(s.tt && { taunt: s.tt }),
        ...(label && { picked: fill(label) }),
      });
    });
    try {
      const r = await fetch("/api/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ story: { lang, theme, hero, ai: Boolean(scene.ai), scenes } }),
      });
      const j = (await r.json().catch(() => ({}))) as { path?: string; error?: string };
      if (!r.ok || !j.path) throw new Error(j.error || U.oops);
      setShare({ state: "done", url: `${window.location.origin}${j.path}` });
    } catch (e) {
      setShare({ state: "error", msg: e instanceof Error ? e.message : U.oops });
    }
  }
  const copyLink = async () => {
    if (!share.url) return;
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) await navigator.share({ title: scene.t, url: share.url });
      else await navigator.clipboard.writeText(share.url);
      setCopied(true);
    } catch { /* closed the share sheet */ }
  };

  /** This page's picture: painted once for built-in scenes, live for AI scenes. */
  const art = scene.ai ? aiArt[id] : ILLUSTRATIONS[id];

  const face = silly || (busy ? FACES.giggle : FACES[scene.m] || FACES.happy);

  return (
    <>
      <header className="band">
        <div className="wrap">
          <div>
            <h1>{T[lang].h}</h1>
            <p>{T[lang].sub}</p>
            <button className="ghost" type="button" onClick={() => { stopTalk(); setNote(null); setLang(lang === "ar" ? "en" : "ar"); }}>
              {U.switchLang}
            </button>
          </div>
          <div className="names">
            <div>
              <label htmlFor="kidname">{U.hero}</label>
              <input id="kidname" maxLength={20} autoComplete="off" placeholder={U.you} value={name}
                onChange={(e) => { setName(e.target.value); save("bd-name", e.target.value); }} />
            </div>
            {T.friends && (
              <div>
                <label htmlFor="fr1">{U.friends}</label>
                <div className="pair">
                  <input id="fr1" maxLength={20} autoComplete="off" placeholder={U.f1} aria-label={U.f1} value={f1}
                    onChange={(e) => { setF1(e.target.value); save("bd-friends", [e.target.value, f2]); }} />
                  <input id="fr2" maxLength={20} autoComplete="off" placeholder={U.f2} aria-label={U.f2} value={f2}
                    onChange={(e) => { setF2(e.target.value); save("bd-friends", [f1, e.target.value]); }} />
                </div>
              </div>
            )}
          </div>
        </div>
        <nav className="wrap themes" aria-label={U.pick}>
          {THEME_IDS.map((t) => (
            <button key={t} type="button" aria-pressed={t === theme} onClick={() => pickTheme(t)}>
              {THEMES[t][lang].tab}
            </button>
          ))}
        </nav>
        {aiOn && (
          <form className="wrap" id="aibox" onSubmit={(e: FormEvent) => { e.preventDefault(); void makeUp(null); }}>
            <div>
              <label htmlFor="idea">{U.ideaLabel}</label>
              <input id="idea" maxLength={120} autoComplete="off" placeholder={U.ideaHint} value={idea} onChange={(e) => setIdea(e.target.value)} />
            </div>
            <button className="fun" id="magic" type="submit" disabled={busy}>{U.magic}</button>
            <p className="duel-note">{U.duel}</p>
          </form>
        )}
      </header>

      <main className="band">
        <div className="wrap stage">
          <div className="scene">
            <Scene face={face} props={scene.p} boing={boing} label={U.sceneLabel} onClick={funny} />
            <div className="tools">
              {canTalk && <button className="ghost" type="button" onClick={read}>{talking ? U.stop : U.read}</button>}
              <button className="ghost" type="button" aria-pressed={musicOn} onClick={toggleMusic}>
                ♪ {U.music}{musicOn ? `: ${U[tone]}` : ""}
              </button>
              <button className="fun" type="button" onClick={funny}>{U.funny}</button>
            </div>
          </div>

          <article className={T.five ? "card five" : "card"} aria-live="polite" ref={cardRef}>
            {resume && (
              <div className="welcome" dir="auto">
                <p>{UI[resume.lang].welcome} <b>“{resumeTitle}”</b></p>
                <div className="row">
                  <button className="fun" type="button" onClick={keepReading}>{UI[resume.lang].cont}</button>
                  <button className="ghost" type="button" onClick={() => setResume(null)}>{UI[resume.lang].again}</button>
                </div>
              </div>
            )}
            {art === "loading" ? (
              <div className="art painting"><span>{U.painting}</span></div>
            ) : art && art !== "failed" ? (
              <figure className="art" key={id}><img src={art} alt="" /></figure>
            ) : null}
            <div className="trail">
              {[...hist, id].map((s, i) => <i key={i} />)}
              <span>{U.step} {hist.length + 1}</span>
              {scene.w && <span className={`writer ${scene.w}`}>{scene.w === "villain" ? U.villainW : U.heroW}</span>}
            </div>
            {scene.tt && <p className="taunt" dir="auto">“{scene.tt}”</p>}
            <h2 dir="auto">{scene.t}</h2>
            <div id="txt" dir="auto">
              {lines.map((s, i) => <p key={i}>{mark(s)}</p>)}
            </div>
            {note && (
              <div id="def">
                {"word" in note ? <><b>{note.word}: </b>{note.meaning}</> : note.msg}
              </div>
            )}
            <div id="ch" dir="auto">
              {scene.e ? (
                <p className="end">{T[lang].end(hero)}</p>
              ) : (
                (scene.c || []).map(([label], i) => (
                  <button key={i} type="button" className="pick" disabled={busy} onClick={() => choose(i)}>{fill(label)}</button>
                ))
              )}
            </div>
            {scene.e && saveOn && (
              <div className="share">
                {share.state === "done" && share.url ? (
                  <>
                    <p>{U.shared} <a href={share.url} target="_blank" rel="noopener">{share.url}</a></p>
                    <button className="ghost" type="button" onClick={copyLink}>{copied ? U.copied : U.copy}</button>
                  </>
                ) : (
                  <button className="fun" type="button" disabled={share.state === "busy"} onClick={shareStory}>
                    {share.state === "busy" ? U.sharing : U.share}
                  </button>
                )}
                {share.state === "error" && <p className="oops">{share.msg}</p>}
              </div>
            )}
            <div className="row">
              {hist.length > 0 && <button className="ghost" type="button" onClick={back}>{U.back}</button>}
              <button className="ghost" type="button" onClick={restart}>{scene.e ? U.another : U.again}</button>
            </div>
          </article>
        </div>
      </main>

      <footer className="band">
        <div className="wrap">
          <h2>{U.dictH}</h2>
          <p className="note">{U.dictNote}</p>
          <dl className="dict">
            {Object.entries(gloss).map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
      </footer>
    </>
  );
}
