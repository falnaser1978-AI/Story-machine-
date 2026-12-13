// A shared story: /s/ID shows one finished story as a little book anyone can read.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { loadJSON } from "@/lib/store";
import { THEMES, UI } from "@/lib/themes";
import type { SharedStory } from "@/lib/types";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

async function find(id: string) {
  return /^[A-Za-z0-9]{6,32}$/.test(id) ? loadJSON<SharedStory>(`stories/${id}.json`) : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = await find((await params).id);
  if (!story) return { title: "Story Machine" };
  const U = UI[story.lang];
  return {
    title: `${story.scenes[0].title} · Story Machine`,
    description: U.storyFor.replace("{N}", story.hero),
    robots: { index: false },
  };
}

export default async function SharedStoryPage({ params }: Props) {
  const story = await find((await params).id);
  if (!story) notFound();
  const { lang, hero } = story;
  const U = UI[lang];
  const T = THEMES[story.theme][lang];
  const last = story.scenes.length - 1;

  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
      <header className="band">
        <div className="wrap">
          <div>
            <h1>{T.h}</h1>
            <p>{U.storyFor.replace("{N}", hero)}</p>
            {story.ai && <p className="duel-note">{U.duel}</p>}
          </div>
        </div>
      </header>
      <main className="band">
        <div className="wrap book">
          {story.scenes.map((s, i) => (
            <article className="card" key={i}>
              <div className="trail">
                {story.scenes.slice(0, i + 1).map((_, j) => <i key={j} />)}
                <span>{U.step} {i + 1}</span>
                {s.writer && <span className={`writer ${s.writer}`}>{s.writer === "villain" ? U.villainW : U.heroW}</span>}
              </div>
              {s.taunt && <p className="taunt" dir="auto">“{s.taunt}”</p>}
              <h2 dir="auto">{s.title}</h2>
              <div dir="auto">
                {s.paragraphs.map((p, k) => <p key={k}>{p}</p>)}
              </div>
              {i < last && s.picked && (
                <p className="chose" dir="auto"><b>{U.chose.replace("{N}", hero)}</b> {s.picked}</p>
              )}
              {i === last && <p className="end">{T.end(hero)}</p>}
            </article>
          ))}
          <div className="row">
            <Link className="fun button-link" href="/">{U.makeOwn}</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
