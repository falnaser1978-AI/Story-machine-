# Story Machine

**Bu Darya can't sleep**: a choose-your-path bedtime story set in old Kuwait. The reader picks what happens next, Bu Darya pulls funny faces, and old Kuwaiti words can be tapped to learn them.

`index.html` works on its own with the built-in story. Run the local server to also make up brand-new stories with AI through [OpenRouter](https://openrouter.ai).

## Make up new stories with OpenRouter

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

Each new story runs up to five scenes, with two or three choices in each, and ends with everyone falling asleep.

## Keeping the key safe

- The key lives only in `.env`, which Git ignores. Never put it in `index.html`: this repository is public.
- The browser never sees the key. It talks to `server.js`, and only `server.js` talks to OpenRouter.
- The server only listens on this computer (127.0.0.1).
