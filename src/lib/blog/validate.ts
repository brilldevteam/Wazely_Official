import { QATAR_OFFSET_HOURS, slugPattern, uuidPattern } from "./config";

export type PostInput = {
  id: string | null;
  language: "en" | "ar";
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  coverMediaId: string | null;
  coverAlt: string | null;
  categories: string[];
  authorName: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  translationOf: string | null;
  /** "draft" saves privately; "publish" makes it live at publishedAt. */
  intent: "draft" | "publish";
  /** Only meaningful for "publish"; null means "now". */
  publishedAt: Date | null;
};

export type FieldErrors = Partial<Record<keyof PostInput | "form", string>>;

function text(form: FormData, name: string, max: number): string {
  const value = form.get(name);
  // Only plain strings count; a File or missing field becomes "".
  return typeof value === "string" ? value.normalize("NFC").trim().slice(0, max + 1) : "";
}

/** "2026-12-10T14:30" typed in Qatar time -> the real instant. */
export function parseQatarDateTime(value: string): Date | null {
  const match = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})$/.exec(value);
  if (!match) return null;
  const sign = QATAR_OFFSET_HOURS >= 0 ? "+" : "-";
  const hours = String(Math.abs(QATAR_OFFSET_HOURS)).padStart(2, "0");
  const date = new Date(`${match[1]}T${match[2]}:00${sign}${hours}:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** The inverse, for filling the datetime-local input. */
export function toQatarDateTimeInput(date: Date): string {
  return new Date(date.getTime() + QATAR_OFFSET_HOURS * 3_600_000)
    .toISOString()
    .slice(0, 16);
}

export function parsePostForm(
  form: FormData,
): { ok: true; value: PostInput } | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};

  const rawId = text(form, "id", 36);
  const id = rawId && uuidPattern.test(rawId) ? rawId : null;
  if (rawId && !id) errors.form = "Invalid post id.";

  const language = text(form, "language", 2);
  if (language !== "en" && language !== "ar") errors.language = "Choose a language.";

  const title = text(form, "title", 120);
  if (title.length < 10 || title.length > 120) {
    errors.title = "The title must be 10 to 120 characters.";
  }

  const slug = text(form, "slug", 80);
  if (!slugPattern.test(slug) || slug.length > 80) {
    errors.slug = "Use lowercase English letters, numbers and single dashes only (max 80).";
  }

  const excerpt = text(form, "excerpt", 300);
  if (excerpt.length < 50 || excerpt.length > 300) {
    errors.excerpt = "The summary must be 50 to 300 characters.";
  }

  const body = text(form, "body", 100_000);
  if (body.length < 1 || body.length > 100_000) {
    errors.body = "The article is empty or too long (max 100,000 characters).";
  }

  const coverRaw = text(form, "coverMediaId", 36);
  const coverMediaId = coverRaw && uuidPattern.test(coverRaw) ? coverRaw : null;
  if (coverRaw && !coverMediaId) errors.coverMediaId = "Invalid cover image.";
  const coverAlt = text(form, "coverAlt", 160) || null;
  if (coverMediaId && !coverAlt) {
    errors.coverAlt = "Describe the cover image (alt text is required).";
  }
  if (coverAlt && coverAlt.length > 160) errors.coverAlt = "Keep alt text under 160 characters.";

  const categories = text(form, "categories", 300)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  if (categories.length > 3 || categories.some((item) => item.length > 40)) {
    errors.categories = "Use up to 3 topics, each under 40 characters.";
  }

  const authorName = text(form, "authorName", 80) || null;
  if (authorName && authorName.length > 80) errors.authorName = "Keep the author name under 80 characters.";

  const seoTitle = text(form, "seoTitle", 70) || null;
  if (seoTitle && seoTitle.length > 70) errors.seoTitle = "Keep the SEO title under 70 characters.";
  const seoDescription = text(form, "seoDescription", 200) || null;
  if (seoDescription && seoDescription.length > 200) {
    errors.seoDescription = "Keep the SEO description under 200 characters.";
  }

  const translationRaw = text(form, "translationOf", 36);
  const translationOf = translationRaw && uuidPattern.test(translationRaw) ? translationRaw : null;
  if (translationRaw && !translationOf) errors.translationOf = "Invalid translation link.";
  if (translationOf && translationOf === id) errors.translationOf = "A post cannot be its own translation.";

  const intentRaw = text(form, "intent", 10);
  if (intentRaw !== "draft" && intentRaw !== "publish") errors.form = "Unknown action.";

  let publishedAt: Date | null = null;
  const publishedRaw = text(form, "publishedAt", 16);
  if (publishedRaw) {
    publishedAt = parseQatarDateTime(publishedRaw);
    if (!publishedAt) errors.publishedAt = "Invalid publish date.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    value: {
      id,
      language: language as "en" | "ar",
      title,
      slug,
      excerpt,
      body,
      coverMediaId,
      coverAlt: coverMediaId ? coverAlt : null,
      categories,
      authorName,
      seoTitle,
      seoDescription,
      translationOf,
      intent: intentRaw as "draft" | "publish",
      publishedAt,
    },
  };
}
