import type { Metadata } from "next";

import { getLastModified, type SitePath } from "@/data/pages";
import { pricingCurrency, type PricingPlan } from "@/data/pricing";
import { getSiteUrl, siteConfig } from "@/data/site";
import {
  localeSettings,
  localizePath,
  locales,
  type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/** Absolute https://wazely.io URL for a locale-neutral path. */
export function absoluteUrl(path: string, locale: Locale = "en"): string {
  return new URL(localizePath(locale, path), getSiteUrl()).toString();
}

/**
 * hreflang map for a page: every language version plus x-default (English).
 * Output in <head> only, not in the sitemap, as the handoff asks.
 */
export function languageAlternates(path: SitePath) {
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    languages[localeSettings[locale].htmlLang] = localizePath(locale, path);
  }
  languages["x-default"] = localizePath("en", path);
  return languages;
}

const robots: Metadata["robots"] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

type PageMetadataOptions = {
  locale: Locale;
  path: SitePath;
  title: string;
  description: string;
  /** Home page titles are used as-is, without the "| Wazely" template. */
  absoluteTitle?: boolean;
};

export function createPageMetadata({
  locale,
  path,
  title,
  description,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const url = localizePath(locale, path);
  const fullTitle = absoluteTitle
    ? title
    : `${title} | ${siteConfig.companyName}`;
  const settings = localeSettings[locale];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    robots,
    openGraph: {
      type: "website",
      locale: settings.ogLocale,
      alternateLocale: locales
        .filter((other) => other !== locale)
        .map((other) => localeSettings[other].ogLocale),
      url,
      siteName: siteConfig.companyName,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

/* ------------------------------------------------------------------ */
/* JSON-LD                                                             */
/* ------------------------------------------------------------------ */

export const organizationId = absoluteUrl("/#organization");
export const websiteId = absoluteUrl("/#website");

export function organizationJsonLd(locale: Locale) {
  const dict = getDictionary(locale);

  return {
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.companyName,
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(siteConfig.logo.path),
      width: siteConfig.logo.width,
      height: siteConfig.logo.height,
    },
    description: dict.meta.organizationDescription,
    areaServed: siteConfig.targetMarketCodes.map((code) => ({
      "@type": "Country",
      identifier: code,
      name: siteConfig.targetMarkets[
        siteConfig.targetMarketCodes.indexOf(code)
      ],
    })),
    knowsLanguage: ["en", "ar"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      url: absoluteUrl("/contact", locale),
      areaServed: [...siteConfig.targetMarketCodes],
      availableLanguage: ["English", "Arabic"],
    },
    ...(siteConfig.address && {
      address: { "@type": "PostalAddress", ...siteConfig.address },
    }),
    sameAs: Object.values(siteConfig.socialLinks),
  };
}

export function websiteJsonLd(locale: Locale) {
  const dict = getDictionary(locale);
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: absoluteUrl("/"),
    name: siteConfig.companyName,
    description: dict.meta.siteDescription,
    inLanguage: locales.map((item) => localeSettings[item].htmlLang),
    publisher: { "@id": organizationId },
  };
}

/** Organization + WebSite, rendered on every page from the root layout. */
export function siteGraphJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationJsonLd(locale), websiteJsonLd(locale)],
  };
}

type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(locale: Locale, crumbs: Crumb[]) {
  const dict = getDictionary(locale);
  const items = [{ name: dict.common.home, path: "/" }, ...crumbs];
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path, locale),
    })),
  };
}

type WebPageOptions = {
  locale: Locale;
  path: SitePath;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  extra?: Record<string, unknown>;
};

/** WebPage node with dateModified taken from the page registry. */
export function webPageJsonLd({
  locale,
  path,
  name,
  description,
  type = "WebPage",
  extra = {},
}: WebPageOptions) {
  const url = absoluteUrl(path, locale);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: localeSettings[locale].htmlLang,
    isPartOf: { "@id": websiteId },
    publisher: { "@id": organizationId },
    dateModified: getLastModified(path),
    ...extra,
  };
}

type SoftwareApplicationOptions = {
  locale: Locale;
  name: string;
  description: string;
  subCategory: string;
  path: "/crm" | "/erp";
  appUrl: string;
  image: string;
  features: readonly string[];
  plans: PricingPlan[];
};

export function softwareApplicationJsonLd({
  locale,
  name,
  description,
  subCategory,
  path,
  appUrl,
  image,
  features,
  plans,
}: SoftwareApplicationOptions) {
  const url = absoluteUrl(path, locale);
  return {
    "@type": "SoftwareApplication",
    "@id": `${absoluteUrl(path)}#software`,
    name,
    description,
    url,
    image: absoluteUrl(image),
    installUrl: appUrl,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: subCategory,
    operatingSystem: "Web",
    browserRequirements: "Requires a modern web browser",
    inLanguage: localeSettings[locale].htmlLang,
    featureList: features,
    publisher: { "@id": organizationId },
    offers: plans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      price: String(plan.price),
      priceCurrency: pricingCurrency,
      url: absoluteUrl("/pricing", locale),
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: String(plan.price),
        priceCurrency: pricingCurrency,
        unitCode: "MON",
        billingDuration: "P1M",
      },
    })),
  };
}

export function faqJsonLd(
  items: readonly { question: string; answer: string }[],
) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/* Blog articles */

type ArticleMetadataOptions = {
  locale: Locale;
  /** Locale-neutral path, e.g. "/blog/whatsapp-crm-guide". */
  path: string;
  title: string;
  description: string;
  /** Languages this article exists in, mapped to their locale-neutral path. */
  versions: Partial<Record<Locale, string>>;
  image?: { url: string; alt: string };
  publishedTime: string;
  modifiedTime: string;
  authors?: string[];
  tags?: string[];
};

/**
 * Metadata for one blog article. hreflang lists only the languages that
 * really exist for it (a missing translation must not point at a 404).
 */
export function createArticleMetadata({
  locale,
  path,
  title,
  description,
  versions,
  image,
  publishedTime,
  modifiedTime,
  authors,
  tags,
}: ArticleMetadataOptions): Metadata {
  const url = localizePath(locale, path);
  const fullTitle = `${title} | ${siteConfig.companyName}`;
  const settings = localeSettings[locale];

  const languages: Record<string, string> = {};
  for (const other of locales) {
    const otherPath = versions[other];
    if (otherPath) {
      languages[localeSettings[other].htmlLang] = localizePath(other, otherPath);
    }
  }
  languages["x-default"] = versions.en
    ? localizePath("en", versions.en)
    : localizePath(locale, path);

  return {
    title,
    description,
    alternates: { canonical: url, languages },
    robots,
    openGraph: {
      type: "article",
      locale: settings.ogLocale,
      url,
      siteName: siteConfig.companyName,
      title: fullTitle,
      description,
      publishedTime,
      modifiedTime,
      authors,
      tags,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: image ? [image.url] : undefined,
    },
  };
}

type BlogPostingOptions = {
  locale: Locale;
  path: string;
  headline: string;
  description: string;
  image?: string;
  datePublished: string;
  dateModified: string;
  authorName: string | null;
  keywords: string[];
};

export function blogPostingJsonLd({
  locale,
  path,
  headline,
  description,
  image,
  datePublished,
  dateModified,
  authorName,
  keywords,
}: BlogPostingOptions) {
  const url = absoluteUrl(path, locale);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline,
    description,
    image: image ? [image] : undefined,
    datePublished,
    dateModified,
    inLanguage: localeSettings[locale].htmlLang,
    keywords: keywords.length ? keywords.join(", ") : undefined,
    author: authorName
      ? { "@type": "Person", name: authorName }
      : { "@id": organizationId },
    publisher: { "@id": organizationId },
    isPartOf: { "@id": websiteId },
  };
}

/** Wraps nodes in a single @graph document. */
export function graph(...nodes: Record<string, unknown>[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
