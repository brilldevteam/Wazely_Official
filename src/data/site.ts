/** Production origin. Canonicals, hreflang, og:url and the sitemap use it. */
export const productionSiteUrl = "https://wazely.io";

export const siteConfig = {
  companyName: "Wazely",
  crmUrl: "https://crm.wazely.io",
  erpUrl: "https://erp.wazely.io",
  colorUrl: "https://color.wazely.io/",
  demoUrl: "https://crm.wazely.io",
  knowledgeBaseUrl: "https://help.wazely.io/enterprise/index.html",
  erpKnowledgeBaseUrl: "https://help.wazely.io/erp/",
  /** 512x512 square logo used in Organization JSON-LD. */
  logo: { path: "/wazely-favicon.png", width: 512, height: 512 },
  targetMarkets: [
    "Qatar",
    "Saudi Arabia",
    "United Arab Emirates",
    "Kuwait",
    "Bahrain",
    "Oman",
  ],
  /** ISO 3166-1 codes, same order as targetMarkets. */
  targetMarketCodes: ["QA", "SA", "AE", "KW", "BH", "OM"],
  /**
   * Profiles that represent Wazely, used for Organization `sameAs`.
   * Add the LinkedIn company page here once it exists (handoff T3).
   */
  socialLinks: {
    facebook: "https://www.facebook.com/wazely.io",
    instagram: "https://www.instagram.com/wazely.io/",
    // linkedin: "https://www.linkedin.com/company/<real-page>",
  } as Record<string, string>,
  /**
   * Public business address for Organization JSON-LD. Leave unset until the
   * real city and country are confirmed: never publish a guessed address.
   * Example: { addressLocality: "Doha", addressCountry: "QA" }
   */
  address: undefined as
    { addressLocality: string; addressCountry: string } | undefined,
} as const;

/**
 * The one site-URL setting (handoff T6). NEXT_PUBLIC_SITE_URL overrides the
 * production origin; next.config.ts fails a production build when it points
 * at localhost or is not https.
 */
export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  try {
    return new URL(configured || productionSiteUrl);
  } catch {
    return new URL(productionSiteUrl);
  }
}
