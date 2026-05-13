# Objection — Anonymous Source Verification (prototype)

This repository contains the **Objection** prototyping challenge materials and a **Next.js** web app that will implement the anonymous source verification MVP (sample case, manifest signing, rules-based scoring, certificate).

## Repository layout

- **`web/`** — Next.js 16 (App Router), TypeScript, Tailwind CSS. Run the app from this directory.
- **Repository root** — Challenge brief (PDF), journalist intake notes, and sample evidence files referenced by the prototype.

## Local development

```bash
cd web
cp .env.example .env.local
# Set HMAC_SECRET to a long random string for local signing.

npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploying to Vercel

Create a Vercel project and set the **root directory** to **`web`**. Add `HMAC_SECRET` in the project’s environment variables. Connect the GitHub repository and deploy from the `main` branch.

## Git history

Commits are intentionally small: evidence and brief first, then the Next.js scaffold, then configuration and documentation, so the history reads like incremental project work.
