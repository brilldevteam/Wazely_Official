/*
 * Single source of truth for the header Products mega menu (desktop panel and
 * mobile accordion).
 *
 * To add a product:
 *   1. Add an entry to `catalogProducts` below (pick an existing category).
 *   2. Add its copy under `products.<key>` in src/i18n/dictionaries/{en,ar}/layout.ts.
 * To add a category: add it to `catalogCategories` and `productCategories` in
 * the same two dictionaries. TypeScript flags any missing string.
 *
 * Only list products that really exist. `status` ("new" | "soon") shows an
 * optional badge; leave it out for a normal product.
 */

/** Icon keys; the menu components map each key to a lucide icon. */
export type CatalogIcon = "messages" | "operations" | "palette" | "grid";

export type CatalogAccent = "green" | "indigo" | "violet";

export const catalogCategories = [
  { key: "conversations", icon: "messages" },
  { key: "operations", icon: "operations" },
  { key: "brand", icon: "palette" },
] as const satisfies readonly { key: string; icon: CatalogIcon }[];

export type CatalogCategoryKey = (typeof catalogCategories)[number]["key"];

export type CatalogProduct = {
  key: string;
  category: CatalogCategoryKey;
  /** Locale-neutral path, or an absolute URL for an external product. */
  href: string;
  tier?: "pro" | "free";
  icon: CatalogIcon;
  accent: CatalogAccent;
  status?: "new" | "soon";
};

export const printDeskUrl = "https://printdesk.wazely.co/";

export const catalogProducts = [
  { key: "printdesk", category: "operations", href: printDeskUrl, icon: "operations", accent: "indigo", status: "new" },
  {
    key: "crm",
    category: "conversations",
    href: "/crm",
    tier: "pro",
    icon: "messages",
    accent: "green",
  },
  {
    key: "erp",
    category: "operations",
    href: "/erp",
    tier: "pro",
    icon: "operations",
    accent: "indigo",
  },
  {
    key: "color",
    category: "brand",
    href: "https://color.wazely.io/",
    tier: "free",
    icon: "palette",
    accent: "violet",
  },
] as const satisfies readonly CatalogProduct[];

export type CatalogProductKey = (typeof catalogProducts)[number]["key"];
