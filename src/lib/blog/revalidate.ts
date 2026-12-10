import { revalidatePath } from "next/cache";

import { query } from "@/lib/db/pool";

type PostRef = { language: "en" | "ar"; slug: string };

/**
 * Called after every admin change. Refreshes the cached public pages at once
 * (the site runs on one server, so this is immediate for every visitor).
 * It refreshes the index pages, the sitemap, llms.txt and EVERY article page
 * (translations link to each other), plus any extra pages passed in, such as
 * the old address of a renamed or deleted post.
 */
export async function revalidateBlog(extra: PostRef[] = []): Promise<void> {
  const rows = await query<PostRef>(`SELECT language, slug FROM posts`);
  const pages = new Set<string>(["/blog", "/ar/blog"]);
  for (const { language, slug } of [...rows, ...extra]) {
    pages.add(`${language === "ar" ? "/ar" : ""}/blog/${slug}`);
  }
  for (const path of pages) revalidatePath(path);
  revalidatePath("/sitemap.xml");
  revalidatePath("/llms.txt");
}
