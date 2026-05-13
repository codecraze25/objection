import Link from "next/link";

const nav = [
  { href: "/verify", label: "Verification" },
  { href: "/certificate/sample", label: "Certificate" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/90">
      <nav
        className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-6 px-6"
        aria-label="Primary"
      >
        <Link
          href="/"
          className="text-[15px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          Objection
        </Link>
        <ul className="flex items-center gap-1 sm:gap-2">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
