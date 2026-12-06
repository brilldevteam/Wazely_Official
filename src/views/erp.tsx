import type { Metadata } from "next";

import { CapabilitySection } from "@/components/marketing/capability-section";
import {
  FinalCta,
  KnowledgeBaseCta,
} from "@/components/marketing/cta-sections";
import { ErpHero } from "@/components/marketing/erp-hero";
import { FeatureShowcase } from "@/components/marketing/feature-showcase";
import { PricingSection } from "@/components/marketing/pricing-section";
import { ProductOverviewPanel } from "@/components/marketing/product-overview-panel";
import { JsonLd } from "@/components/seo/json-ld";
import { getPlans } from "@/data/pricing";
import { erpCapabilityIcons, withIcons } from "@/data/product-capabilities";
import { siteConfig } from "@/data/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  createPageMetadata,
  graph,
  softwareApplicationJsonLd,
  webPageJsonLd,
} from "@/lib/seo";

/** Screenshot and layout for each feature row, in dictionary order. */
const erpFeatureScreens = [
  {
    image: "/screenshots/erp/quotations-and-invoices.png",
    imagePosition: "left",
  },
  {
    image: "/screenshots/erp/accounting-chart-of-accounts.png",
    imagePosition: "right",
  },
  { image: "/screenshots/erp/reports.png", imagePosition: "left" },
  { image: "/screenshots/erp/purchase-invoices.png", imagePosition: "right" },
  { image: "/screenshots/erp/vendor-payments.png", imagePosition: "left" },
  { image: "/screenshots/erp/product-items.png", imagePosition: "right" },
  { image: "/screenshots/erp/payment-received.png", imagePosition: "left" },
] as const;

export function erpMetadata(locale: Locale): Metadata {
  const { erp } = getDictionary(locale).product;
  return createPageMetadata({
    locale,
    path: "/erp",
    title: erp.meta.title,
    description: erp.meta.description,
  });
}

export function ErpPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { labels, erp, pricing } = dict.product;
  const plans = getPlans("erp", dict);

  const jsonLd = graph(
    softwareApplicationJsonLd({
      locale,
      name: "Wazely ERP",
      description: erp.schemaDescription,
      subCategory: erp.schemaSubCategory,
      path: "/erp",
      appUrl: siteConfig.erpUrl,
      image: "/screenshots/erp/dashboard.png",
      features: erp.featureList,
      plans,
    }),
    webPageJsonLd({
      locale,
      path: "/erp",
      name: erp.meta.title,
      description: erp.meta.description,
      extra: { mainEntity: { "@id": `${absoluteUrl("/erp")}#software` } },
    }),
    breadcrumbJsonLd(locale, [{ name: "Wazely ERP", path: "/erp" }]),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <ErpHero locale={locale} />
      <ProductOverviewPanel
        id="wazely-erp"
        name="Wazely ERP"
        description={erp.overview.description}
        workspaceLabel={erp.overview.workspaceLabel}
        items={erp.overview.items}
        productUrl={siteConfig.erpUrl}
        labels={labels}
      />
      {erp.features.map((feature, index) => (
        <FeatureShowcase
          key={feature.eyebrow}
          {...feature}
          {...erpFeatureScreens[index]}
          imageWidth={1920}
          imageHeight={950}
        />
      ))}
      <CapabilitySection
        id="erp-capabilities"
        eyebrow={erp.capabilities.eyebrow}
        title={erp.capabilities.title}
        description={erp.capabilities.description}
        items={withIcons(erp.capabilities.items, erpCapabilityIcons)}
        demoHref={siteConfig.erpUrl}
        demoLabel={labels.tryDemo}
      />
      <PricingSection
        id="erp-pricing"
        eyebrow={erp.pricing.eyebrow}
        title={erp.pricing.title}
        description={erp.pricing.description}
        plans={plans}
        labels={pricing}
        demoLabel={labels.tryDemo}
        demoHref={siteConfig.erpUrl}
      />
      <KnowledgeBaseCta
        title={erp.knowledgeBase.title}
        description={erp.knowledgeBase.description}
        href={siteConfig.erpKnowledgeBaseUrl}
        linkLabel={labels.visitKnowledgeBase}
      />
      <FinalCta
        eyebrow="Wazely ERP"
        title={erp.finalCta.title}
        primaryLabel={erp.finalCta.primary}
        primaryHref={siteConfig.erpUrl}
        secondaryLabel={labels.tryDemo}
        secondaryHref={siteConfig.erpUrl}
        id="erp-demo"
      />
    </>
  );
}
