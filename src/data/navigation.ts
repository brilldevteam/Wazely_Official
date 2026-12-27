import {
  catalogCategories,
  catalogProducts,
  printDeskUrl,
  type CatalogAccent,
  type CatalogCategoryKey,
  type CatalogIcon,
  type CatalogProduct,
} from "@/data/product-catalog";
import { siteConfig } from "@/data/site";
import { localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/*
 * Locale-neutral link structure for the header, menus and footer. The visible
 * copy lives in src/i18n/dictionaries/{en,ar}/layout.ts; getHeaderNavigation()
 * and getFooterNavigation() join the two and localize every internal path.
 */

export const navigation = [
  { key: "solutions", sectionId: "solutions" },
  { key: "resources", sectionId: "resources" },
  { key: "about", sectionId: "about" },
] as const;

// Highlighted free-product link in the header, the same slot the benchmark
// site (iqonic.tech) uses for its free cost calculator.
export const freeToolNavigation = { href: siteConfig.colorUrl } as const;

export const knowledgeBaseNavigation = [
  {
    key: "crm",
    href: siteConfig.knowledgeBaseUrl,
    image: {
      src: "/screenshots/crm-shared-inbox.png",
      width: 1742,
      height: 903,
    },
    tint: "#eaf3ed",
  },
  {
    key: "erp",
    href: siteConfig.erpKnowledgeBaseUrl,
    image: { src: "/screenshots/erp/reports.png", width: 1920, height: 950 },
    tint: "#eef0f8",
  },
] as const;

export const footerGroups = [
  {
    key: "products",
    links: [
      { key: "crm", href: "/crm" },
      { key: "erp", href: "/erp" },
      { key: "color", href: siteConfig.colorUrl },
      { key: "printdesk", href: printDeskUrl },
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
      { key: "blog", href: "/blog" },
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
      { key: "contact", href: "/contact" },
    ],
  },
] as const;

export const legalNavigation = [
  { key: "privacy", href: "/privacy" },
  { key: "terms", href: "/terms" },
] as const;

/** A homepage section link; NavigationLink builds the href per page. */
export type NavigationItem = { label: string; sectionId: string };

type MenuImage = { src: string; width: number; height: number; alt: string };

export type ProductLink = {
  key: string;
  href: string;
  external: boolean;
  label: string;
  description: string;
  category: CatalogCategoryKey;
  icon: CatalogIcon;
  accent: CatalogAccent;
  tier?: "pro" | "free";
  tierLabel?: string;
  status?: "new" | "soon";
  statusLabel?: string;
};

export type ProductCategoryLink = {
  key: CatalogCategoryKey;
  icon: CatalogIcon;
  label: string;
  description: string;
};

export type KnowledgeBaseLink = {
  href: string;
  label: string;
  description: string;
  image: MenuImage;
  tint: string;
};

export type FooterLink = { href: string; label: string };

/** Header and mobile-menu links with copy, ready for client components. */
export function getHeaderNavigation(locale: Locale) {
  const { layout } = getDictionary(locale);

  const products: ProductLink[] = catalogProducts.map((entry) => {
    // Widen the literal entry so optional fields like `status` type-check.
    const product: CatalogProduct = entry;
    const status = product.status;
    return {
      key: product.key,
      href: localizePath(locale, product.href),
      external: product.href.startsWith("http"),
      label: layout.products[entry.key].label,
      description: layout.products[entry.key].description,
      category: product.category,
      icon: product.icon,
      accent: product.accent,
      tier: product.tier,
      tierLabel: product.tier ? layout.tiers[product.tier] : undefined,
      status,
      statusLabel: status ? layout.badges[status] : undefined,
    };
  });

  const productCategories: ProductCategoryLink[] = catalogCategories.map(
    (category) => ({
      key: category.key,
      icon: category.icon,
      label: layout.productCategories[category.key].label,
      description: layout.productCategories[category.key].description,
    }),
  );

  const knowledgeBases: KnowledgeBaseLink[] = knowledgeBaseNavigation.map(
    (item) => ({
      href: item.href,
      label: layout.knowledgeBases[item.key].label,
      description: layout.knowledgeBases[item.key].description,
      image: { ...item.image, alt: layout.knowledgeBases[item.key].imageAlt },
      tint: item.tint,
    }),
  );

  const sections: NavigationItem[] = navigation.map((item) => ({
    label: layout.sections[item.key],
    sectionId: item.sectionId,
  }));

  // Plain page links shown in the header between the two menus. Only the
  // main items live here; Blog and About are in the footer.
  const { common } = getDictionary(locale);
  const pages = [
    { href: localizePath(locale, "/pricing"), label: common.pageNames.pricing },
    { href: localizePath(locale, "/contact"), label: common.pageNames.contact },
  ];

  return {
    products,
    productCategories,
    knowledgeBases,
    sections,
    pages,
    productsHref: localizePath(locale, "/#products"),
    pricingHref: localizePath(locale, "/pricing"),
    knowledgeBaseHref: localizePath(locale, "/knowledge-base"),
    contactHref: localizePath(locale, "/contact"),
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
