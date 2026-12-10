import type { MetadataRoute } from "next";

import { sitePages } from "@/data/pages";
import { locales } from "@/i18n/config";
import { getSitemapEntries } from "@/lib/blog/posts";
import { absoluteUrl } from "@/lib/seo";

/** Refreshed every 5 minutes and whenever an admin saves a post, so new posts are listed quickly. */
export const revalidate = 300;

/**
 * Generated from src/data/pages.ts, so every new page (and its Arabic
 * version) is listed automatically, plus every published blog post from the
 * CMS. lastmod is the date the content changed, not the build date. hreflang
 * lives in each page's <head>, so it is not repeated here. changefreq and
 * priority are left out: Google ignores them.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getSitemapEntries();

  const pages = sitePages.flatMap((page) =>
    locales.map((locale) => {
      // The blog index changes whenever a post does.
      const newestPost =
        page.path === "/blog"
          ? posts
              .filter((post) => post.language === locale)
              .map((post) => post.updatedAt)
              .sort()
              .at(-1)
          : undefined;
      return {
        url: absoluteUrl(page.path, locale),
        lastModified: newestPost ?? page.lastModified,
      };
    }),
  );

  const articles = posts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`, post.language),
    lastModified: post.updatedAt,
  }));

  return [...pages, ...articles];
}
