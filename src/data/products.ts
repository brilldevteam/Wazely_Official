import { printDeskUrl } from "@/data/product-catalog";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";

export type ProductSlug = "crm" | "erp" | "color" | "printdesk";

type ProductBase = {
  slug: ProductSlug;
  name: string;
  tier?: "Pro" | "Free";
  available: boolean;
  /** Locale-neutral path or external URL. */
  href: string;
  appUrl: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
};

export type Product = ProductBase & Dictionary["product"]["products"][ProductSlug];

const productBases: ProductBase[] = [
  {
    slug: "crm",
    name: "Wazely CRM",
    tier: "Pro",
    available: true,
    href: "/crm",
    appUrl: "https://crm.wazely.io",
    image: "/screenshots/crm-dashboard.png",
    imageWidth: 1672,
    imageHeight: 940,
  },
  {
    slug: "erp",
    name: "Wazely ERP",
    tier: "Pro",
    available: true,
    href: "/erp",
    appUrl: "https://erp.wazely.io",
    image: "/screenshots/erp/dashboard.png",
    imageWidth: 1920,
    imageHeight: 950,
  },
  {
    slug: "color",
    name: "Wazely Color",
    tier: "Free",
    available: true,
    href: "https://color.wazely.io/",
    appUrl: "https://color.wazely.io/",
    image: "/screenshots/color-hero-light.png",
    imageWidth: 1200,
    imageHeight: 630,
  },
  {
    slug: "printdesk",
    name: "PrintDesk",
    available: true,
    href: printDeskUrl,
    appUrl: printDeskUrl,
    image: "/screenshots/printdesk.jpg",
    imageWidth: 1600,
    imageHeight: 900,
  },
];

export function getProducts(dict: Dictionary): Product[] {
  return productBases.map((base) => ({ ...base, ...dict.product.products[base.slug] }));
}

/**
 * English product list for older components that the live pages no longer
 * render (company-hero, products-section, home-solution-tabs). Pages use
 * getProducts(dict) so the copy follows the page language.
 */
export const products: Product[] = getProducts(getDictionary("en"));
