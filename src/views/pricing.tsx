import { Check } from "lucide-react";
import type { Metadata } from "next";

import { FinalCta } from "@/components/marketing/cta-sections";
import { FaqSection } from "@/components/marketing/faq-section";
import { PricingExplorer } from "@/components/marketing/pricing-explorer";
import { JsonLd } from "@/components/seo/json-ld";
import { getPlans, yearlyDiscountPercent } from "@/data/pricing";
import { siteConfig } from "@/data/site";
import { format, localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import {
  breadcrumbJsonLd,
  createPageMetadata,
  faqJsonLd,
  graph,
  softwareApplicationJsonLd,
  webPageJsonLd,
} from "@/lib/seo";

export function pricingMetadata(locale: Locale): Metadata {
  const { pricingPage } = getDictionary(locale).product;
  return createPageMetadata({
    locale,
    path: "/pricing",
    title: pricingPage.meta.title,
    description: pricingPage.meta.description,
  });
}

export function PricingPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const product = dict.product;
  const { labels, pricingPage: page } = product;
  const crmPlans = getPlans("crm", dict);
  const erpPlans = getPlans("erp", dict);
  const crumb = dict.common.pageNames.pricing;
  const percent = { percent: yearlyDiscountPercent };
  const faqItems = page.faq.items.map((item) => ({
    question: item.question,
    answer: format(item.answer, percent),
  }));

  const jsonLd = graph(
    webPageJsonLd({
      locale,
      path: "/pricing",
      name: page.meta.title,
      description: page.meta.description,
    }),
    breadcrumbJsonLd(locale, [{ name: crumb, path: "/pricing" }]),
    softwareApplicationJsonLd({
      locale,
      name: "Wazely CRM",
      description: product.crm.schemaDescription,
      subCategory: product.crm.schemaSubCategory,
      path: "/crm",
      appUrl: siteConfig.crmUrl,
      image: "/screenshots/crm-dashboard.png",
      features: product.crm.featureList,
      plans: crmPlans,
    }),
    softwareApplicationJsonLd({
      locale,
      name: "Wazely ERP",
      description: product.erp.schemaDescription,
      subCategory: product.erp.schemaSubCategory,
      path: "/erp",
      appUrl: siteConfig.erpUrl,
      image: "/screenshots/erp/dashboard.png",
      features: product.erp.featureList,
      plans: erpPlans,
    }),
    faqJsonLd(faqItems),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0b7f95_0%,#0a6bb5_55%,#4b4fc9_100%)] pt-16 pb-20 text-center text-white sm:pt-24 sm:pb-24">
        <div className="page-shell">
          <h1 className="mx-auto max-w-4xl text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] font-semibold tracking-[-.04em] text-balance">
            {page.heading}
          </h1>
          <ul className="mt-8 flex flex-col items-center justify-center gap-x-10 gap-y-3 sm:flex-row sm:flex-wrap">
            {page.ui.heroPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2.5 text-base font-medium"
              >
                <Check
                  aria-hidden="true"
                  size={22}
                  className="rounded-full bg-white p-1 text-[#0a6bb5]"
                  strokeWidth={3}
                />
                {format(point, percent)}
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-3xl text-sm leading-6 text-white/80">
            {format(page.answer, percent)}
          </p>
        </div>
      </section>

      <PricingExplorer
        panels={[
          {
            id: "crm",
            name: "Wazely CRM",
            section: page.crmSection,
            plans: crmPlans,
            rows: page.crmRows,
            demoHref: siteConfig.crmUrl,
          },
          {
            id: "erp",
            name: "Wazely ERP",
            section: page.erpSection,
            plans: erpPlans,
            rows: page.erpRows,
            demoHref: siteConfig.erpUrl,
          },
        ]}
        labels={product.pricing}
        compare={page.compare}
        ui={page.ui}
        mostPopular={product.pricing.mostPopular}
        contactHref={localizePath(locale, "/contact")}
      />

      <FaqSection
        className="section-space bg-soft"
        eyebrow={page.faq.eyebrow}
        title={page.faq.title}
        items={faqItems}
      />

      <FinalCta
        eyebrow={crumb}
        title={page.help.title}
        primaryLabel={page.help.primary}
        primaryHref={localizePath(locale, "/contact")}
        secondaryLabel={labels.tryDemo}
        secondaryHref={siteConfig.demoUrl}
        id="pricing-help"
      />
    </>
  );
}
