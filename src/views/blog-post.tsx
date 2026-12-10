import { ArrowLeft, Languages } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";

import { PostBody } from "@/components/blog/post-body";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { format, localeSettings, localizePath, type Locale } from "@/i18n/config";
import { formatDate, getDictionary } from "@/i18n/dictionaries";
import { mediaUrl } from "@/lib/blog/config";
import { getPost, readingMinutes } from "@/lib/blog/posts";
import type { BlogPost } from "@/lib/blog/types";
import {
  blogPostingJsonLd,
  absoluteUrl,
  breadcrumbJsonLd,
  createArticleMetadata,
  graph,
} from "@/lib/seo";
import { flipInRtl } from "@/lib/utils";

function articleMetadata(locale: Locale, post: BlogPost): Metadata {
  const path = `/blog/${post.slug}`;
  const description = post.seoDescription || post.excerpt;
  const versions: Partial<Record<Locale, string>> = { [locale]: path };
  if (post.translation) {
    versions[post.translation.language] = `/blog/${post.translation.slug}`;
  }
  return createArticleMetadata({
    locale,
    path,
    title: post.seoTitle || post.title,
    description,
    versions,
    image: post.cover
      ? { url: absoluteUrl(mediaUrl(post.cover.id)), alt: post.cover.alt || post.title }
      : undefined,
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    authors: post.authorName ? [post.authorName] : [siteConfig.companyName],
    tags: post.categories,
  });
}

/** Metadata for a post, or null when the post does not exist (render notFound()). */
export async function blogPostMetadata(
  locale: Locale,
  slug: string,
): Promise<Metadata | null> {
  const post = await getPost(locale, slug);
  return post ? articleMetadata(locale, post) : null;
}

export async function BlogPostPage({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const post = await getPost(locale, slug);
  if (!post) notFound();

  const dict = getDictionary(locale);
  const { blog: page } = dict;
  const path = `/blog/${post.slug}`;
  const minutes = readingMinutes(post.body);
  const published = formatDate(locale, post.publishedAt.slice(0, 10));
  const updatedDay = post.updatedAt.slice(0, 10);
  const showUpdated = updatedDay > post.publishedAt.slice(0, 10);
  const cover = post.cover;

  const jsonLd = graph(
    blogPostingJsonLd({
      locale,
      path,
      headline: post.title,
      description: post.seoDescription || post.excerpt,
      image: cover ? absoluteUrl(mediaUrl(cover.id)) : undefined,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      authorName: post.authorName,
      keywords: post.categories,
    }),
    breadcrumbJsonLd(locale, [
      { name: dict.common.pageNames.blog, path: "/blog" },
      { name: post.title, path },
    ]),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <article>
        <header className="hero-surface overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="page-shell mx-auto max-w-4xl text-center">
            <Breadcrumbs
              locale={locale}
              items={[
                { name: dict.common.pageNames.blog, path: "/blog" },
                { name: post.title, path },
              ]}
            />
            {post.categories[0] ? (
              <p className="eyebrow mt-10 justify-center">{post.categories[0]}</p>
            ) : null}
            <h1 className="text-navy mx-auto mt-5 text-[clamp(2.1rem,4.6vw,3.8rem)] leading-[1.06] font-semibold tracking-[-.04em] text-balance">
              {post.title}
            </h1>
            <p className="section-copy mx-auto mt-6 max-w-3xl text-balance">
              {post.excerpt}
            </p>
            <p className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-slate-500">
              <span>
                {format(page.byAuthor, {
                  name: post.authorName || siteConfig.companyName,
                })}
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishedAt}>
                {format(page.publishedOn, { date: published })}
              </time>
              {showUpdated ? (
                <>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.updatedAt}>
                    {format(page.updatedOn, {
                      date: formatDate(locale, updatedDay),
                    })}
                  </time>
                </>
              ) : null}
              <span aria-hidden="true">·</span>
              <span>{format(page.minuteRead, { minutes })}</span>
            </p>
            {post.translation ? (
              <p className="mt-4">
                <a
                  href={localizePath(
                    post.translation.language,
                    `/blog/${post.translation.slug}`,
                  )}
                  hrefLang={localeSettings[post.translation.language].htmlLang}
                  lang={localeSettings[post.translation.language].htmlLang}
                  className="text-teal inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                >
                  <Languages aria-hidden="true" size={16} />
                  {page.readInOtherLanguage}
                </a>
              </p>
            ) : null}
          </div>
        </header>

        <div className="section-space">
          <div className="page-shell mx-auto max-w-3xl">
            {cover ? (
              <div className="relative mb-12 aspect-video w-full overflow-hidden rounded-3xl border border-slate-200">
                <Image
                  priority
                  src={mediaUrl(cover.id)}
                  alt={cover.alt}
                  fill
                  sizes="(min-width: 768px) 768px, 100vw"
                  className="object-cover"
                />
              </div>
            ) : null}
            <PostBody markdown={post.body} />
          </div>
        </div>
      </article>

      <section className="section-space bg-soft">
        <div className="page-shell mx-auto max-w-3xl text-center">
          <h2 className="text-navy text-3xl font-semibold tracking-[-.03em] text-balance">
            {page.ctaTitle}
          </h2>
          <p className="section-copy mx-auto mt-4 max-w-xl text-balance">
            {page.ctaCopy}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button asChild variant="gradient" size="lg">
              <Link href={localizePath(locale, "/contact")}>{page.ctaAction}</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href={localizePath(locale, "/blog")}>
                <ArrowLeft aria-hidden="true" size={18} className={flipInRtl} />
                {page.allArticles}
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

