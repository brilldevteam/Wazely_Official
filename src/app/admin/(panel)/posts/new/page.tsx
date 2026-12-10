import type { Metadata } from "next";

import { PostEditor } from "@/components/admin/post-editor";
import { requireAdmin } from "@/lib/auth/dal";
import { listTranslationCandidates } from "@/lib/blog/admin-posts";

export const metadata: Metadata = { title: "New post" };

export default async function NewPostPage() {
  await requireAdmin();
  const candidates = await listTranslationCandidates(null);

  return (
    <>
      <PostEditor
        candidates={candidates}
        post={{
          id: null, language: "en", title: "", slug: "", excerpt: "", body: "",
          coverMediaId: null, coverAlt: "", categories: "", authorName: "",
          seoTitle: "", seoDescription: "", translationOf: "", publishedAt: "", status: "draft",
        }}
      />
    </>
  );
}
