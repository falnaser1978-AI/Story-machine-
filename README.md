# Story Machine

Choose-your-path stories set in old Kuwait, in English or Arabic. The reader picks what happens next, Bu Darya the pink sea creature pulls funny faces, and old Kuwaiti words can be tapped to learn them. Pick one of three stories:

- **Bedtime**: Bu Darya can't sleep. 28 scenes, 14 endings.
- **Spooky in 5 sentences**: every scene is exactly five sentences, with a shiver from Um Al-Sa'af wal Leef and a silly twist at the end.
- **Friends adventure**: type in two friends' names and go out together on Gergee'an night.

It's a [Next.js](https://nextjs.org) app. The built-in stories work with no setup. With an [OpenRouter](https://openrouter.ai) key, it can also make up brand-new stories with AI: bedtime stories run seven scenes and end with everyone asleep, spooky ones four scenes of exactly five sentences, and friends adventures six scenes.

## What's where

| Path | What it does |
| --- | --- |
| `app/page.tsx`, `app/layout.tsx`, `app/globals.css` | The page, fonts and styles |
| `components/StoryMachine.tsx` | Everything the reader does: stories, choices, names, languages, reading aloud, AI mode |
| `components/Scene.tsx` | The picture: the sea, the dhow, Bu Darya's face and the props |
| `lib/stories.ts` | The three built-in stories, in English and Arabic |
| `lib/glossary.ts` | The old-Kuwait words you can tap |
| `lib/themes.ts`, `lib/faces.ts` | Story titles, button text, and Bu Darya's faces |
| `lib/openrouter.ts` | Server only: builds the prompt, calls OpenRouter, checks the reply |
| `app/api/story`, `app/api/health` | The API routes the page calls |

## On your computer

You need Node 20.9 or newer.

```bash
npm install
```

```bash
cp .env.example .env.local
```

Open `.env.local` and paste your OpenRouter key after `OPENROUTER_API_KEY=`. Skip this step to use only the built-in stories.

```bash
npm run dev
```

Open http://localhost:3000. With a key, a **Make up a new story** box appears under the story buttons.

## On Vercel

The Vercel project builds this as a Next.js app. Every push to `main` deploys. In the project's **Settings → Environment Variables**, add:

- `OPENROUTER_API_KEY`: your OpenRouter key (required for AI stories)
- `OPENROUTER_MODEL`: optional, any model id from openrouter.ai/models
- `STORY_LIMIT_PER_HOUR`: optional, AI scenes one visitor can ask for per hour (default 40)

Then redeploy, since environment variables only apply to new deployments.

## Keeping the key safe

- The key lives only in `.env.local` on your computer and in Vercel's environment variables. This repository is public, so never put it in code.
- The browser never sees the key. The page calls `/api/story`, and only that server route talks to OpenRouter.
- A Vercel link is public, so anyone who has it can make up stories on your OpenRouter account. Set a credit limit on the key in OpenRouter's settings. The per-visitor limit helps too, but each Vercel instance counts on its own, so it isn't exact.
