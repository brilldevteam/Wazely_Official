/**
 * Every public page, in one list. The sitemap, hreflang alternates, llms.txt
 * and "Last updated" labels all read from here, so a new page only needs to be
 * added once.
 *
 * `lastModified` is the date the page CONTENT last changed (ISO yyyy-mm-dd),
 * not the build date. Update it whenever you change a page's copy, prices or
 * structure, in either language.
 */
export const sitePages = [
  { path: "/", lastModified: "2026-12-09" },
  { path: "/crm", lastModified: "2026-12-06" },
  { path: "/erp", lastModified: "2026-12-06" },
  { path: "/pricing", lastModified: "2026-12-06" },
  { path: "/knowledge-base", lastModified: "2026-12-06" },
  // lastModified is a floor: the sitemap uses the newest post date instead.
  { path: "/blog", lastModified: "2026-12-10" },
  { path: "/about", lastModified: "2026-12-06" },
  { path: "/contact", lastModified: "2026-12-09" },
  { path: "/privacy", lastModified: "2026-12-06" },
  { path: "/terms", lastModified: "2026-12-06" },
] as const;

export type SitePath = (typeof sitePages)[number]["path"];

export function getLastModified(path: SitePath): string {
  return sitePages.find((page) => page.path === path)!.lastModified;
}
