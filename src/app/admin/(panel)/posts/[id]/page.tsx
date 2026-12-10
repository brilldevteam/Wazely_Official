import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { deletePostAction } from "@/app/admin/actions";
import { PostEditor } from "@/components/admin/post-editor";
import { DeleteButton } from "@/components/admin/delete-button";
import { requireAdmin } from "@/lib/auth/dal";
import { getAdminPost, listTranslationCandidates } from "@/lib/blog/admin-posts";
import { uuidPattern } from "@/lib/blog/config";
import { toQatarDateTimeInput } from "@/lib/blog/validate";

export const metadata: Metadata = { title: "Edit post" };

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdmin();
  const [{ id }, { saved }] = await Promise.all([params, searchParams]);
  if (!uuidPattern.test(id)) notFound();

  const post = await getAdminPost(id);
  if (!post) notFound();
  const candidates = await listTranslationCandidates(id);

  return (
    <>
      <PostEditor
        danger={
          <form action={deletePostAction}>
            <input type="hidden" name="id" value={post.id} />
            <DeleteButton title={post.title} />
          </form>
        }
        saved={saved === "publish" || saved === "draft" ? saved : undefined}
        candidates={candidates}
        post={{
          id: post.id,
          language: post.language,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          body: post.body_md,
          coverMediaId: post.cover_media_id,
          coverAlt: post.cover_alt ?? "",
          categories: post.categories.join(", "),
          authorName: post.author_name ?? "",
          seoTitle: post.seo_title ?? "",
          seoDescription: post.seo_description ?? "",
          translationOf: post.translation_of ?? "",
          publishedAt: post.published_at ? toQatarDateTimeInput(post.published_at) : "",
          status: post.status,
        }}
      />
    </>
  );
}
