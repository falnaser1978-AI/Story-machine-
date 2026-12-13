# Story Machine

Choose-your-path stories set in old Kuwait, in English or Arabic. The reader picks what happens next, Bu Darya the pink sea creature pulls funny faces, and old Kuwaiti words can be tapped to learn them. Pick one of three stories:

- **Bedtime**: Bu Darya can't sleep. 28 scenes, 14 endings.
- **Spooky in 5 sentences**: every scene is exactly five sentences, with a shiver from Um Al-Sa'af wal Leef and a silly twist at the end.
- **Friends adventure**: type in two friends' names and go out together on Gergee'an night.

It's a [Next.js](https://nextjs.org) app. The built-in stories work with no setup. Three extras switch on when you add keys:

- **AI stories** ([Groq](https://console.groq.com) or [OpenRouter](https://openrouter.ai)): brand-new stories. Bedtime stories run seven scenes and end with everyone asleep, spooky ones four scenes of exactly five sentences, and friends adventures six scenes.
- **Storyteller voice** ([ElevenLabs](https://elevenlabs.io)): **Read it to me** uses a voice designed for Bu Darya's stories, in English and Arabic. Without it, the browser's own voice reads instead.
- **Hero against villain**: in AI stories two different AIs take turns, one scene each. The hero writer (`gpt-oss-120b`) follows the hero and Bu Darya; the villain writer (`gpt-oss-20b`) invents a silly villain and writes their sneaky schemes. Each writer leaves a one-line tease for the other, shown under the scene with a "Hero writer" or "Villain writer" badge.
- **Mood music**: tap **♪ Music** for gentle background music that follows each scene: a music-box lullaby, a bouncy tune with a hand drum, a mysterious tune on the Arabic Hijaz scale, or a spooky drone. The tone comes from Bu Darya's mood in the scene, the story, and words in the scene itself (`lib/tone.ts`). The browser plays it (`lib/music.ts`), so there are no audio files, and it goes quiet while the story is read aloud.
- **The story remembers**: the app saves the reader's place after every page. Come back later on the same browser and it offers to carry on where you left off.
- **Share a story**: at the end of a story, **Share this story** saves it and gives it its own link, `/s/…`, that anyone can open to read the whole story and the choices made.
- **Storybook pictures** ([fal](https://fal.ai)): a hand-painted-style picture at the top of every page. Built-in scenes are painted once and saved with the app; AI-made scenes are painted while you read.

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
| `lib/pictures.ts` | The writer's one-line picture prompt for each built-in scene |
| `lib/art.ts` | The shared picture-book style, added to every picture prompt |
| `lib/fal.ts`, `app/api/illustrate` | Server only: paints a picture with fal |
| `scripts/illustrate.mjs`, `lib/illustrations.ts`, `public/illustrations/` | Paints the built-in scenes once (`npm run illustrate`) and lists them |
| `scripts/design-voice.mjs` | Designs the storyteller voice (`npm run voice:design`) |
| `lib/tone.ts`, `lib/music.ts` | Works out each scene's tone and plays matching music in the browser |
| `lib/store.ts`, `lib/saved.ts` | Server only: saves readers' places and shared stories (Vercel Blob, or `.data/` on your computer) and checks them first |
| `app/api/progress`, `app/api/share`, `app/s/[id]` | Save and load a reader's place; share a finished story; the shared story's page |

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

## Painting the storybook pictures

1. Get a key from fal.ai (Dashboard → Keys). fal needs prepaid credit; the default model, `fal-ai/flux/schnell`, costs about $0.003 a megapixel (about $0.0025 a picture), so all 48 built-in scenes come to about $0.12.
2. Paste it after `FAL_KEY=` in `.env.local`.
3. Paint every built-in scene (needs Node 22.18 or newer):

   ```bash
   npm run illustrate
   ```

   It paints one picture at a time into `public/illustrations/` and keeps going if one fails; run it again to finish the rest.
4. Look through the pictures. To repaint ones you don't like, name their scenes (the file names), for example:

   ```bash
   npm run illustrate -- start sp_start
   ```

5. Commit `public/illustrations/` and `lib/illustrations.ts`, so the live site has them too.

Two AIs work together. The writer decides what to draw: a one-line picture prompt for each built-in scene in `lib/pictures.ts`, and for AI-made scenes the story AI writes the line itself. The illustrator (fal) paints that line in one shared style with one description of Bu Darya (in `lib/art.ts`), so the pages look like the same book. To change a picture, edit its line and repaint that scene. Change `STYLE` there and run `npm run illustrate -- --all` for a whole new look. For richer pictures, try a stronger model with `FAL_MODEL`, for example `fal-ai/flux-pro/v1.1` (about $0.04 a picture).

## On Vercel

The Vercel project builds this as a Next.js app. Every push to `main` deploys. In the project's **Settings → Environment Variables**, add:

- `GROQ_API_KEY` or `OPENROUTER_API_KEY`: one of them is needed for AI stories (Groq is used if both are set)
- `GROQ_MODEL`: optional, default `openai/gpt-oss-120b`; any chat model from console.groq.com/docs/models
- `OPENROUTER_MODEL`: optional, any model id from openrouter.ai/models
- `AI_PROVIDER`: optional, `groq` or `openrouter` to force one
- `STORY_LIMIT_PER_HOUR`: optional, AI scenes one visitor can ask for per hour (default 40)
- `VILLAIN_MODEL`: optional, the villain writer's model (default `openai/gpt-oss-20b` on Groq; on OpenRouter it's the same model as the hero unless you set it)
- `BLOB_READ_WRITE_TOKEN`: added by Vercel when the project's Blob store (`story-machine-store`, private) is connected. It saves readers' places and shared stories. Without it, a Vercel deploy can't save; on your own computer, saves go to `.data/` instead.
- `SAVE_LIMIT_PER_HOUR`, `SHARE_LIMIT_PER_HOUR`: optional, saves (default 600) and shared stories (default 30) one visitor can make per hour
- `ELEVENLABS_API_KEY` and `ELEVENLABS_VOICE_ID`: both needed for the storyteller voice
- `ELEVENLABS_MODEL`: optional, default `eleven_multilingual_v2` (reads English and Arabic)
- `ELEVENLABS_VOICE_ID_AR`: optional, a voice of its own for the Arabic stories, such as `G1QUjBCuRBbLbAmYlTgl` (Abu Salem, a Kuwaiti voice from the ElevenLabs voice library). Library voices need a paid ElevenLabs plan; until then, or if the voice can't be reached, the main voice reads Arabic too
- `GEMINI_API_KEY`: optional. When set, the Arabic stories are read aloud with Gemini speech instead of ElevenLabs (English stays on ElevenLabs)
- `GEMINI_VOICE_AR`: optional, the Gemini voice for Arabic, default `Kore` (also `Puck`, `Charon`, and others)
- `GEMINI_TTS_MODEL`: optional, default `gemini-3.8-flash-tts` (about three times faster than `gemini-2.5-flash-preview-tts`)
- `VOICE_LIMIT_PER_HOUR`: optional, scenes one visitor can hear per hour (default 60)
- `FAL_KEY`: only needed for pictures of AI-made scenes (built-in pictures are already saved in the app)
- `FAL_MODEL`: optional, default `fal-ai/flux/schnell`
- `ART_LIMIT_PER_HOUR`: optional, AI-scene pictures one visitor can ask for per hour (default 30)

Then redeploy, since environment variables only apply to new deployments.

## Keeping the keys safe

- The keys live only in `.env.local` on your computer and in Vercel's environment variables. This repository is public, so never put them in code.
- The browser never sees the keys. The page calls `/api/story` and `/api/speak`, and only those server routes talk to Groq, OpenRouter, ElevenLabs and fal.
- A Vercel link is public, so anyone who has it can use your Groq, OpenRouter, ElevenLabs and fal allowance. On fal, keep only a small prepaid credit. Set a spending limit in Groq's billing settings if you're on a paid plan, a credit limit on the OpenRouter key, and on ElevenLabs give the key only the permissions it needs and a character limit if your plan offers one. The per-visitor limits help too, but each Vercel instance counts on its own, so they aren't exact.
