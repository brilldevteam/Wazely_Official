import { ArrowUpRight, Building2 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { FinalCta } from "@/components/marketing/cta-sections";
import { PageIntro } from "@/components/marketing/page-intro";
import { JsonLd } from "@/components/seo/json-ld";
import { getProducts } from "@/data/products";
import { localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { flipInRtl } from "@/lib/utils";
import {
  breadcrumbJsonLd,
  createPageMetadata,
  graph,
  organizationId,
  webPageJsonLd,
} from "@/lib/seo";

export function aboutMetadata(locale: Locale): Metadata {
  const { about } = getDictionary(locale);
  return createPageMetadata({
    locale,
    path: "/about",
    title: about.meta.title,
    description: about.meta.description,
  });
}

export function AboutPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { about: page } = dict;
  const products = getProducts(dict);
  const path = (value: string) => localizePath(locale, value);

  const jsonLd = graph(
    webPageJsonLd({
      locale,
      path: "/about",
      name: page.meta.title,
      description: page.meta.description,
      type: "AboutPage",
      extra: { about: { "@id": organizationId }, mainEntity: { "@id": organizationId } },
    }),
    breadcrumbJsonLd(locale, [{ name: dict.common.pageNames.about, path: "/about" }]),
  );

  const facts: { label: string; value: string; dir?: "ltr" }[] = [
    { label: page.facts.company, value: page.facts.companyValue },
    { label: page.facts.products, value: page.facts.productsValue },
    {
      label: page.facts.markets,
      value: dict.common.countries.join(locale === "ar" ? "، " : ", "),
    },
    { label: page.facts.languages, value: page.facts.languagesValue },
    { label: page.facts.billing, value: page.facts.billingValue },
    { label: page.facts.contact, value: page.facts.contactValue },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageIntro
        locale={locale}
        path="/about"
        crumb={dict.common.pageNames.about}
        eyebrow={page.eyebrow}
        heading={page.heading}
        answer={page.answer}
        icon={Building2}
      />

      <section className="section-space bg-soft">
        <div className="page-shell grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="section-title">{page.factsTitle}</h2>
          </div>
          <dl className="divide-y divide-slate-200 rounded-[24px] border border-slate-200 bg-white">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="grid gap-1 p-5 sm:grid-cols-[12rem_1fr] sm:gap-6 sm:p-6"
              >
                <dt className="text-sm font-semibold text-slate-500">
                  {fact.label}
                </dt>
                <dd className="text-navy font-medium" dir={fact.dir}>
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="page-shell">
          <h2 className="section-title">{page.productsTitle}</h2>
          <p className="section-copy mt-5 max-w-2xl">{page.productsCopy}</p>
          <ul className="mt-12 grid gap-5 lg:grid-cols-3">
            {products.map((product) => (
              <li
                key={product.slug}
                className="flex flex-col overflow-hidden rounded-[24px] border border-slate-200 bg-white"
              >
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  width={product.imageWidth}
                  height={product.imageHeight}
                  sizes="(max-width: 1024px) 92vw, 30vw"
                  className="aspect-[1.85/1] w-full border-b border-slate-200 object-cover object-top"
                />
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[#25b754] text-xs font-semibold">
                    {product.category}
                  </p>
                  <h3 className="text-navy mt-2 text-2xl font-semibold tracking-tight">
                    {product.name}
                  </h3>
                  <p className="mt-3 flex-1 leading-7 text-slate-600">
                    {product.description}
                  </p>
                  <Link
                    href={path(product.href)}
                    className="text-[#25b754] mt-6 inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                  >
                    {product.cta}
                    <ArrowUpRight aria-hidden="true" size={16} className={flipInRtl} />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-space bg-soft">
        <div className="page-shell">
          <h2 className="section-title">{page.approachTitle}</h2>
          <ul className="mt-12 grid gap-5 lg:grid-cols-3">
            {page.approach.map((item, index) => (
              <li
                key={item.title}
                className="rounded-[24px] border border-slate-200 bg-white p-7"
              >
                <span className="text-[#25b754] flex size-9 items-center justify-center rounded-full bg-[#e2f4e6] text-sm font-semibold">
                  {index + 1}
                </span>
                <h3 className="text-navy mt-6 text-xl font-semibold">
                  {item.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta
        eyebrow={page.eyebrow}
        title={page.cta.title}
        primaryLabel={page.cta.primary}
        primaryHref={path("/contact")}
        secondaryLabel={page.cta.secondary}
        secondaryHref={path("/pricing")}
      />
    </>
  );
}
