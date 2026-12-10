import { BlogPage, blogMetadata } from "@/views/blog";

/** Cached; refreshed on a timer and whenever an admin saves a post. */
export const revalidate = 300;

export const metadata = blogMetadata("ar");

export default function BlogArabicRoute() {
  return <BlogPage locale="ar" />;
}
