import Link from "next/link";

import { loadSampleCaseSummary } from "@/lib/sample-evidence/load-sample-case";

function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function VerifyPage() {
  const summary = await loadSampleCaseSummary();

  return (
    <div className="mx-auto flex min-h-full max-w-2xl flex-col gap-8 px-6 py-12">
      <header className="flex flex-col gap-2">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Sample verification (step 1)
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
              className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium text-zinc-900 dark:text-zinc-100">
                  {item.label}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-500">
                  <code>{item.filename}</code> · {item.category}
                </p>
                {item.error ? (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {item.error}
                  </p>
                ) : null}
              </div>
              <div className="text-right text-sm">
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

      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Next steps will hash each file, build a signed manifest, run the
        scoring rules, and issue a public certificate. For now this page only
        confirms the sample package is on disk and readable.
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
