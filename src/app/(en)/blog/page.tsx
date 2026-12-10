import { BlogPage, blogMetadata } from "@/views/blog";

/** Cached; refreshed on a timer and whenever an admin saves a post. */
export const revalidate = 300;

export const metadata = blogMetadata("en");

export default function BlogEnglishRoute() {
  return <BlogPage locale="en" />;
}
