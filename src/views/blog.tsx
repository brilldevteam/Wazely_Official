import { ArrowUpRight, BookOpen, Newspaper } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageIntro } from "@/components/marketing/page-intro";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { localizePath, type Locale } from "@/i18n/config";
import { formatDate, getDictionary } from "@/i18n/dictionaries";
import { mediaUrl } from "@/lib/blog/config";
import { getPosts } from "@/lib/blog/posts";
import {
  breadcrumbJsonLd,
  createPageMetadata,
  graph,
  webPageJsonLd,
  absoluteUrl,
} from "@/lib/seo";
import { flipInRtl } from "@/lib/utils";

export function blogMetadata(locale: Locale): Metadata {
  const { blog } = getDictionary(locale);
  return createPageMetadata({
    locale,
    path: "/blog",
    title: blog.meta.title,
    description: blog.meta.description,
  });
}

export async function BlogPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { blog: page } = dict;
  const posts = await getPosts(locale);

  const jsonLd = graph(
    webPageJsonLd({
      locale,
      path: "/blog",
      name: page.meta.title,
      description: page.meta.description,
      type: "CollectionPage",
      extra: {
        mainEntity: {
          "@type": "ItemList",
          itemListElement: posts.map((post, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: post.title,
            url: absoluteUrl(`/blog/${post.slug}`, locale),
          })),
        },
      },
    }),
    breadcrumbJsonLd(locale, [{ name: dict.common.pageNames.blog, path: "/blog" }]),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageIntro
        locale={locale}
        path="/blog"
        crumb={dict.common.pageNames.blog}
        eyebrow={page.eyebrow}
        heading={page.heading}
        answer={page.copy}
        icon={Newspaper}
        showLastUpdated={false}
      />

      <section className="section-space bg-soft">
        <div className="page-shell">
          {posts.length === 0 ? (
            <div className="mx-auto max-w-2xl rounded-[28px] border border-slate-200 bg-white p-10 text-center shadow-[0_28px_75px_-52px_rgba(15,29,53,.55)]">
              <div className="mx-auto flex size-13 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700 dark:text-cyan-300">
                <BookOpen aria-hidden="true" size={25} />
              </div>
              <h2 className="text-navy mt-6 text-2xl font-semibold tracking-[-.03em]">
                {page.emptyTitle}
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                {page.emptyCopy}
              </p>
              <div className="mt-8">
                <Button asChild variant="gradient" size="lg">
                  <Link href={localizePath(locale, "/knowledge-base")}>
                    {page.emptyAction}
                  </Link>
                </Button>
              </div>
            </div>
          ) : (
            <ul
              aria-label={page.articleList}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {posts.map((post) => {
                const href = localizePath(locale, `/blog/${post.slug}`);
                return (
                  <li key={post.id} className="flex">
                    <article className="group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_28px_75px_-52px_rgba(15,29,53,.55)] transition-shadow hover:shadow-[0_28px_75px_-40px_rgba(15,29,53,.6)]">
                      {post.cover ? (
                        <Link
                          href={href}
                          tabIndex={-1}
                          aria-hidden="true"
                          className="relative block aspect-video w-full"
                        >
                          <Image
                            src={mediaUrl(post.cover.id)}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
                            className="object-cover"
                          />
                        </Link>
                      ) : null}
                      <div className="flex flex-1 flex-col p-6 sm:p-7">
                        {post.categories[0] ? (
                          <p className="text-teal text-xs font-semibold tracking-[.15em] uppercase">
                            {post.categories[0]}
                          </p>
                        ) : null}
                        <h2 className="text-navy mt-3 text-xl leading-snug font-semibold tracking-[-.02em]">
                          <Link
                            href={href}
                            className="after:absolute after:inset-0 after:content-[''] focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none"
                          >
                            {post.title}
                          </Link>
                        </h2>
                        <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                          {post.excerpt}
                        </p>
                        <div className="mt-6 flex items-center justify-between gap-4 text-sm text-slate-500">
                          <time dateTime={post.publishedAt}>
                            {formatDate(locale, post.publishedAt.slice(0, 10))}
                          </time>
                          <span className="text-teal inline-flex items-center gap-1 font-semibold group-hover:underline">
                            {page.readArticle}
                            <ArrowUpRight
                              aria-hidden="true"
                              size={16}
                              className={flipInRtl}
                            />
                          </span>
                        </div>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}

