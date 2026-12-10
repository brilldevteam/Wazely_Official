import { Client } from "pg";

import { loadEnv } from "./env";
import { arabicPosts } from "./seed-data/posts-ar";
import { englishPosts } from "./seed-data/posts-en";

/**
 * Adds the launch articles as PUBLISHED posts. Safe to re-run: a post whose
 * language + slug already exists is left untouched, so edits made in the
 * admin are never overwritten. Arabic posts are linked to their English
 * original (hreflang). Run: npm run blog:seed
 */
async function main() {
  loadEnv();
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set (put it in .env.local).");

  const client = new Client({
    connectionString: url,
    ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: true } : undefined,
  });
  await client.connect();

  try {
    await client.query("BEGIN");
    const ids = new Map<string, string>(); // key -> English post id
    const base = Date.now();
    let added = 0;
    let order = 0;

    for (const post of [...englishPosts, ...arabicPosts]) {
      // Stagger publish times by a minute so the list order is stable.
      const publishedAt = new Date(base - (englishPosts.length * 2 - order) * 60_000);
      order += 1;
      const translationOf = post.language === "ar" ? (ids.get(post.key) ?? null) : null;

      const inserted = await client.query<{ id: string }>(
        `INSERT INTO posts
           (language, slug, title, excerpt, body_md, categories, seo_title,
            seo_description, translation_of, status, published_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'published',$10)
         ON CONFLICT (language, slug) DO NOTHING
         RETURNING id`,
        [
          post.language,
          post.slug,
          post.title,
          post.excerpt,
          post.body,
          post.categories,
          post.seoTitle ?? null,
          post.seoDescription ?? null,
          translationOf,
          publishedAt,
        ],
      );

      if (inserted.rows[0]) {
        added += 1;
        if (post.language === "en") ids.set(post.key, inserted.rows[0].id);
        console.log(`added   [${post.language}] ${post.slug}`);
      } else {
        const existing = await client.query<{ id: string }>(
          `SELECT id FROM posts WHERE language = $1 AND slug = $2`,
          [post.language, post.slug],
        );
        if (post.language === "en" && existing.rows[0]) ids.set(post.key, existing.rows[0].id);
        console.log(`skipped [${post.language}] ${post.slug} (already exists)`);
      }
    }

    await client.query("COMMIT");
    console.log(`Done: ${added} post(s) added.`);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
