import { FileText, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PageIntro } from "@/components/marketing/page-intro";
import { JsonLd } from "@/components/seo/json-ld";
import { localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import {
  breadcrumbJsonLd,
  createPageMetadata,
  graph,
  webPageJsonLd,
} from "@/lib/seo";

type LegalKind = "privacy" | "terms";

const paths = { privacy: "/privacy", terms: "/terms" } as const;

export function legalMetadata(kind: LegalKind, locale: Locale): Metadata {
  const copy = getDictionary(locale)[kind];
  return createPageMetadata({
    locale,
    path: paths[kind],
    title: copy.meta.title,
    description: copy.meta.description,
  });
}

/** Privacy Policy and Terms of Service (handoff T5). */
export function LegalPage({ kind, locale }: { kind: LegalKind; locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = dict[kind];
  const path = paths[kind];

  const jsonLd = graph(
    webPageJsonLd({
      locale,
      path,
      name: copy.meta.title,
      description: copy.meta.description,
    }),
    breadcrumbJsonLd(locale, [{ name: copy.heading, path }]),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageIntro
        locale={locale}
        path={path}
        crumb={copy.heading}
        heading={copy.heading}
        answer={copy.intro}
        icon={kind === "privacy" ? ShieldCheck : FileText}
      />
      <section className="section-space bg-white">
        <div className="page-shell max-w-3xl">
          {copy.sections.map((section, index) => (
            <section key={section.title} className={index ? "mt-12" : undefined}>
              <h2 className="text-navy text-2xl font-semibold tracking-tight">
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 leading-8 text-slate-700">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
          <p className="mt-14 rounded-2xl border border-[#cfe8d5] bg-[#f1f8f2] p-5 leading-7 text-slate-700">
            {dict.legal.contactLine}{" "}
            <Link
              href={localizePath(locale, "/contact")}
              className="font-semibold underline underline-offset-4"
            >
              {dict.legal.contactLink}
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
