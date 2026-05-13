import Link from "next/link";

import { SAMPLE_CERTIFICATE_SLUG } from "@/lib/fixtures/sample-case";
import { getSampleCaseVerification } from "@/lib/sample-evidence/verify-sample-case";

export const dynamic = "force-dynamic";

function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

function shortenHex(hex: string, head = 14, tail = 10): string {
  if (hex.length <= head + tail + 1) return hex;
  return `${hex.slice(0, head)}…${hex.slice(-tail)}`;
}

function bandPanelClass(band: "high" | "medium" | "low"): string {
  if (band === "high")
    return "border-emerald-200 bg-emerald-50 dark:border-emerald-900/40 dark:bg-emerald-950/30";
  if (band === "medium")
    return "border-amber-200 bg-amber-50 dark:border-amber-900/40 dark:bg-amber-950/30";
  return "border-zinc-200 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800/50";
}

export default async function VerifyPage() {
  const { summary, signedManifest, assessment } =
    await getSampleCaseVerification();

  return (
    <div className="mx-auto flex min-h-full max-w-2xl flex-col gap-8 px-6 py-12">
      <header className="flex flex-col gap-2">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Sample verification (hashes, manifest, rules)
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {summary.title}
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Case ID:{" "}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-zinc-800">
            {summary.caseId}
          </code>
        </p>
        {summary.evidenceRoot ? (
          <p className="text-xs text-zinc-500 dark:text-zinc-500">
            Loaded from{" "}
            <code className="break-all">{summary.evidenceRoot}</code>
          </p>
        ) : (
          <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-100">
            The sample evidence directory was not found. Run the app from the
            repo with <code className="mx-0.5">web/</code> as the app root so{" "}
            <code className="mx-0.5">../sample-evidence</code> exists, or deploy
            with the parent folder included in the build output.
          </p>
        )}
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Evidence items
        </h2>
        <ul className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {summary.items.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="min-w-0 flex-1">
                <p className="font-medium text-zinc-900 dark:text-zinc-100">
                  {item.label}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-500">
                  <code>{item.filename}</code> · {item.category}
                </p>
                {item.sha256Hex ? (
                  <p className="mt-1 break-all font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    SHA-256: {shortenHex(item.sha256Hex, 18, 16)}
                  </p>
                ) : null}
                {item.error ? (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {item.error}
                  </p>
                ) : null}
              </div>
              <div className="shrink-0 text-right text-sm">
                {item.present ? (
                  <span className="text-emerald-600 dark:text-emerald-400">
                    OK
                    {item.sizeBytes != null
                      ? ` · ${formatBytes(item.sizeBytes)}`
                      : ""}
                  </span>
                ) : (
                  <span className="text-zinc-400">Missing</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950/40">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <h2 className="text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Rules-based score
          </h2>
          <Link
            href={`/certificate/${SAMPLE_CERTIFICATE_SLUG}`}
            className="text-sm font-medium text-zinc-700 underline underline-offset-4 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
          >
            Open public certificate
          </Link>
        </div>
        <div
          className={`rounded-lg border px-4 py-3 ${bandPanelClass(assessment.band)}`}
        >
          <p className="text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">
            {assessment.score}
            <span className="ml-2 text-base font-normal text-zinc-600 dark:text-zinc-400">
              / 100 · {assessment.bandLabel}
            </span>
          </p>
          <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
            +25 intake · +25 email · +20 comparison memo · +15 audio · +15
            personal notes · −10 per missing category (capped 0–100).
          </p>
        </div>
        <ul className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 text-sm dark:divide-zinc-800 dark:border-zinc-800">
          {assessment.breakdown.map((row) => (
            <li
              key={row.category}
              className="flex justify-between gap-4 px-3 py-2 text-zinc-800 dark:text-zinc-200"
            >
              <span>{row.label}</span>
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
        <div className="grid gap-3 text-xs text-zinc-600 dark:text-zinc-400 sm:grid-cols-3">
          <div>
            <p className="font-medium text-zinc-800 dark:text-zinc-200">
              Consistency
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-4">
              {assessment.dimensions.consistency.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-medium text-zinc-800 dark:text-zinc-200">
              Corroboration
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-4">
              {assessment.dimensions.corroboration.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-medium text-zinc-800 dark:text-zinc-200">
              Plausibility
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-4">
              {assessment.dimensions.plausibility.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {signedManifest ? (
        <section className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-zinc-50/80 p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
          <h2 className="text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Canonical manifest & signature
          </h2>
          <dl className="grid gap-3 text-sm">
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">
                Generated at (UTC)
              </dt>
              <dd className="font-mono text-xs text-zinc-900 dark:text-zinc-100">
                {signedManifest.generatedAt}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">
                Manifest SHA-256
              </dt>
              <dd className="break-all font-mono text-xs text-zinc-900 dark:text-zinc-100">
                {signedManifest.manifestSha256Hex}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">
                HMAC-SHA256 (manifest body)
              </dt>
              <dd className="break-all font-mono text-xs text-zinc-900 dark:text-zinc-100">
                {signedManifest.hmacSha256Hex ?? "—"}
              </dd>
              {signedManifest.hmacError ? (
                <p className="mt-1 text-xs text-amber-800 dark:text-amber-200">
                  {signedManifest.hmacError}
                </p>
              ) : null}
            </div>
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">
                Certificate fingerprint (prototype)
              </dt>
              <dd className="font-mono text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {signedManifest.certificateFingerprint}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">
                Timestamp anchor
              </dt>
              <dd className="text-xs text-zinc-700 dark:text-zinc-300">
                {signedManifest.simulatedTimestampAnchor}
              </dd>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-500">
                Production would anchor the manifest hash with a third-party
                timestamp service or transparency log (for example OpenTimestamps).
              </p>
            </div>
          </dl>
          <details className="text-sm">
            <summary className="cursor-pointer font-medium text-zinc-700 dark:text-zinc-300">
              Show canonical manifest string
            </summary>
            <pre className="mt-2 max-h-64 overflow-auto whitespace-pre-wrap break-all rounded-md border border-zinc-200 bg-white p-3 text-xs text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200">
              {signedManifest.manifestBody}
            </pre>
          </details>
        </section>
      ) : null}

      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Use the public certificate link for editors: it omits raw evidence and
        includes copy-ready attribution language.
      </p>

      <Link
        href="/"
        className="text-sm font-medium text-zinc-700 underline underline-offset-4 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
      >
        Back to home
      </Link>
    </div>
  );
}
