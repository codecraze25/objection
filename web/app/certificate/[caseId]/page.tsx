import Link from "next/link";
import { notFound } from "next/navigation";

import { SAMPLE_CERTIFICATE_SLUG } from "@/lib/fixtures/sample-case";
import { getSampleCaseVerification } from "@/lib/sample-evidence/verify-sample-case";

import { AttributionCopy } from "./attribution-copy";

export const dynamic = "force-dynamic";

function bandStyles(band: "high" | "medium" | "low"): string {
  if (band === "high")
    return "border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-900/40 dark:bg-emerald-950/30 dark:text-emerald-100";
  if (band === "medium")
    return "border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-900/40 dark:bg-amber-950/30 dark:text-amber-100";
  return "border-zinc-200 bg-zinc-100 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-100";
}

export default async function CertificatePage({
  params,
}: {
  params: Promise<{ caseId: string }>;
}) {
  const { caseId } = await params;
  if (caseId !== SAMPLE_CERTIFICATE_SLUG) notFound();

  const { summary, signedManifest, assessment } =
    await getSampleCaseVerification();

  const certificateId =
    signedManifest?.certificateFingerprint ?? summary.caseId;

  const attributionText = [
    `"…," said a source verified via Objection's independent certification process.`,
    "",
    `Certificate ID: ${certificateId}`,
    signedManifest
      ? `Issued (UTC): ${signedManifest.generatedAt}`
      : "Issued: manifest unavailable (evidence path missing on this server).",
  ].join("\n");

  return (
    <div className="mx-auto min-h-full max-w-2xl px-6 py-12">
      <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <header className="mb-8 border-b border-zinc-200 pb-6 dark:border-zinc-800">
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
            Objection · privacy-preserving certificate
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            Verification certificate
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            This page summarizes what was bound and scored. It does{" "}
            <strong className="font-medium">not</strong> assert that every
            allegation is true—only that this package was processed as
            described.
          </p>
        </header>

        <dl className="grid gap-4 text-sm">
          <div>
            <dt className="text-zinc-500 dark:text-zinc-400">Certificate ID</dt>
            <dd className="mt-0.5 font-mono text-base font-medium text-zinc-900 dark:text-zinc-100">
              {certificateId}
            </dd>
          </div>
          <div>
            <dt className="text-zinc-500 dark:text-zinc-400">Case</dt>
            <dd className="mt-0.5 text-zinc-900 dark:text-zinc-100">
              {summary.title}
            </dd>
          </div>
          {signedManifest ? (
            <>
              <div>
                <dt className="text-zinc-500 dark:text-zinc-400">
                  Issued (UTC)
                </dt>
                <dd className="mt-0.5 font-mono text-xs text-zinc-900 dark:text-zinc-100">
                  {signedManifest.generatedAt}
                </dd>
              </div>
              <div>
                <dt className="text-zinc-500 dark:text-zinc-400">
                  Manifest SHA-256
                </dt>
                <dd className="mt-0.5 break-all font-mono text-xs text-zinc-800 dark:text-zinc-200">
                  {signedManifest.manifestSha256Hex}
                </dd>
              </div>
              <div>
                <dt className="text-zinc-500 dark:text-zinc-400">
                  Timestamp anchor
                </dt>
                <dd className="mt-0.5 text-xs text-zinc-700 dark:text-zinc-300">
                  {signedManifest.simulatedTimestampAnchor}
                </dd>
              </div>
            </>
          ) : (
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-100">
              Cryptographic manifest was not generated because the sample
              evidence directory was not available on this host.
            </div>
          )}
        </dl>

        <section className="mt-8">
          <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Rules score
          </h2>
          <div
            className={`mt-3 rounded-xl border px-4 py-3 ${bandStyles(assessment.band)}`}
          >
            <p className="text-2xl font-semibold tabular-nums">
              {assessment.score}
              <span className="ml-2 text-base font-normal opacity-80">
                / 100
              </span>
            </p>
            <p className="mt-1 text-sm font-medium">{assessment.bandLabel}</p>
          </div>
          <ul className="mt-4 divide-y divide-zinc-200 rounded-lg border border-zinc-200 text-sm dark:divide-zinc-800 dark:border-zinc-800">
            {assessment.breakdown.map((row) => (
              <li
                key={row.category}
                className="flex justify-between gap-4 px-3 py-2"
              >
                <span className="text-zinc-700 dark:text-zinc-300">
                  {row.label}
                </span>
                <span
                  className={
                    row.points < 0
                      ? "font-medium text-red-600 dark:text-red-400"
                      : "font-medium text-emerald-700 dark:text-emerald-400"
                  }
                >
                  {row.points > 0 ? `+${row.points}` : row.points}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Structured assessment (rules only)
          </h2>
          <div className="mt-3 space-y-4 text-sm text-zinc-700 dark:text-zinc-300">
            <div>
              <p className="font-medium text-zinc-900 dark:text-zinc-100">
                Consistency
              </p>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                {assessment.dimensions.consistency.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-medium text-zinc-900 dark:text-zinc-100">
                Corroboration
              </p>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                {assessment.dimensions.corroboration.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-medium text-zinc-900 dark:text-zinc-100">
                Plausibility
              </p>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                {assessment.dimensions.plausibility.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="mt-10 border-t border-zinc-200 pt-8 dark:border-zinc-800">
          <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Publication-ready attribution
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Replace the ellipsis with the relevant quote from your story. Keep
            the certification line as edited for your outlet.
          </p>
          <blockquote className="mt-4 rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-sm leading-relaxed text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900/50 dark:text-zinc-200">
            &ldquo;&hellip;,&rdquo; said a source verified via Objection&rsquo;s
            independent certification process.
          </blockquote>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <AttributionCopy text={attributionText} />
          </div>
          <pre className="mt-4 max-h-40 overflow-auto whitespace-pre-wrap rounded-md border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
            {attributionText}
          </pre>
        </section>

        <footer className="mt-10 flex flex-wrap gap-4 text-sm">
          <Link
            href="/verify"
            className="font-medium text-zinc-700 underline underline-offset-4 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
          >
            Technical verification view
          </Link>
          <Link
            href="/"
            className="font-medium text-zinc-700 underline underline-offset-4 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
          >
            Home
          </Link>
        </footer>
      </div>
    </div>
  );
}
