import { Check, Minus, Tag } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { FinalCta } from "@/components/marketing/cta-sections";
import { FaqSection } from "@/components/marketing/faq-section";
import { PageIntro } from "@/components/marketing/page-intro";
import { PricingSection } from "@/components/marketing/pricing-section";
import { ScrollReveal } from "@/components/marketing/scroll-reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { getPlans, type PricingPlan } from "@/data/pricing";
import { siteConfig } from "@/data/site";
import { format, localizePath, type Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";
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

type Row = { label: string; values: (string | boolean)[] };

function ComparisonTable({
  product,
  plans,
  rows,
  dict,
}: {
  product: string;
  plans: PricingPlan[];
  rows: Row[];
  dict: Dictionary["product"];
}) {
  const { compare } = dict.pricingPage;

  return (
    <ScrollReveal className="mt-16">
      <h3 className="text-navy text-2xl font-semibold tracking-tight sm:text-3xl">
        {format(compare.title, { product })}
      </h3>
      <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-[0_20px_60px_-42px_rgba(15,29,53,.5)]">
        <table className="w-full min-w-[640px] border-collapse text-start text-sm">
          <caption className="sr-only">
            {format(compare.caption, { product })}
          </caption>
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th
                scope="col"
                className="text-navy p-4 text-start font-semibold sm:px-6"
              >
                {compare.feature}
              </th>
              {plans.map((plan) => (
                <th
                  key={plan.id}
                  scope="col"
                  className="text-navy p-4 text-center font-semibold"
                >
                  {plan.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-200">
              <th
                scope="row"
                className="p-4 text-start font-medium text-slate-700 sm:px-6"
              >
                {compare.monthlyPrice}
              </th>
              {plans.map((plan) => (
                <td
                  key={plan.id}
                  className="text-navy p-4 text-center text-base font-semibold whitespace-nowrap"
                >
                  {format(dict.pricing.price, { price: plan.price })}
                </td>
              ))}
            </tr>
            {rows.map((row) => (
              <tr
                key={row.label}
                className="border-b border-slate-200 last:border-0"
              >
                <th
                  scope="row"
                  className="p-4 text-start font-medium text-slate-700 sm:px-6"
                >
                  {row.label}
                </th>
                {row.values.map((value, index) => (
                  <td
                    key={`${row.label}-${plans[index]?.id ?? index}`}
                    className="p-4 text-center text-slate-700"
                  >
                    {value === true ? (
                      <span className="inline-flex size-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                        <Check aria-hidden="true" size={14} strokeWidth={2.5} />
                        <span className="sr-only">{compare.included}</span>
                      </span>
                    ) : value === false ? (
                      <span className="inline-flex size-6 items-center justify-center text-slate-400">
                        <Minus aria-hidden="true" size={14} />
                        <span className="sr-only">{compare.notIncluded}</span>
                      </span>
                    ) : (
                      value
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ScrollReveal>
  );
}

export function PricingPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const product = dict.product;
  const { labels, pricingPage: page } = product;
  const crmPlans = getPlans("crm", dict);
  const erpPlans = getPlans("erp", dict);
  const crumb = dict.common.pageNames.pricing;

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
    faqJsonLd(page.faq.items),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageIntro
        locale={locale}
        path="/pricing"
        crumb={crumb}
        eyebrow={page.eyebrow}
        heading={page.heading}
        answer={page.answer}
        icon={Tag}
      >
        <nav
          aria-label={page.eyebrow}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button asChild variant="secondary" size="lg">
            <Link href="#crm-plans">{page.jump.crm}</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="#erp-plans">{page.jump.erp}</Link>
          </Button>
        </nav>
      </PageIntro>

      <PricingSection
        id="crm-plans"
        eyebrow={page.crmSection.eyebrow}
        title={page.crmSection.title}
        description={page.crmSection.description}
        plans={crmPlans}
        labels={product.pricing}
        demoLabel={labels.tryDemo}
        demoHref={siteConfig.crmUrl}
      >
        <ComparisonTable
          product="Wazely CRM"
          plans={crmPlans}
          rows={page.crmRows}
          dict={product}
        />
      </PricingSection>

      <PricingSection
        id="erp-plans"
        className="section-space bg-white"
        eyebrow={page.erpSection.eyebrow}
        title={page.erpSection.title}
        description={page.erpSection.description}
        plans={erpPlans}
        labels={product.pricing}
        demoLabel={labels.tryDemo}
        demoHref={siteConfig.erpUrl}
      >
        <ComparisonTable
          product="Wazely ERP"
          plans={erpPlans}
          rows={page.erpRows}
          dict={product}
        />
      </PricingSection>

      <FaqSection
        className="section-space bg-soft"
        eyebrow={page.faq.eyebrow}
        title={page.faq.title}
        items={page.faq.items}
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
