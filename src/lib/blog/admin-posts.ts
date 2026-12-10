import { isUniqueViolation, query } from "@/lib/db/pool";

import type { PostInput } from "./validate";

/** Admin-only data access. Callers must have passed requireAdmin() first. */

export type AdminPostRow = {
  id: string;
  language: "en" | "ar";
  slug: string;
  title: string;
  status: "draft" | "published";
  published_at: Date | null;
  updated_at: Date;
  is_live: boolean;
};

export function listAdminPosts(): Promise<AdminPostRow[]> {
  return query<AdminPostRow>(
    `SELECT id, language, slug, title, status, published_at, updated_at,
            (status = 'published' AND published_at <= now()) AS is_live
       FROM posts ORDER BY updated_at DESC LIMIT 500`,
  );
}

export type AdminPostDetail = {
  id: string;
  language: "en" | "ar";
  slug: string;
  title: string;
  excerpt: string;
  body_md: string;
  cover_media_id: string | null;
  cover_alt: string | null;
  categories: string[];
  author_name: string | null;
  seo_title: string | null;
  seo_description: string | null;
  translation_of: string | null;
  status: "draft" | "published";
  published_at: Date | null;
};

export async function getAdminPost(id: string): Promise<AdminPostDetail | null> {
  const rows = await query<AdminPostDetail>(
    `SELECT id, language, slug, title, excerpt, body_md, cover_media_id, cover_alt,
            categories, author_name, seo_title, seo_description, translation_of,
            status, published_at
       FROM posts WHERE id = $1`,
    [id],
  );
  return rows[0] ?? null;
}

/** Every other post; the editor shows only those in the opposite language. */
export function listTranslationCandidates(
  excludeId: string | null,
): Promise<{ id: string; title: string; language: "en" | "ar" }[]> {
  return query(
    `SELECT id, title, language FROM posts
      WHERE ($1::uuid IS NULL OR id <> $1::uuid)
      ORDER BY updated_at DESC LIMIT 200`,
    [excludeId],
  );
}

export type SaveResult =
  | { ok: true; id: string; previous: { language: "en" | "ar"; slug: string } | null }
  | { ok: false; error: string; field?: keyof PostInput };

/** Inserts or updates a post. Returns a friendly error instead of throwing for known cases. */
export async function savePost(input: PostInput, userId: string): Promise<SaveResult> {
  // Referenced rows must exist (and a translation must be in the other language).
  if (input.coverMediaId) {
    const media = await query(`SELECT 1 FROM media WHERE id = $1`, [input.coverMediaId]);
    if (media.length === 0) {
      return { ok: false, error: "That cover image no longer exists. Upload it again.", field: "coverMediaId" };
    }
  }
  if (input.translationOf) {
    const other = await query<{ language: string }>(`SELECT language FROM posts WHERE id = $1`, [
      input.translationOf,
    ]);
    if (other.length === 0 || other[0].language === input.language) {
      return { ok: false, error: "Pick a post written in the other language.", field: "translationOf" };
    }
  }

  const publish = input.intent === "publish";
  const status = publish ? "published" : "draft";

  try {
    if (input.id) {
      const existing = await query<{
        slug: string;
        language: "en" | "ar";
        published_at: Date | null;
      }>(
        `SELECT slug, language, published_at FROM posts WHERE id = $1`,
        [input.id],
      );
      if (existing.length === 0) return { ok: false, error: "This post no longer exists." };

      // Keep the original date when re-saving an already published post.
      const publishedAt = publish
        ? (input.publishedAt ?? existing[0].published_at ?? new Date())
        : (input.publishedAt ?? existing[0].published_at);

      await query(
        `UPDATE posts SET language = $2, slug = $3, title = $4, excerpt = $5, body_md = $6,
                cover_media_id = $7, cover_alt = $8, categories = $9, author_name = $10,
                seo_title = $11, seo_description = $12, translation_of = $13,
                status = $14, published_at = $15, updated_by = $16, updated_at = now()
          WHERE id = $1`,
        [
          input.id, input.language, input.slug, input.title, input.excerpt, input.body,
          input.coverMediaId, input.coverAlt, input.categories, input.authorName,
          input.seoTitle, input.seoDescription, input.translationOf,
          status, publishedAt, userId,
        ],
      );
      return {
        ok: true,
        id: input.id,
        previous: { language: existing[0].language, slug: existing[0].slug },
      };
    }

    const rows = await query<{ id: string }>(
      `INSERT INTO posts (language, slug, title, excerpt, body_md, cover_media_id, cover_alt,
                          categories, author_name, seo_title, seo_description, translation_of,
                          status, published_at, created_by, updated_by)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$15)
       RETURNING id`,
      [
        input.language, input.slug, input.title, input.excerpt, input.body,
        input.coverMediaId, input.coverAlt, input.categories, input.authorName,
        input.seoTitle, input.seoDescription, input.translationOf,
        status, publish ? (input.publishedAt ?? new Date()) : input.publishedAt, userId,
      ],
    );
    return { ok: true, id: rows[0].id, previous: null };
  } catch (error) {
    if (isUniqueViolation(error)) {
      return { ok: false, error: "That URL slug is already used for this language.", field: "slug" };
    }
    throw error;
  }
}

export async function deletePost(id: string): Promise<void> {
  await query(`DELETE FROM posts WHERE id = $1`, [id]);
}

export type StoredMedia = { mime: string; data: Buffer };

export async function insertMedia(
  mime: string,
  data: Buffer,
  userId: string,
): Promise<string> {
  const rows = await query<{ id: string }>(
    `INSERT INTO media (mime, size_bytes, data, created_by) VALUES ($1, $2, $3, $4) RETURNING id`,
    [mime, data.length, data, userId],
  );
  return rows[0].id;
}

export async function getMedia(id: string): Promise<StoredMedia | null> {
  const rows = await query<StoredMedia>(`SELECT mime, data FROM media WHERE id = $1`, [id]);
  return rows[0] ?? null;
}
