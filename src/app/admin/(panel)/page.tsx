import Link from "next/link";

import {
  card,
  Icon,
  Notice,
  PageHeader,
  primaryButton,
  StatusBadge,
  type PostState,
} from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth/dal";
import { listAdminPosts, type AdminPostRow } from "@/lib/blog/admin-posts";
import { toQatarDateTimeInput } from "@/lib/blog/validate";

const filters = [
  { key: "all", label: "All" },
  { key: "live", label: "Live" },
  { key: "scheduled", label: "Scheduled" },
  { key: "draft", label: "Drafts" },
] as const;

type FilterKey = (typeof filters)[number]["key"];

function stateOf(post: AdminPostRow): PostState {
  if (post.is_live) return "live";
  return post.status === "published" ? "scheduled" : "draft";
}

function publicPath(post: AdminPostRow): string {
  return post.language === "ar" ? `/ar/blog/${post.slug}` : `/blog/${post.slug}`;
}

function formatDate(date: Date | null): string {
  if (!date) return "—";
  const [day, time] = toQatarDateTimeInput(date).split("T");
  return `${day} · ${time}`;
}

export default async function AdminHome({
  searchParams,
}: {
  searchParams: Promise<{ deleted?: string; status?: string; q?: string }>;
}) {
  await requireAdmin();
  const [params, posts] = await Promise.all([searchParams, listAdminPosts()]);

  const active: FilterKey = filters.some((f) => f.key === params.status)
    ? (params.status as FilterKey)
    : "all";
  const q = (params.q ?? "").trim().slice(0, 80);

  const counts = { all: posts.length, live: 0, scheduled: 0, draft: 0 };
  for (const post of posts) counts[stateOf(post)] += 1;

  const visible = posts.filter((post) => {
    if (active !== "all" && stateOf(post) !== active) return false;
    if (q && !`${post.title} ${post.slug}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  const stats = [
    { label: "Total posts", value: counts.all, tone: "text-slate-900" },
    { label: "Live on website", value: counts.live, tone: "text-emerald-600" },
    { label: "Scheduled", value: counts.scheduled, tone: "text-amber-600" },
    { label: "Drafts", value: counts.draft, tone: "text-slate-500" },
  ];

  const tabHref = (key: FilterKey) => {
    const search = new URLSearchParams();
    if (key !== "all") search.set("status", key);
    if (q) search.set("q", q);
    const query = search.toString();
    return query ? `/admin?${query}` : "/admin";
  };

  return (
    <>
      <PageHeader
        title="Blog posts"
        description="Write, schedule and publish articles for wazely.io."
        actions={
          <Link href="/admin/posts/new" className={primaryButton}>
            <Icon name="plus" />
            New post
          </Link>
        }
      />

      {params.deleted ? (
        <div className="mt-6">
          <Notice tone="success">Post deleted.</Notice>
        </div>
      ) : null}

      <dl className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className={`${card} p-4 sm:p-5`}>
            <dt className="text-xs font-medium text-slate-500">{stat.label}</dt>
            <dd className={`mt-1.5 text-3xl font-semibold tabular-nums ${stat.tone}`}>{stat.value}</dd>
          </div>
        ))}
      </dl>

      <section className={`${card} mt-6 overflow-hidden`}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-3 sm:px-4">
          <nav aria-label="Filter posts" className="flex gap-1 overflow-x-auto">
            {filters.map((filter) => (
              <Link
                key={filter.key}
                href={tabHref(filter.key)}
                aria-current={active === filter.key ? "page" : undefined}
                className={`flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-medium whitespace-nowrap transition-colors ${
                  active === filter.key
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {filter.label}
                <span className={`text-xs tabular-nums ${active === filter.key ? "text-slate-300" : "text-slate-400"}`}>
                  {counts[filter.key]}
                </span>
              </Link>
            ))}
          </nav>
          <form action="/admin" className="relative w-full sm:w-64">
            {active !== "all" ? <input type="hidden" name="status" value={active} /> : null}
            <Icon name="search" className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Search posts…"
              aria-label="Search posts"
              className="h-9 w-full rounded-lg border border-slate-300 bg-white ps-9 pe-3 text-sm placeholder:text-slate-400 focus:border-cyan-600 focus:ring-4 focus:ring-cyan-500/15 focus:outline-none"
            />
          </form>
        </div>

        {posts.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-cyan-50 text-cyan-700">
              <Icon name="posts" className="size-6" />
            </span>
            <h2 className="mt-4 text-base font-semibold text-slate-900">No posts yet</h2>
            <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
              Your first article is a few minutes away. Publish it and it goes live on the website straight away.
            </p>
            <Link href="/admin/posts/new" className={`${primaryButton} mt-5`}>
              <Icon name="plus" />
              Write the first post
            </Link>
          </div>
        ) : visible.length === 0 ? (
          <p className="px-6 py-14 text-center text-sm text-slate-500">
            No posts match this filter.{" "}
            <Link href="/admin" className="font-medium text-cyan-700 hover:underline">
              Clear filters
            </Link>
          </p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {visible.map((post) => {
              const state = stateOf(post);
              return (
                <li key={post.id} className="group flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3.5 transition-colors hover:bg-slate-50 sm:px-5">
                  <div className="min-w-0 flex-1 basis-64">
                    <Link
                      href={`/admin/posts/${post.id}`}
                      className="block truncate text-[15px] font-semibold text-slate-900 group-hover:text-cyan-800"
                    >
                      {post.title}
                    </Link>
                    <p className="mt-0.5 truncate text-xs text-slate-500" dir="ltr">
                      {publicPath(post)}
                    </p>
                  </div>
                  <span className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-semibold tracking-wide text-slate-600 uppercase">
                    {post.language === "ar" ? "AR" : "EN"}
                  </span>
                  <StatusBadge state={state} />
                  <p className="w-40 text-sm text-slate-500 tabular-nums">{formatDate(post.published_at)}</p>
                  <div className="flex items-center gap-1">
                    {state === "live" ? (
                      <a
                        href={publicPath(post)}
                        target="_blank"
                        rel="noopener"
                        title="View on website"
                        aria-label={`View ${post.title} on the website`}
                        className="grid size-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-200 hover:text-slate-900"
                      >
                        <Icon name="external" />
                      </a>
                    ) : null}
                    <Link
                      href={`/admin/posts/${post.id}`}
                      className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
                    >
                      Edit
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
      <p className="mt-3 text-xs text-slate-400">All dates are Qatar time (UTC+3).</p>
    </>
  );
}
