# Objection web app

Next.js 16 (App Router) + TypeScript + Tailwind. This folder is the **Vercel root** for deployment.

## Commands

```bash
cp .env.example .env.local
# Add HMAC_SECRET for signed manifests.

npm install
npm run dev
```

## Documentation

For **architecture**, **pipeline**, **why MVP choices were made**, and **submission checklist**, see the repo guide:

**[../docs/HOW_IT_WORKS_AND_WAS_BUILT.md](../docs/HOW_IT_WORKS_AND_WAS_BUILT.md)**

## Deploy

Connect the repo to Vercel (or similar), set project **Root Directory** to `web`, add `HMAC_SECRET`, deploy.
