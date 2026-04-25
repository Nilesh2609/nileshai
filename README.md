# Personal AI (Pearl-style chat)

Single-screen portfolio chat built with [Next.js](https://nextjs.org), the [Porsche Design System](https://designsystem.porsche.com/), and the [Vercel AI SDK](https://ai-sdk.dev/). The assistant answers from curated content in [`content/profile.md`](content/profile.md) via the chat API’s system prompt.

## Setup

1. Create `.env.local` from the example (same keys as [`.env.example`](.env.example)).

2. Set `GOOGLE_GENERATIVE_AI_API_KEY` in `.env.local` from [Google AI Studio](https://aistudio.google.com/apikey). The chat API uses `@ai-sdk/google` with the `gemini-2.0-flash` model.

3. Edit [`content/profile.md`](content/profile.md) with your real background, projects, and contact info.

4. Install and run the dev server:

   ```bash
   npm install
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) — the home route redirects to `/ai`.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — run production build locally
- `npm run lint` — ESLint

## Deploy (Vercel)

1. Push the repo and import the project in [Vercel](https://vercel.com).
2. Add `GOOGLE_GENERATIVE_AI_API_KEY` under Project → Settings → Environment Variables for Production (and Preview if needed).
3. Deploy; the app expects Node 18+ (see `package.json` / Vercel defaults).

## Porsche Design System notes

This project uses `@porsche-design-system/components-react` **v3**, which exposes the Tailwind theme at `@porsche-design-system/components-react/tailwindcss`. The root package entry resolves to JavaScript, so global CSS uses Tailwind + the PDS Tailwind theme only; component scripts and styling are loaded via `PorscheDesignSystemProvider` at runtime. Upgrading to PDS v4 may allow the single `@import '@porsche-design-system/components-react'` stylesheet pattern from the latest docs.
