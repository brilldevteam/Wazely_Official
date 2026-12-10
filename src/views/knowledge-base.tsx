import type { Metadata } from "next";
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Bot,
  Building2,
  FileText,
  MessageSquareText,
  ReceiptText,
  UsersRound,
} from "lucide-react";
import Link from "next/link";

import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { format, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import {
  breadcrumbJsonLd,
  createPageMetadata,
  graph,
  webPageJsonLd,
} from "@/lib/seo";
import { flipInRtl } from "@/lib/utils";

/** Links, icons and accents for each knowledge base; copy is in the dictionary. */
const knowledgeBases = [
  {
    key: "crm",
    product: "Wazely CRM",
    href: siteConfig.knowledgeBaseUrl,
    icon: MessageSquareText,
    accent: "crm",
    topicIcons: [Building2, UsersRound, FileText, Bot],
  },
  {
    key: "erp",
    product: "Wazely ERP",
    href: siteConfig.erpKnowledgeBaseUrl,
    icon: BarChart3,
    accent: "erp",
    topicIcons: [ReceiptText, FileText, Building2, BarChart3],
  },
] as const;

export function knowledgeBaseMetadata(locale: Locale): Metadata {
  const { knowledgeBase } = getDictionary(locale).product;
  return createPageMetadata({
    locale,
    path: "/knowledge-base",
    title: knowledgeBase.meta.title,
    description: knowledgeBase.meta.description,
  });
}

export function KnowledgeBasePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { labels, knowledgeBase: page } = dict.product;

  const jsonLd = graph(
    webPageJsonLd({
      locale,
      path: "/knowledge-base",
      name: page.eyebrow,
      description: page.meta.description,
      type: "CollectionPage",
      extra: {
        mainEntity: {
          "@type": "ItemList",
          itemListElement: knowledgeBases.map((base, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: page.bases[base.key].name,
            url: base.href,
          })),
        },
      },
    }),
    breadcrumbJsonLd(locale, [
      { name: dict.common.pageNames.knowledgeBase, path: "/knowledge-base" },
    ]),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="hero-surface overflow-hidden pt-16 pb-18 sm:pt-22 sm:pb-24 lg:pt-26 lg:pb-28">
        <div className="page-shell text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:text-violet-300">
            <BookOpen aria-hidden="true" size={27} />
          </div>
          <p className="eyebrow mt-7 justify-center">{page.eyebrow}</p>
          <h1 className="text-navy mx-auto mt-5 max-w-5xl text-[clamp(2.7rem,6vw,5.5rem)] leading-[.98] font-semibold tracking-[-.055em] text-balance">
            {page.heading}
          </h1>
          <p className="section-copy mx-auto mt-7 max-w-3xl text-balance">
            {page.copy}
          </p>
          {locale === "ar" ? (
            <p className="mx-auto mt-4 max-w-3xl text-sm text-slate-500">
              {page.guidesLanguageNote}
            </p>
          ) : null}
        </div>
      </section>

      <section className="section-space bg-soft">
        <div className="page-shell grid gap-6 lg:grid-cols-2">
          {knowledgeBases.map(
            ({ key, product, href, icon: ProductIcon, accent, topicIcons }) => {
              const base = page.bases[key];

              return (
                <article
                  key={key}
                  className={`knowledge-card knowledge-card-${accent} flex flex-col rounded-[28px] border border-slate-200 bg-white p-7 shadow-[0_28px_75px_-52px_rgba(15,29,53,.55)] sm:p-10 lg:p-12`}
                >
                  <div className="flex items-start justify-between gap-5">
                    <div className="flex size-13 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700 dark:text-cyan-300">
                      <ProductIcon aria-hidden="true" size={25} />
                    </div>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                      {labels.availableNow}
                    </span>
                  </div>
                  <p className="text-teal mt-10 text-xs font-semibold tracking-[.15em] uppercase">
                    {product}
                  </p>
                  <h2 className="text-navy mt-3 text-3xl font-semibold tracking-[-.035em] sm:text-4xl">
                    {base.name}
                  </h2>
                  <p className="mt-5 text-base leading-7 text-slate-600">
                    {base.description}
                  </p>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {base.topics.map((label, index) => {
                      const TopicIcon = topicIcons[index];

                      return (
                        <li
                          key={label}
                          className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-medium text-slate-700"
                        >
                          <TopicIcon
                            aria-hidden="true"
                            className="text-teal shrink-0"
                            size={17}
                          />
                          {label}
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-10 flex flex-1 items-end">
                    <Button asChild variant="gradient" size="lg">
                      <Link
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {format(page.openGuides, { product })}
                        <ArrowUpRight
                          aria-hidden="true"
                          size={18}
                          className={flipInRtl}
                        />
                      </Link>
                    </Button>
                  </div>
                </article>
              );
            },
          )}
        </div>
      </section>
    </>
  );
}
