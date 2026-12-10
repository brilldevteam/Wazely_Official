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

const languages = [
  { key: "en", label: "English" },
  { key: "ar", label: "العربية (Arabic)" },
] as const;

type LangKey = (typeof languages)[number]["key"];

const PAGE_SIZE = 10;

/** 1 … 4 5 6 … 12 style page list. */
function pageList(current: number, total: number): (number | "gap")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const keep = [...new Set([1, total, current - 1, current, current + 1])]
    .filter((p) => p >= 1 && p <= total)
    .sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  keep.forEach((p, i) => {
    if (i > 0 && p - keep[i - 1] > 1) out.push("gap");
    out.push(p);
  });
  return out;
}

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
  searchParams: Promise<{ deleted?: string; status?: string; q?: string; lang?: string; page?: string }>;
}) {
  await requireAdmin();
  const [params, posts] = await Promise.all([searchParams, listAdminPosts()]);

  const active: FilterKey = filters.some((f) => f.key === params.status)
    ? (params.status as FilterKey)
    : "all";
  const q = (params.q ?? "").trim().slice(0, 80);
  const lang: LangKey = params.lang === "ar" ? "ar" : "en";

  // Overall numbers for the cards at the top.
  const totals = { all: posts.length, live: 0, scheduled: 0, draft: 0 };
  for (const post of posts) totals[stateOf(post)] += 1;

  // Everything below works on the selected language only.
  const langCount = { en: 0, ar: 0 };
  for (const post of posts) langCount[post.language === "ar" ? "ar" : "en"] += 1;
  const inLang = posts.filter((post) => (post.language === "ar" ? "ar" : "en") === lang);
  const counts = { all: inLang.length, live: 0, scheduled: 0, draft: 0 };
  for (const post of inLang) counts[stateOf(post)] += 1;

  const matching = inLang.filter((post) => {
    if (active !== "all" && stateOf(post) !== active) return false;
    if (q && !`${post.title} ${post.slug}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });
  const totalPages = Math.max(1, Math.ceil(matching.length / PAGE_SIZE));
  const requested = Number.parseInt(params.page ?? "1", 10);
  const page = Math.min(Math.max(Number.isFinite(requested) ? requested : 1, 1), totalPages);
  const visible = matching.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = [
    { label: "Total posts", value: totals.all, tone: "text-slate-900" },
    { label: "Live on website", value: totals.live, tone: "text-emerald-600" },
    { label: "Scheduled", value: totals.scheduled, tone: "text-amber-600" },
    { label: "Drafts", value: totals.draft, tone: "text-slate-500" },
  ];

  const hrefFor = (next: { status?: FilterKey; lang?: LangKey; page?: number }) => {
    const status = next.status ?? active;
    const language = next.lang ?? lang;
    const search = new URLSearchParams();
    if (language !== "en") search.set("lang", language);
    if (status !== "all") search.set("status", status);
    if (q) search.set("q", q);
    if (next.page && next.page > 1) search.set("page", String(next.page));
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
        <nav aria-label="Post language" className="flex gap-1 border-b border-slate-200 px-3 pt-2 sm:px-4">
          {languages.map((l) => (
            <Link
              key={l.key}
              href={hrefFor({ lang: l.key, page: 1 })}
              aria-current={lang === l.key ? "page" : undefined}
              className={`-mb-px flex h-10 items-center gap-2 border-b-2 px-3 text-sm font-semibold whitespace-nowrap transition-colors ${
                lang === l.key
                  ? "border-slate-900 text-slate-900"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              {l.label}
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs tabular-nums text-slate-600">
                {langCount[l.key]}
              </span>
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-3 sm:px-4">
          <nav aria-label="Filter posts" className="flex gap-1 overflow-x-auto">
            {filters.map((filter) => (
              <Link
                key={filter.key}
                href={hrefFor({ status: filter.key, page: 1 })}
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
            {lang !== "en" ? <input type="hidden" name="lang" value={lang} /> : null}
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
        ) : matching.length === 0 ? (
          <p className="px-6 py-14 text-center text-sm text-slate-500">
            No posts match this filter.{" "}
            <Link href={lang === "en" ? "/admin" : `/admin?lang=${lang}`} className="font-medium text-cyan-700 hover:underline">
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

        {totalPages > 1 ? (
          <nav
            aria-label="Pagination"
            className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-sm text-slate-600"
          >
            <p className="tabular-nums">
              {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, matching.length)} of {matching.length}
            </p>
            <div className="flex items-center gap-1">
              {page > 1 ? (
                <Link href={hrefFor({ page: page - 1 })} className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-3 font-medium hover:bg-slate-100">
                  Previous
                </Link>
              ) : (
                <span className="inline-flex h-9 items-center rounded-lg border border-slate-200 px-3 text-slate-300">Previous</span>
              )}
              {pageList(page, totalPages).map((p, i) =>
                p === "gap" ? (
                  <span key={`gap-${i}`} aria-hidden="true" className="px-1 text-slate-400">…</span>
                ) : (
                  <Link
                    key={p}
                    href={hrefFor({ page: p })}
                    aria-current={p === page ? "page" : undefined}
                    className={`grid size-9 place-items-center rounded-lg font-medium tabular-nums ${
                      p === page ? "bg-slate-900 text-white" : "hover:bg-slate-100"
                    }`}
                  >
                    {p}
                  </Link>
                ),
              )}
              {page < totalPages ? (
                <Link href={hrefFor({ page: page + 1 })} className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-3 font-medium hover:bg-slate-100">
                  Next
                </Link>
              ) : (
                <span className="inline-flex h-9 items-center rounded-lg border border-slate-200 px-3 text-slate-300">Next</span>
              )}
            </div>
          </nav>
        ) : null}
      </section>
      <p className="mt-3 text-xs text-slate-400">All dates are Qatar time (UTC+3).</p>
    </>
  );
}
