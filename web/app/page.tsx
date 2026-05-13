import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto flex min-h-full max-w-2xl flex-col gap-10 px-6 py-16">
      <header className="flex flex-col gap-3">
        <p className="text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Objection · prototype
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Anonymous source verification
        </h1>
        <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          We are building a flow that binds a specific evidence package with
          hashes and a signed manifest, scores it with transparent rules, and
          issues a privacy-preserving certificate—without exposing the source.
        </p>
      </header>

      <section className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-zinc-50/80 p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
        <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
          Try the sample case
        </h2>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          The repo includes a fixed &quot;academic misconduct allegation&quot;
          evidence package under{" "}
          <code className="rounded bg-white px-1 py-0.5 text-xs dark:bg-zinc-950">
            sample-evidence/
          </code>
          . The button below opens a server page that reads those files from
          disk and lists what it found.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href="/verify"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-zinc-900 px-5 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
          >
            Run sample verification
          </Link>
          <Link
            href="/certificate/sample"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-zinc-300 bg-white px-5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            View sample certificate
          </Link>
        </div>
      </section>
    </div>
  );
}
