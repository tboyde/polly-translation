# PollyGlot 🦜

A chat-style AI translation app. Type a message, pick a destination language, and Polly translates it — framed like a boarding pass for your words. Built with React + Vite on the front end and a small Express server that proxies OpenAI so your API key never reaches the browser.

## Features

- 💬 Ongoing chat interface — your messages and Polly's translations build up a conversation
- 🎫 Boarding-pass styling — each translation is a "flight" to its destination language
- 🌍 French, Spanish, and Japanese, picked from a single shared language list
- 🔒 API key stays server-side; the browser only ever talks to your own `/api/translate`
- 🛡️ Hardened endpoint: language allow-list, input limits, output token cap, request timeout, and per-IP rate limiting

## Tech stack

- **Frontend:** React 18, Vite
- **Backend:** Express 5, OpenAI SDK
- **Runtime:** Node.js 20.19+ (the version is pinned in `.nvmrc`)

## Prerequisites

- Node.js **20.19+** or **22.12+** (Vite 7 requires it). If you use `nvm`:
  ```bash
  nvm use   # reads .nvmrc → Node 20
  ```
- An OpenAI API key (or a compatible endpoint).

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:
   ```bash
   AI_KEY=sk-your-openai-api-key
   AI_URL=https://api.openai.com/v1
   AI_MODEL=gpt-4o-mini
   ```
   | Variable   | Description                                              |
   |------------|----------------------------------------------------------|
   | `AI_KEY`   | Your OpenAI API key. **Never commit this** (it's gitignored). |
   | `AI_URL`   | API base URL — the standard OpenAI endpoint, or any compatible one. |
   | `AI_MODEL` | The chat model to use, e.g. `gpt-4o-mini`.               |

## Running

Start the API server and the Vite dev server together:

```bash
npm start
```

This runs both processes (labeled `[server]` and `[web]`). The app is served at **http://localhost:5173**, and Vite proxies `/api` requests to the Express server on **http://localhost:3000**.

> **You need both running.** If you start only the front end, translation requests have nowhere to go and you'll see "Translation request failed."

To run them individually instead:

```bash
npm run server   # Express API only  → :3000
npm run dev      # Vite front end only → :5173
```

## Other scripts

```bash
npm run build     # production build → dist/
npm run preview   # preview the production build
```

## Project structure

```
.
├── server.js                     # Express API: validates input + proxies OpenAI
├── vite.config.js                # Vite config + dev proxy (/api → :3000)
├── index.html
└── src/
    ├── App.jsx                   # conversation state + send flow
    ├── components/               # Header, ChatWindow, ChatMessage, ChatComposer,
    │                             #   TypingIndicator, LanguageSelector
    ├── services/translateText.js # fetch wrapper around POST /api/translate
    └── constants/
        ├── languages.json        # single source of truth (read by client AND server)
        └── languages.js          # client-side helpers over languages.json
```

## How it works

1. You type a message and pick a destination language, then hit send.
2. The browser POSTs `{ text, language }` (a language **code**) to `/api/translate`.
3. The Express server validates the input against the shared allow-list, builds the prompt server-side, and calls OpenAI with your key.
4. The translation comes back and appears as a new message from Polly.

## Adding a language

Add one entry to [`src/constants/languages.json`](src/constants/languages.json) with a `code`, `label`, and `flag`. Because both the client and the server read that file, the new language flows automatically to the picker, the display, and the server-side validation — no other changes needed.

## Security notes

- The OpenAI key lives only on the server; the client never sees it.
- The `/api/translate` endpoint caps input length, caps output tokens, times out hung requests, and rate-limits per IP.
- The in-memory rate limiter is per-process — fine for a single instance; use a shared store (e.g. Redis) if you scale to multiple instances.

---

Based on a project from the [Scrimba AI Engineer Path](https://scrimba.com/the-ai-engineer-path-c02v).
