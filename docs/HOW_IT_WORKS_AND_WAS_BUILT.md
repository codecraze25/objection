# How Objection Works Here — And How This Build Was Done

This single document is for **reviewers** and for **you** at submission time: what the prototype does, how the pieces connect, how to run and deploy it, and how the work was approached (so you can reuse or shorten it for the brief’s “one paragraph” on tools and workflow).

---

## 1. What this prototype is for

Anonymous sources often need **protection**. Newsrooms still need a **defensible record** that a defined evidence package was handled consistently—without publishing raw material on the public web.

**This app does not claim every allegation is true.** It demonstrates that a **specific** sample package was:

1. Read from disk  
2. Hashed per file (SHA-256)  
3. Bound into a **canonical manifest** and hashed again  
4. **Signed** with a server-only **HMAC** over that manifest string  
5. Scored with a **fixed, transparent rules rubric**  
6. Summarized on a **public certificate** with **copy-ready attribution** text  

The certificate and marketing copy avoid exposing email bodies, transcripts, or document contents.

---

## 2. How it works (technical flow)

### 2.1 Repository layout

| Path | Role |
|------|------|
| `web/` | Next.js 16 app (App Router, TypeScript, Tailwind). **Vercel project root = `web`**. |
| `sample-evidence/` | Bundled scenario files (intake notes, email PDF, comparison memo, audio, personal notes). |
| `docs/` | Challenge brief PDF + this write-up. |

The app resolves evidence with `../sample-evidence` relative to the `web/` working directory (normal clone layout). `next.config.ts` sets `outputFileTracingRoot` to the **monorepo root** and includes `./sample-evidence/**/*` in the serverless trace so **Vercel** can still read those files when only `web/` is the deploy root.

### 2.2 Routes

| Route | Purpose |
|-------|---------|
| `/` | Marketing: problem, approach, how it works, example certificate preview, CTAs. |
| `/verify` | **Dynamic** technical run: file list, per-file SHA-256, canonical manifest + manifest hash, HMAC (if `HMAC_SECRET` is set), rules score + dimension bullets. |
| `/certificate/sample` | **Dynamic** editor-facing certificate + attribution copy button. Other `caseId` values → 404. |

### 2.3 Pipeline (one request)

Roughly:

1. **`getSampleCaseVerification()`** (`web/lib/sample-evidence/verify-sample-case.ts`) loads each expected file from `sample-evidence/`.  
2. **Hashes** each present file (`web/lib/crypto/manifest.ts` — `sha256HexOfBuffer`).  
3. Builds a **manifest object** (schema version, case id, ISO timestamp, sorted items with `filename`, `category`, `size_bytes`, `sha256_hex` or `null`).  
4. Serializes with **`canonicalStringify`** (`web/lib/crypto/canonical-json.ts`) so the same inputs always yield the same UTF-8 string.  
5. **Manifest SHA-256** = hash of that string.  
6. **HMAC-SHA256** = HMAC of the same canonical string with `process.env.HMAC_SECRET`.  
7. **`scoreEvidencePackage`** (`web/lib/verify/rules-score.ts`) applies the rubric (e.g. +25 intake, +25 email, +20 comparison memo, +15 audio, +15 notes, −10 per missing category; clamp 0–100; bands 80+ / 60–79 / &lt;60) and emits short **consistency / corroboration / plausibility** lines derived from presence—not from an LLM.  
8. The **certificate** page reads the same payload and renders non-sensitive fields plus attribution.

**Timestamp “anchor”** on the certificate is explicitly **simulated** in the prototype; production would use a timestamp authority, transparency log, or similar (see certificate UI copy).

### 2.4 Important files (map)

- `web/lib/fixtures/sample-case.ts` — Case id, titles, file list, certificate slug `sample`.  
- `web/lib/fixtures/evidence-category.ts` — Evidence category union (avoids circular types).  
- `web/lib/sample-evidence/root.ts` — Resolves `sample-evidence` path.  
- `web/lib/crypto/*` — Canonical JSON + manifest build + HMAC.  
- `web/lib/verify/rules-score.ts` — Scoring and narrative dimensions.  
- `web/app/page.tsx` — Marketing landing.  
- `web/app/verify/page.tsx` — Technical verification UI.  
- `web/app/certificate/[caseId]/page.tsx` — Certificate + `AttributionCopy` client control.  
- `web/components/site-header.tsx` / `site-footer.tsx` — Global chrome.

---

## 3. How I built it (process, tools, decisions)

You can paste this section (or shorten it) into the brief’s **one paragraph** about AI workflow and tools. Adjust voice (“I” vs “we”) to match your outlet.

- **Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, deployed as a standard Node/Vercel-style Next app with **root directory `web`**.  
- **Scope choices (MVP):** No database, no blob storage, no LLM calls on evidence in the product path—**rules only**—to keep privacy risk low and the rubric easy to explain in a short Loom. **HMAC** instead of Ed25519 for speed of prototype; the UI notes production would use stronger signing and external anchoring.  
- **Evidence:** A **fixed sample package** under `sample-evidence/` avoids building uploads while still demonstrating a full pipeline on real bytes.  
- **Git history:** Work was committed in **small, readable steps** (materials → Next scaffold → env example → folder layout → verify → manifest → scoring + certificate → marketing polish) so the history tells a story, not one opaque squash.  
- **Editor / AI:** Implementation and refactors were done with **Cursor** (and similar editor assistance) for scaffolding, wiring routes, crypto helpers, copy, and config; **you** remain responsible for verifying behavior (`npm run build`, manual click-through of `/`, `/verify`, `/certificate/sample`) and for **deployment**, **Loom**, and any **org-specific** compliance review.

---

## 4. Run locally

```bash
cd web
cp .env.example .env.local
# Set HMAC_SECRET=... to a long random string so HMAC lines populate on /verify and /certificate/sample.

npm install
npm run dev
```

Open `http://localhost:3000`, then use **Run sample verification** and **View sample certificate**.

---

## 5. Deploy (e.g. Vercel)

1. Create a Vercel project from this GitHub repo.  
2. Set **Root Directory** to **`web`**.  
3. Add environment variable **`HMAC_SECRET`** (same idea as local).  
4. Deploy `main` (or your branch).  
5. Smoke-test: `/`, `/verify`, `/certificate/sample` on the production URL.

---

## 6. Submission checklist (from the brief)

- [ ] **Public URL** (Vercel / Netlify / etc.)  
- [ ] **Source** (GitHub or equivalent)  
- [ ] **2–3 minute Loom** — suggest walkthrough: marketing → `/verify` (expand manifest if needed) → `/certificate/sample` → copy attribution  
- [ ] **One paragraph** — tools + workflow; can lift from **§3** above  

---

## 7. Known limitations (honest scope)

- Trust model is **“trust this deployment’s secret”** for HMAC; there is no independent third-party anchor yet.  
- Only the **`sample`** certificate route is implemented.  
- No authenticated ingest, retention policy, or human review workflow—those are natural **production** extensions.

---

## 8. Related docs

- [Candidate brief (PDF)](Anonymous_Source_Verification_System_Brief.pdf) — original challenge wording.  
- [Repository README](../README.md) — quick layout and commands.
