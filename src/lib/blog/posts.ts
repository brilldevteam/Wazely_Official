import type { Locale } from "@/i18n/config";
import { isDatabaseConfigured, query } from "@/lib/db/pool";

import { slugPattern, uuidPattern } from "./config";
import type { BlogPost, BlogPostSummary, BlogSitemapEntry } from "./types";

/**
 * Public, read-only access to posts. A post is visible only when it is
 * published AND its publish date has passed (so future dates act as
 * scheduling). All values are bound parameters.
 */
const LIVE = `p.status = 'published' AND p.published_at IS NOT NULL AND p.published_at <= now()`;

type Row = {
  id: string;
  title: string;
  slug: string;
  language: Locale;
  excerpt: string;
  published_at: Date;
  updated_at: Date;
  author_name: string | null;
  categories: string[];
  cover_media_id: string | null;
  cover_alt: string | null;
};

const SUMMARY_COLUMNS = `p.id, p.title, p.slug, p.language, p.excerpt, p.published_at,
  p.updated_at, p.author_name, p.categories, p.cover_media_id, p.cover_alt`;

function toSummary(row: Row): BlogPostSummary {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    language: row.language,
    excerpt: row.excerpt,
    publishedAt: row.published_at.toISOString(),
    updatedAt: row.updated_at.toISOString(),
    authorName: row.author_name,
    categories: row.categories,
    cover:
      row.cover_media_id && uuidPattern.test(row.cover_media_id)
        ? { id: row.cover_media_id, alt: row.cover_alt ?? "" }
        : null,
  };
}

/**
 * Runs a read. During `next build` a missing or unreachable database must not
 * fail the build (the pages are rebuilt on first visit); at run time errors
 * propagate so a hiccup never gets cached as an empty blog.
 */
async function read<T>(fallback: T, run: () => Promise<T>): Promise<T> {
  if (!isDatabaseConfigured) return fallback;
  try {
    return await run();
  } catch (error) {
    if (process.env.NEXT_PHASE === "phase-production-build") {
      console.error(
        "[blog] database unavailable during build:",
        error instanceof Error ? error.message : "unknown error",
      );
      return fallback;
    }
    throw error;
  }
}

export function getPosts(locale: Locale): Promise<BlogPostSummary[]> {
  return read([], async () => {
    const rows = await query<Row>(
      `SELECT ${SUMMARY_COLUMNS} FROM posts p
        WHERE ${LIVE} AND p.language = $1
        ORDER BY p.published_at DESC LIMIT 100`,
      [locale],
    );
    return rows.map(toSummary);
  });
}

type PostRow = Row & {
  body_md: string;
  seo_title: string | null;
  seo_description: string | null;
  tr_slug: string | null;
  tr_language: Locale | null;
};

export function getPost(locale: Locale, slug: string): Promise<BlogPost | null> {
  // Reject anything that is not a plain slug before it reaches the database.
  if (!slugPattern.test(slug) || slug.length > 80) return Promise.resolve(null);

  return read<BlogPost | null>(null, async () => {
    const rows = await query<PostRow>(
      `SELECT ${SUMMARY_COLUMNS}, p.body_md, p.seo_title, p.seo_description,
              t.slug AS tr_slug, t.language AS tr_language
         FROM posts p
         LEFT JOIN LATERAL (
           SELECT o.slug, o.language FROM posts o
            WHERE o.language <> p.language
              AND (o.id = p.translation_of OR o.translation_of = p.id)
              AND o.status = 'published' AND o.published_at <= now()
            LIMIT 1
         ) t ON true
        WHERE ${LIVE} AND p.language = $1 AND p.slug = $2`,
      [locale, slug],
    );
    const row = rows[0];
    if (!row) return null;
    return {
      ...toSummary(row),
      body: row.body_md,
      seoTitle: row.seo_title,
      seoDescription: row.seo_description,
      translation:
        row.tr_slug && row.tr_language
          ? { slug: row.tr_slug, language: row.tr_language }
          : null,
    };
  });
}

export function getSitemapEntries(): Promise<BlogSitemapEntry[]> {
  return read([], async () => {
    const rows = await query<{ slug: string; language: Locale; updated_at: Date }>(
      `SELECT p.slug, p.language, p.updated_at FROM posts p WHERE ${LIVE}`,
    );
    return rows.map((row) => ({
      slug: row.slug,
      language: row.language,
      updatedAt: row.updated_at.toISOString(),
    }));
  });
}

/** Whole minutes, based on 200 words per minute (never less than 1). */
export function readingMinutes(markdown: string): number {
  const words = markdown.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
