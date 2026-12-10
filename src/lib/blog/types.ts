import type { Locale } from "@/i18n/config";

export type BlogCover = { id: string; alt: string };

export type BlogPostSummary = {
  id: string;
  title: string;
  slug: string;
  language: Locale;
  excerpt: string;
  /** ISO date-time the post went (or goes) live. */
  publishedAt: string;
  /** ISO date-time of the last edit. */
  updatedAt: string;
  authorName: string | null;
  categories: string[];
  cover: BlogCover | null;
};

export type BlogPost = BlogPostSummary & {
  /** Markdown. Rendered by components/blog/post-body.tsx, never as raw HTML. */
  body: string;
  seoTitle: string | null;
  seoDescription: string | null;
  /** The same article in the other language, when it is live. */
  translation: { slug: string; language: Locale } | null;
};

export type BlogSitemapEntry = {
  slug: string;
  language: Locale;
  updatedAt: string;
};
