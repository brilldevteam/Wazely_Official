import { siteConfig } from "@/data/site";
import { localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/*
 * Locale-neutral link structure for the header, menus and footer. The visible
 * copy lives in src/i18n/dictionaries/{en,ar}/layout.ts; getHeaderNavigation()
 * and getFooterNavigation() join the two and localize every internal path.
 */

export const productNavigation = [
  { key: "crm", tier: "pro", href: "/crm" },
  { key: "erp", tier: "pro", href: "/erp" },
  { key: "color", tier: "free", href: "https://color.wazely.io/" },
] as const;

export const navigation = [
  { key: "solutions", sectionId: "solutions" },
  { key: "resources", sectionId: "resources" },
  { key: "about", sectionId: "about" },
] as const;

// Highlighted free-product link in the header, the same slot the benchmark
// site (iqonic.tech) uses for its free cost calculator.
export const freeToolNavigation = { href: siteConfig.colorUrl } as const;

export const knowledgeBaseNavigation = [
  { key: "crm", href: siteConfig.knowledgeBaseUrl },
  { key: "erp", href: siteConfig.erpKnowledgeBaseUrl },
] as const;

export const footerGroups = [
  {
    key: "products",
    links: [
      { key: "crm", href: "/crm" },
      { key: "erp", href: "/erp" },
      { key: "color", href: siteConfig.colorUrl },
      { key: "pricing", href: "/pricing" },
    ],
  },
  {
    key: "solutions",
    links: [
      { key: "customerConversations", href: "/#solutions" },
      { key: "businessOperations", href: "/#solutions" },
      { key: "brandAndDesign", href: "/#solutions" },
    ],
  },
  {
    key: "freeTool",
    links: [{ key: "colorToolkit", href: siteConfig.colorUrl }],
  },
  {
    key: "resources",
    links: [
      { key: "knowledgeBase", href: "/knowledge-base" },
      { key: "crmHelp", href: siteConfig.knowledgeBaseUrl },
      { key: "erpHelp", href: siteConfig.erpKnowledgeBaseUrl },
      { key: "faq", href: "/#resources" },
    ],
  },
  {
    key: "company",
    links: [
      { key: "about", href: "/about" },
      { key: "howItWorks", href: "/#how-it-works" },
      { key: "contact", href: "/#contact" },
    ],
  },
] as const;

export const legalNavigation = [
  { key: "privacy", href: "/privacy" },
  { key: "terms", href: "/terms" },
] as const;

/** A homepage section link; NavigationLink builds the href per page. */
export type NavigationItem = { label: string; sectionId: string };

export type ProductLink = {
  href: string;
  label: string;
  description: string;
  tier: "pro" | "free";
  tierLabel: string;
};

export type KnowledgeBaseLink = {
  href: string;
  label: string;
  description: string;
};

export type FooterLink = { href: string; label: string };

/** Header and mobile-menu links with copy, ready for client components. */
export function getHeaderNavigation(locale: Locale) {
  const { layout } = getDictionary(locale);

  const products: ProductLink[] = productNavigation.map((product) => ({
    href: localizePath(locale, product.href),
    label: layout.products[product.key].label,
    description: layout.products[product.key].description,
    tier: product.tier,
    tierLabel: layout.tiers[product.tier],
  }));

  const knowledgeBases: KnowledgeBaseLink[] = knowledgeBaseNavigation.map(
    (item) => ({
      href: item.href,
      label: layout.knowledgeBases[item.key].label,
      description: layout.knowledgeBases[item.key].description,
    }),
  );

  const sections: NavigationItem[] = navigation.map((item) => ({
    label: layout.sections[item.key],
    sectionId: item.sectionId,
  }));

  // Plain page links shown in the header between the two menus.
  const { common } = getDictionary(locale);
  const pages = [
    { href: localizePath(locale, "/pricing"), label: common.pageNames.pricing },
    { href: localizePath(locale, "/about"), label: common.pageNames.about },
    { href: localizePath(locale, "/contact"), label: common.pageNames.contact },
  ];

  return {
    products,
    knowledgeBases,
    sections,
    pages,
    productsHref: localizePath(locale, "/#products"),
    knowledgeBaseHref: localizePath(locale, "/knowledge-base"),
    contactHref: localizePath(locale, "/#contact"),
    freeTool: {
      href: freeToolNavigation.href,
      label: layout.freeTool.label,
      badge: layout.freeTool.badge,
    },
  };
}

export type HeaderNavigation = ReturnType<typeof getHeaderNavigation>;

/** Footer groups and legal links with copy and localized paths. */
export function getFooterNavigation(locale: Locale) {
  const { layout, common } = getDictionary(locale);
  const linkLabels: Record<string, string> = {
    ...layout.footer.links,
    pricing: common.pageNames.pricing,
  };

  const groups = footerGroups.map((group) => ({
    key: group.key,
    title: layout.footer.groups[group.key],
    links: group.links.map((link): FooterLink => ({
      href: localizePath(locale, link.href),
      label: linkLabels[link.key],
    })),
  }));

  const legal: FooterLink[] = legalNavigation.map((link) => ({
    href: localizePath(locale, link.href),
    label: common.pageNames[link.key],
  }));

  return { groups, legal };
}
