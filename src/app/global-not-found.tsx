import "./site-styles";

import type { Metadata } from "next";
import Link from "next/link";

import { fontVariables } from "@/app/fonts";
import { BrandLogo } from "@/components/layout/brand-logo";
import ar from "@/i18n/dictionaries/ar";
import en from "@/i18n/dictionaries/en";

export const metadata: Metadata = {
  title: `${en.notFound.title} | Wazely`,
  robots: { index: false, follow: true },
};

const links = [
  { path: "/crm", en: "Wazely CRM", ar: "Wazely CRM" },
  { path: "/erp", en: "Wazely ERP", ar: "Wazely ERP" },
  { path: "/pricing", en: en.common.pageNames.pricing, ar: ar.common.pageNames.pricing },
  { path: "/contact", en: en.common.pageNames.contact, ar: ar.common.pageNames.contact },
];

/**
 * The site has two root layouts (English and Arabic), so unmatched URLs use
 * this one bilingual 404 page. It is noindex.
 */
export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      className={fontVariables}
      suppressHydrationWarning
    >
      <body>
        <main className="hero-surface flex min-h-screen items-center py-20">
          <div className="page-shell grid gap-12 text-center">
            <Link href="/" className="mx-auto" aria-label={en.common.homeLabel}>
              <BrandLogo />
            </Link>
            <p className="text-teal text-sm font-semibold tracking-[.2em]">
              404
            </p>
            <section>
              <h1 className="section-title">{en.notFound.heading}</h1>
              <p className="section-copy mt-4">{en.notFound.copy}</p>
              <ul className="mt-6 flex flex-wrap justify-center gap-3">
                <li>
                  <Link
                    href="/"
                    className="text-navy rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold"
                  >
                    {en.notFound.home}
                  </Link>
                </li>
                {links.map((link) => (
                  <li key={link.path}>
                    <Link
                      href={link.path}
                      className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600"
                    >
                      {link.en}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
            <section lang="ar" dir="rtl">
              <h2 className="section-title">{ar.notFound.heading}</h2>
              <p className="section-copy mt-4">{ar.notFound.copy}</p>
              <ul className="mt-6 flex flex-wrap justify-center gap-3">
                <li>
                  <Link
                    href="/ar"
                    className="text-navy rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold"
                  >
                    {ar.notFound.home}
                  </Link>
                </li>
                {links.map((link) => (
                  <li key={link.path}>
                    <Link
                      href={`/ar${link.path}`}
                      className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600"
                    >
                      {link.ar}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </main>
      </body>
    </html>
  );
}
