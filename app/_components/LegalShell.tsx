import Image from "next/image";
import Link from "next/link";

type Props = {
  children: React.ReactNode;
  currentLanguageLabel: string;
  otherLanguageHref: string;
  otherLanguageLabel: string;
};

export function LegalShell({
  children,
  currentLanguageLabel,
  otherLanguageHref,
  otherLanguageLabel,
}: Props) {
  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/85 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/85">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold tracking-tight"
          >
            <Image
              src="/icon-192.png"
              alt=""
              width={24}
              height={24}
              className="rounded-md"
              priority
            />
            takpark
          </Link>
          <div className="flex items-center gap-1 text-xs">
            <span className="rounded-full bg-zinc-900 px-3 py-1 font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">
              {currentLanguageLabel}
            </span>
            <Link
              href={otherLanguageHref}
              className="rounded-full px-3 py-1 font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
            >
              {otherLanguageLabel}
            </Link>
          </div>
        </div>
      </header>
      <article className="legal-prose mx-auto max-w-3xl px-6 py-12">
        {children}
      </article>
      <footer className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-3xl px-6 py-8 text-xs text-zinc-500 dark:text-zinc-500">
          © {new Date().getFullYear()} takpark
        </div>
      </footer>
    </div>
  );
}
