import type { MetadataRoute } from "next";

import { sitePages } from "@/data/pages";
import { locales } from "@/i18n/config";
import { absoluteUrl } from "@/lib/seo";

/**
 * Generated from src/data/pages.ts, so every new page (and its Arabic
 * version) is listed automatically. lastmod is the date the content changed,
 * not the build date. hreflang lives in each page's <head>, so it is not
 * repeated here. changefreq and priority are left out: Google ignores them.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitePages.flatMap((page) =>
    locales.map((locale) => ({
      url: absoluteUrl(page.path, locale),
      lastModified: page.lastModified,
    })),
  );
}
