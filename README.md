# Story Machine

Choose-your-path stories set in old Kuwait, in English or Arabic. The reader picks what happens next, Bu Darya the pink sea creature pulls funny faces, and old Kuwaiti words can be tapped to learn them. Pick one of three stories:

- **Bedtime**: Bu Darya can't sleep. 28 scenes, 14 endings.
- **Spooky in 5 sentences**: every scene is exactly five sentences, with a shiver from Um Al-Sa'af wal Leef and a silly twist at the end.
- **Friends adventure**: type in two friends' names and go out together on Gergee'an night.

It's a [Next.js](https://nextjs.org) app. The built-in stories work with no setup. Two extras switch on when you add keys:

- **AI stories** ([Groq](https://console.groq.com) or [OpenRouter](https://openrouter.ai)): brand-new stories. Bedtime stories run seven scenes and end with everyone asleep, spooky ones four scenes of exactly five sentences, and friends adventures six scenes.
- **Storyteller voice** ([ElevenLabs](https://elevenlabs.io)): **Read it to me** uses a voice designed for Bu Darya's stories, in English and Arabic. Without it, the browser's own voice reads instead.

## What's where

| Path | What it does |
| --- | --- |
| `app/page.tsx`, `app/layout.tsx`, `app/globals.css` | The page, fonts and styles |
| `components/StoryMachine.tsx` | Everything the reader does: stories, choices, names, languages, reading aloud, AI mode |
| `components/Scene.tsx` | The picture: the sea, the dhow, Bu Darya's face and the props |
| `lib/stories.ts` | The three built-in stories, in English and Arabic |
| `lib/glossary.ts` | The old-Kuwait words you can tap |
| `lib/themes.ts`, `lib/faces.ts` | Story titles, button text, and Bu Darya's faces |
| `lib/ai.ts` | Server only: builds the prompt, calls Groq or OpenRouter, checks the reply |
| `lib/elevenlabs.ts` | Server only: turns a scene into speech with ElevenLabs |
| `lib/limit.ts` | The per-visitor hourly limits |
| `app/api/story`, `app/api/speak`, `app/api/health` | The API routes the page calls |
| `scripts/design-voice.mjs` | Designs the storyteller voice (`npm run voice:design`) |

## On your computer

You need Node 20.9 or newer.

```bash
npm install
```

```bash
cp .env.example .env.local
```

Open `.env.local` and paste your Groq key after `GROQ_API_KEY=` (or an OpenRouter key after `OPENROUTER_API_KEY=`). If both are there, Groq is used. Skip this step to use only the built-in stories.

```bash
npm run dev
```

Open http://localhost:3000. With a key, a **Make up a new story** box appears under the story buttons.

## Making the storyteller voice

1. Get an API key from ElevenLabs (Profile → API Keys) and paste it after `ELEVENLABS_API_KEY=` in `.env.local`. Designing a voice needs the key to allow Text to Voice; reading aloud needs Text to Speech.

   **On the free ElevenLabs plan** you can't design a new voice through the API. Pick one of your ready-made voices instead: run `npm run voice:list`, listen to a few, and copy the `ELEVENLABS_VOICE_ID=...` line of the one you like into `.env.local`. Then skip to step 4.
2. Make three sample voices from the built-in description (a warm, playful grandfather storyteller from old Kuwait):

   ```bash
   npm run voice:design
   ```

   Or describe your own:

   ```bash
   npm run voice:design -- "a cheerful young woman with a bubbly, giggly voice"
   ```

3. Listen to `voice-previews/sample-1.mp3`, `sample-2.mp3` and `sample-3.mp3`, then keep the one you like:

   ```bash
   npm run voice:save -- 2
   ```

4. It prints a line like `ELEVENLABS_VOICE_ID=...`. Add it to `.env.local`, restart `npm run dev`, and **Read it to me** uses the new voice. The voice is also saved in your ElevenLabs account as "Bu Darya Storyteller".

## On Vercel

The Vercel project builds this as a Next.js app. Every push to `main` deploys. In the project's **Settings → Environment Variables**, add:

- `GROQ_API_KEY` or `OPENROUTER_API_KEY`: one of them is needed for AI stories (Groq is used if both are set)
- `GROQ_MODEL`: optional, default `openai/gpt-oss-120b`; any chat model from console.groq.com/docs/models
- `OPENROUTER_MODEL`: optional, any model id from openrouter.ai/models
- `AI_PROVIDER`: optional, `groq` or `openrouter` to force one
- `STORY_LIMIT_PER_HOUR`: optional, AI scenes one visitor can ask for per hour (default 40)
- `ELEVENLABS_API_KEY` and `ELEVENLABS_VOICE_ID`: both needed for the storyteller voice
- `ELEVENLABS_MODEL`: optional, default `eleven_multilingual_v2` (reads English and Arabic)
- `VOICE_LIMIT_PER_HOUR`: optional, scenes one visitor can hear per hour (default 60)

Then redeploy, since environment variables only apply to new deployments.

## Keeping the keys safe

- The keys live only in `.env.local` on your computer and in Vercel's environment variables. This repository is public, so never put them in code.
- The browser never sees the keys. The page calls `/api/story` and `/api/speak`, and only those server routes talk to Groq, OpenRouter and ElevenLabs.
- A Vercel link is public, so anyone who has it can use your Groq, OpenRouter and ElevenLabs allowance. Set a spending limit in Groq's billing settings if you're on a paid plan, a credit limit on the OpenRouter key, and on ElevenLabs give the key only the permissions it needs and a character limit if your plan offers one. The per-visitor limits help too, but each Vercel instance counts on its own, so they aren't exact.
