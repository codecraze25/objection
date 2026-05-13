# Objection — Anonymous Source Verification (prototype)

This repository contains the **Objection** prototyping challenge materials and a **Next.js** web app that will implement the anonymous source verification MVP (sample case, manifest signing, rules-based scoring, certificate).

## Repository layout

| Location | Contents |
|----------|----------|
| [`web/`](web/) | Next.js 16 (App Router), TypeScript, Tailwind CSS — **run and deploy this app** (Vercel root directory = `web`). |
| [`docs/`](docs/) | Challenge brief and other reference documents. |
| [`sample-evidence/`](sample-evidence/) | Sample evidence files for the scenario (PDF, DOCX, TXT, MP3). |

The repository root keeps only **project-level** files (for example `README.md`, `.gitignore`) plus the `web/` application folder.

**Full walkthrough:** [How it works & how it was built](docs/HOW_IT_WORKS_AND_WAS_BUILT.md) (architecture, file map, build process, deploy + submission checklist).

## Local development

```bash
cd web
cp .env.example .env.local
# Set HMAC_SECRET to a long random string for local signing.

npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). **Run sample verification** (`/verify`) reads [`sample-evidence/`](sample-evidence/), hashes files, builds a signed manifest when `HMAC_SECRET` is set, and applies the rules score. **View sample certificate** (`/certificate/sample`) is the editor-facing summary with attribution text to copy.

## Deploying to Vercel

Create a Vercel project and set the **root directory** to **`web`**. Add `HMAC_SECRET` in the project’s environment variables. Connect the GitHub repository and deploy from the `main` branch.

## Git history

Commits are intentionally small: evidence and brief first, then the Next.js scaffold, then configuration and documentation, so the history reads like incremental project work.
