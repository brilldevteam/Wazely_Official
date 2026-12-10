import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { getLastModified, type SitePath } from "@/data/pages";
import { format, type Locale } from "@/i18n/config";
import { formatDate, getDictionary } from "@/i18n/dictionaries";

type PageIntroProps = {
  locale: Locale;
  path: SitePath;
  /** Name of the current page in the breadcrumb trail. */
  crumb: string;
  eyebrow?: string;
  heading: string;
  /** 2-3 sentence direct answer. AI tools quote this opening (page rules). */
  answer: string;
  icon?: LucideIcon;
  showLastUpdated?: boolean;
  children?: ReactNode;
};

/**
 * Opening block for content pages: breadcrumbs, one H1, a direct-answer
 * paragraph and a visible "Last updated" date that matches the sitemap
 * lastmod and the JSON-LD dateModified (all from src/data/pages.ts).
 */
export function PageIntro({
  locale,
  path,
  crumb,
  eyebrow,
  heading,
  answer,
  icon: Icon,
  showLastUpdated = true,
  children,
}: PageIntroProps) {
  const dict = getDictionary(locale);
  const lastModified = getLastModified(path);

  return (
    <section className="hero-surface overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-18 lg:pb-20">
      <div className="page-shell text-center">
        <Breadcrumbs locale={locale} items={[{ name: crumb, path }]} />
        {Icon ? (
          <div className="mx-auto mt-10 flex size-14 items-center justify-center rounded-2xl bg-[#f1f8f2] text-[#1a8d4b] dark:text-[#b8dcbf]">
            <Icon aria-hidden="true" size={26} />
          </div>
        ) : null}
        {eyebrow ? (
          <p className="eyebrow mt-7 justify-center">{eyebrow}</p>
        ) : null}
        <h1 className="text-navy mx-auto mt-5 max-w-5xl text-[clamp(2.5rem,5.4vw,4.9rem)] leading-[1] font-semibold tracking-[-.05em] text-balance">
          {heading}
        </h1>
        <p className="section-copy mx-auto mt-7 max-w-3xl text-balance">
          {answer}
        </p>
        {showLastUpdated ? (
          <p className="mt-6 text-sm text-slate-500">
            <time dateTime={lastModified}>
              {format(dict.common.lastUpdated, {
                date: formatDate(locale, lastModified),
              })}
            </time>
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
