import Link from "next/link";

const CONTACT_EMAIL = "takpark2020@gmail.com";

type Props = {
  lang: "tr" | "en";
};

const COPY = {
  tr: {
    legalHeading: "Yasal",
    privacy: "Gizlilik Politikası",
    terms: "Kullanım Koşulları",
    contactHeading: "İletişim",
    languagesHeading: "Diller",
    rights: "Tüm hakları saklıdır.",
  },
  en: {
    legalHeading: "Legal",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    contactHeading: "Contact",
    languagesHeading: "Languages",
    rights: "All rights reserved.",
  },
} as const;

export function SiteFooter({ lang }: Props) {
  const t = COPY[lang];

  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-6 py-12 sm:grid-cols-4">
        <div>
          <p className="text-sm font-semibold tracking-tight">takpark</p>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} takpark. {t.rights}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            {t.legalHeading}
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link
                href={`/${lang}/privacy-policy`}
                className="text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
              >
                {t.privacy}
              </Link>
            </li>
            <li>
              <Link
                href={`/${lang}/terms-of-service`}
                className="text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
              >
                {t.terms}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            {t.contactHeading}
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
              >
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            {t.languagesHeading}
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link
                href="/"
                className="text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
              >
                Türkçe
              </Link>
            </li>
            <li>
              <Link
                href="/en"
                className="text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
              >
                English
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
