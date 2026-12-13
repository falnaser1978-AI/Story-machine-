# Story Machine

Choose-your-path stories set in old Kuwait, in English or Arabic. The reader picks what happens next, Bu Darya the pink sea creature pulls funny faces, and old Kuwaiti words can be tapped to learn them. Pick one of three stories:

- **Bedtime**: Bu Darya can't sleep. 28 scenes, 14 endings.
- **Spooky in 5 sentences**: every scene is exactly five sentences, with a shiver from Um Al-Sa'af wal Leef and a silly twist at the end.
- **Friends adventure**: type in two friends' names and go out together on Gergee'an night.

`public/index.html` works on its own with the built-in stories. With an [OpenRouter](https://openrouter.ai) key, it can also make up brand-new stories with AI, either on your computer or on Vercel.

New stories follow whichever of the three stories is picked, with two or three choices in each scene: bedtime stories run seven scenes and end with everyone asleep, spooky ones four scenes of exactly five sentences, and friends adventures six scenes.

## What's where

| Path | What it does |
| --- | --- |
| `public/index.html` | The whole page: stories, pictures, both languages |
| `lib/story.js` | Builds the prompt, calls OpenRouter, checks the reply |
| `server.js` | Local server for `npm start` |
| `api/story.js`, `api/health.js` | The same thing as Vercel functions |

## On your computer

1. Copy the example settings file:

   ```bash
   cp .env.example .env
   ```

2. Open `.env` and paste your OpenRouter key after `OPENROUTER_API_KEY=`. You can also change `OPENROUTER_MODEL`.
3. Start the server (Node 20.12 or newer, no packages to install):

   ```bash
   npm start
   ```

4. Open http://localhost:8787. A **Make up a new story** box appears under the hero's name.

## On Vercel

The Vercel project serves `public/` and runs `api/` as functions. In the project's **Settings → Environment Variables**, add:

- `OPENROUTER_API_KEY`: your OpenRouter key (required for AI stories)
- `OPENROUTER_MODEL`: optional, any model id from openrouter.ai/models
- `STORY_LIMIT_PER_HOUR`: optional, AI scenes one visitor can ask for per hour (default 40)

Then redeploy, since environment variables only apply to new deployments. Without a key the site still works with the built-in stories.

## Keeping the key safe

- The key lives only in `.env` on your computer and in Vercel's environment variables. Never put it in `public/index.html`: this repository is public.
- The browser never sees the key. It talks to `server.js` or the Vercel functions, and only they talk to OpenRouter.
- The local server only listens on this computer (127.0.0.1).
- A Vercel link is public, so anyone who has it can make up stories on your OpenRouter account. Set a credit limit on the key in OpenRouter's settings. The per-visitor limit helps too, but each Vercel instance counts on its own, so it isn't exact.
