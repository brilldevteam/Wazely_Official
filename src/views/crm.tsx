import type { Metadata } from "next";

import { CapabilityGrid } from "@/components/marketing/capability-grid";
import {
  FinalCta,
  KnowledgeBaseCta,
} from "@/components/marketing/cta-sections";
import { FeatureShowcase } from "@/components/marketing/feature-showcase";
import { Hero } from "@/components/marketing/hero";
import { PricingSection } from "@/components/marketing/pricing-section";
import { ProductOverview } from "@/components/marketing/product-overview";
import { JsonLd } from "@/components/seo/json-ld";
import { getPlans } from "@/data/pricing";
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
const crmFeatureScreens = [
  { image: "/screenshots/crm-shared-inbox.png", imagePosition: "left" },
  { image: "/screenshots/crm-campaigns.png", imagePosition: "right" },
  { image: "/screenshots/crm-automation-builder.png", imagePosition: "left" },
  { image: "/screenshots/crm-contacts-directory.png", imagePosition: "right" },
  { image: "/screenshots/crm-agents.png", imagePosition: "left" },
  { image: "/screenshots/crm-message-templates.png", imagePosition: "right" },
] as const;

export function crmMetadata(locale: Locale): Metadata {
  const { crm } = getDictionary(locale).product;
  return createPageMetadata({
    locale,
    path: "/crm",
    title: crm.meta.title,
    description: crm.meta.description,
  });
}

export function CrmPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { labels, crm, pricing } = dict.product;
  const plans = getPlans("crm", dict);

  const jsonLd = graph(
    softwareApplicationJsonLd({
      locale,
      name: "Wazely CRM",
      description: crm.schemaDescription,
      subCategory: crm.schemaSubCategory,
      path: "/crm",
      appUrl: siteConfig.crmUrl,
      image: "/screenshots/crm-dashboard.png",
      features: crm.featureList,
      plans,
    }),
    webPageJsonLd({
      locale,
      path: "/crm",
      name: crm.meta.title,
      description: crm.meta.description,
      extra: { mainEntity: { "@id": `${absoluteUrl("/crm")}#software` } },
    }),
    breadcrumbJsonLd(locale, [{ name: "Wazely CRM", path: "/crm" }]),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <Hero locale={locale} />
      <ProductOverview locale={locale} />
      {crm.features.map((feature, index) => (
        <FeatureShowcase
          key={feature.eyebrow}
          {...feature}
          {...crmFeatureScreens[index]}
        />
      ))}
      <CapabilityGrid locale={locale} />
      <PricingSection
        eyebrow={crm.pricing.eyebrow}
        title={crm.pricing.title}
        description={crm.pricing.description}
        plans={plans}
        labels={pricing}
        demoLabel={labels.tryDemo}
      />
      <KnowledgeBaseCta
        title={crm.knowledgeBase.title}
        description={crm.knowledgeBase.description}
        href={siteConfig.knowledgeBaseUrl}
        linkLabel={labels.visitKnowledgeBase}
      />
      <FinalCta
        eyebrow="Wazely CRM"
        title={crm.finalCta.title}
        primaryLabel={crm.finalCta.primary}
        primaryHref={siteConfig.crmUrl}
        secondaryLabel={labels.tryDemo}
        secondaryHref={siteConfig.demoUrl}
        id="crm-demo"
      />
    </>
  );
}
