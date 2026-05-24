import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "../_components/SiteFooter";

export const metadata: Metadata = {
  title: "takpark — Parking spot matching",
  description:
    "takpark matches drivers leaving a parking spot with drivers searching for one in seconds.",
  alternates: {
    canonical: "/en",
    languages: {
      tr: "/",
      en: "/en",
    },
  },
};

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/85 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/85">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link
            href="/en"
            className="flex items-center gap-2 text-base font-semibold tracking-tight"
          >
            <Image
              src="/icon-192.png"
              alt=""
              width={28}
              height={28}
              className="rounded-lg"
              priority
            />
            takpark
          </Link>
          <nav className="flex items-center gap-1 text-xs">
            <Link
              href="/"
              className="rounded-full px-3 py-1 font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
            >
              TR
            </Link>
            <span className="rounded-full bg-zinc-900 px-3 py-1 font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">
              EN
            </span>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <Image
            src="/icon-512.png"
            alt="takpark logo"
            width={80}
            height={80}
            className="rounded-2xl shadow-sm"
            priority
          />
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            Mobile app · iOS &amp; Android
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Connects the driver leaving
            <br />
            to the driver searching.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            takpark matches drivers leaving a parking spot with drivers
            searching for one in seconds, based on location. Matched users
            coordinate via an in-app voice call.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#"
              className="inline-flex h-12 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
              aria-disabled="true"
            >
              App Store
            </a>
            <a
              href="#"
              className="inline-flex h-12 items-center justify-center rounded-full border border-zinc-300 px-6 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
              aria-disabled="true"
            >
              Google Play
            </a>
          </div>
          <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-500">
            Coming soon.
          </p>
        </section>

        <section className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950/50">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              How it works
            </h2>
            <ol className="mt-10 grid gap-8 sm:grid-cols-3">
              <li>
                <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  Step 1
                </div>
                <h3 className="mt-2 text-lg font-semibold">Match</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Start searching for a spot — you&apos;re matched with the
                  nearest driver about to leave.
                </p>
              </li>
              <li>
                <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  Step 2
                </div>
                <h3 className="mt-2 text-lg font-semibold">Talk</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Use the end-to-end peer-to-peer voice call inside the app to
                  guide each other.
                </p>
              </li>
              <li>
                <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  Step 3
                </div>
                <h3 className="mt-2 text-lg font-semibold">Park</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  The other driver leaves, you park. A successful handoff
                  earns the leaver 1 credit.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Why takpark?
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <Feature
              title="Location-based matching"
              body="Precise location is shared only while a match is active; updates stop the moment the match ends."
            />
            <Feature
              title="Privacy first"
              body="Voice calls run peer-to-peer. Audio never reaches takpark servers and is never recorded."
            />
            <Feature
              title="Fair credit system"
              body="New users start with 10 credits. Searching costs 1 credit; a successful leave earns 1 credit."
            />
          </div>
        </section>

        <section className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950/50">
          <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-6 py-16 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Have questions?
              </h2>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Reach out for feedback, support, or data requests.
              </p>
            </div>
            <a
              href="mailto:takpark2020@gmail.com"
              className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              takpark2020@gmail.com
            </a>
          </div>
        </section>
      </main>

      <SiteFooter lang="en" />
    </div>
  );
}

function Feature({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {body}
      </p>
    </div>
  );
}
