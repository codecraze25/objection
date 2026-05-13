import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 py-10 dark:border-zinc-800 dark:bg-zinc-900/40">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Objection
          </p>
          <p className="mt-1 max-w-md text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            Prototype for independent source verification. Not legal advice; not
            a substitute for editorial judgment or institutional review.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-zinc-500 dark:text-zinc-400">
          <Link
            href="/verify"
            className="underline decoration-zinc-300 underline-offset-4 hover:text-zinc-800 dark:hover:text-zinc-200"
          >
            Technical view
          </Link>
          <Link
            href="/certificate/sample"
            className="underline decoration-zinc-300 underline-offset-4 hover:text-zinc-800 dark:hover:text-zinc-200"
          >
            Sample certificate
          </Link>
        </div>
      </div>
    </footer>
  );
}
