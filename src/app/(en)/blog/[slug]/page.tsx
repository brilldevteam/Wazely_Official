import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getSitemapEntries } from "@/lib/blog/posts";
import { BlogPostPage, blogPostMetadata } from "@/views/blog-post";

type Props = { params: Promise<{ slug: string }> };

/** Pre-builds published posts; new ones are rendered on first request. */
/** Cached; refreshed on a timer and whenever an admin saves a post. */
export const revalidate = 300;

export async function generateStaticParams() {
  const entries = await getSitemapEntries();
  return entries
    .filter((entry) => entry.language === "en")
    .map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const metadata = await blogPostMetadata("en", slug);
  if (!metadata) notFound();
  return metadata;
}

export default async function BlogPostEnglishRoute({ params }: Props) {
  const { slug } = await params;
  return <BlogPostPage locale="en" slug={slug} />;
}
