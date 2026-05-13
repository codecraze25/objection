import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-zinc-950 px-6 pb-20 pt-16 text-zinc-50 sm:pb-24 sm:pt-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          aria-hidden
        >
          <div className="absolute -left-1/4 top-0 h-[420px] w-[420px] rounded-full bg-indigo-600/30 blur-3xl" />
          <div className="absolute -right-1/4 bottom-0 h-[380px] w-[380px] rounded-full bg-teal-500/20 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
            Newsroom accountability
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            Verify anonymous evidence{" "}
            <span className="text-zinc-300">without burning the source.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
            Objection binds a specific evidence package to a cryptographic
            manifest, applies transparent rules, and issues a{" "}
            <strong className="font-medium text-zinc-200">
              public certificate
            </strong>{" "}
            with ready-to-use attribution language—so editors can show their
            diligence while protecting anonymity.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/verify"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-white px-6 text-sm font-semibold text-zinc-950 shadow-lg shadow-zinc-950/20 transition hover:bg-zinc-100"
            >
              Run sample verification
            </Link>
            <Link
              href="/certificate/sample"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-zinc-600 bg-zinc-950/50 px-6 text-sm font-semibold text-white backdrop-blur transition hover:border-zinc-500 hover:bg-zinc-900/80"
            >
              View sample certificate
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <section className="grid gap-4 sm:grid-cols-3">
          {[
            {
              title: "Provenance-first",
              body: "SHA-256 per item, canonical manifest, and server-side HMAC bind the package at processing time—not a retroactive hash in isolation.",
            },
            {
              title: "Transparent scoring",
              body: "A fixed rubric awards points by evidence type and applies clear penalties for gaps. No black-box models on source material in this prototype.",
            },
            {
              title: "Privacy-preserving output",
              body: "The public certificate summarizes integrity and score—not raw emails, audio, or documents suitable for identification at scale.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
            >
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                {card.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {card.body}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-20 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              The problem
            </h2>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Anyone can hash a file after the fact.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Newsrooms need a defensible story about{" "}
              <em className="not-italic font-medium text-zinc-800 dark:text-zinc-200">
                what
              </em>{" "}
              was reviewed,{" "}
              <em className="not-italic font-medium text-zinc-800 dark:text-zinc-200">
                when
              </em>{" "}
              it was committed to a manifest, and{" "}
              <em className="not-italic font-medium text-zinc-800 dark:text-zinc-200">
                how
              </em>{" "}
              structured checks were applied—without publishing sensitive
              material or overclaiming what was &quot;proven true.&quot;
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Our approach
            </h2>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Bind the package. Sign it. Score it. Certify it.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Objection does{" "}
              <strong className="font-medium text-zinc-800 dark:text-zinc-200">
                not
              </strong>{" "}
              assert that every allegation is true. It demonstrates that a
              defined evidence set was captured, hashed, timestamped, signed,
              analyzed under published rules, and turned into a certificate
              suitable for attribution—keeping the anonymous source out of the
              public payload.
            </p>
          </div>
        </section>

        <section className="mt-20">
          <h2 className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            How it works
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Four steps from evidence folder to editor-ready language
          </p>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Ingest",
                body: "The system reads the evidence package from a controlled path and records each item’s size and cryptographic hash.",
              },
              {
                step: "02",
                title: "Commit",
                body: "A canonical manifest is built and hashed; an HMAC using a server secret signs the manifest body (prototype: symmetric key).",
              },
              {
                step: "03",
                title: "Assess",
                body: "Deterministic rules score coverage and surface consistency, corroboration, and plausibility as structured narrative bullets.",
              },
              {
                step: "04",
                title: "Publish",
                body: "A public certificate summarizes scores and integrity fields, with copy-ready attribution for downstream reporting.",
              },
            ].map((item) => (
              <li
                key={item.step}
                className="relative rounded-2xl border border-zinc-200 bg-zinc-50/80 p-6 dark:border-zinc-800 dark:bg-zinc-900/30"
              >
                <span className="font-mono text-xs font-medium text-zinc-400">
                  {item.step}
                </span>
                <h3 className="mt-2 text-base font-semibold text-zinc-900 dark:text-zinc-50">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-20">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                Example certificate
              </h2>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                What editors (and readers) see
              </p>
              <p className="mt-2 max-w-xl text-sm text-zinc-600 dark:text-zinc-400">
                Illustrative layout below. Open the live sample to see current
                timestamps, manifest hash, and scores from the bundled scenario.
              </p>
            </div>
            <Link
              href="/certificate/sample"
              className="mt-2 shrink-0 text-sm font-semibold text-indigo-600 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              Open live certificate →
            </Link>
          </div>

          <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-8 shadow-lg shadow-zinc-200/40 ring-1 ring-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:shadow-none dark:ring-zinc-800">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-100 pb-6 dark:border-zinc-800">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
                  Objection · verification certificate
                </p>
                <p className="mt-2 font-mono text-sm text-zinc-500">
                  Certificate ID{" "}
                  <span className="text-zinc-900 dark:text-zinc-200">
                    fp_a1b2c3d4e5f6…9a8b7c6d5e4f
                  </span>
                </p>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-right dark:border-emerald-900/50 dark:bg-emerald-950/40">
                <p className="text-2xl font-semibold tabular-nums text-emerald-900 dark:text-emerald-100">
                  100
                  <span className="text-sm font-normal text-emerald-700/90 dark:text-emerald-300/90">
                    {" "}
                    / 100
                  </span>
                </p>
                <p className="text-xs font-medium text-emerald-800 dark:text-emerald-200">
                  High confidence
                </p>
              </div>
            </div>
            <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-zinc-500">Issued (UTC)</dt>
                <dd className="mt-0.5 font-mono text-xs text-zinc-800 dark:text-zinc-200">
                  2026-05-13T12:00:00.000Z
                </dd>
              </div>
              <div>
                <dt className="text-zinc-500">Timestamp anchor</dt>
                <dd className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                  Simulated in prototype; production would use external anchoring.
                </dd>
              </div>
            </dl>
            <blockquote className="mt-8 border-l-2 border-zinc-300 pl-4 text-sm italic leading-relaxed text-zinc-700 dark:border-zinc-600 dark:text-zinc-300">
              &ldquo;&hellip;,&rdquo; said a source verified via Objection&rsquo;s
              independent certification process.
            </blockquote>
          </div>
        </section>

        <section className="mt-20 rounded-2xl bg-zinc-900 px-8 py-12 text-center dark:bg-zinc-950">
          <h2 className="text-lg font-semibold text-white">
            Try the bundled academic-misconduct sample
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-zinc-400">
            The repository ships a fixed evidence package under{" "}
            <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
              sample-evidence/
            </code>
            . Run verification to reproduce hashes and signature, then open the
            certificate for editor-facing output.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/verify"
              className="inline-flex h-11 min-w-[200px] items-center justify-center rounded-lg bg-white px-5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-100"
            >
              Run sample verification
            </Link>
            <Link
              href="/certificate/sample"
              className="inline-flex h-11 min-w-[200px] items-center justify-center rounded-lg border border-zinc-600 px-5 text-sm font-semibold text-white transition hover:bg-zinc-800"
            >
              View sample certificate
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
