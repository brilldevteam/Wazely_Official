"use client";

import {
  ArrowUpRight,
  LayoutGrid,
  MessagesSquare,
  Palette,
  Search,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useId, useMemo, useRef, useState, type KeyboardEvent } from "react";

import { MegaMenu } from "@/components/layout/mega-menu";
import type { CatalogAccent, CatalogIcon } from "@/data/product-catalog";
import type { ProductCategoryLink, ProductLink } from "@/data/navigation";
import { cn, flipInRtl } from "@/lib/utils";

export const catalogIcons: Record<CatalogIcon, LucideIcon> = {
  messages: MessagesSquare,
  operations: Workflow,
  palette: Palette,
  grid: LayoutGrid,
};

/** Icon tile colors per accent, light and dark. */
export const accentClasses: Record<CatalogAccent, string> = {
  green: "bg-[#eaf3ed] text-[#1a8d4b] dark:bg-[#1f3a2a] dark:text-[#b8dcbf]",
  indigo: "bg-[#eef0f8] text-[#4451a8] dark:bg-[#262a4a] dark:text-[#c3c9f2]",
  violet: "bg-[#f2eaf7] text-[#7a3fa3] dark:bg-[#35244a] dark:text-[#dcc4f2]",
};

export type ProductMenuLabels = {
  trigger: string;
  viewAll: string;
  moreOnTheWay: string;
  comingSoon: string;
  explore: string;
  open: string;
  allProducts: string;
  categories: string;
  searchLabel: string;
  searchPlaceholder: string;
  noResults: string;
  results: string;
  resultCount: string;
  intro: string;
};

type ProductMenuProps = {
  products: ProductLink[];
  categories: ProductCategoryLink[];
  viewAllHref: string;
  labels: ProductMenuLabels;
};

const ACTIVE_TEXT = "text-[#14703c] dark:text-white";
const IDLE_TEXT = "text-slate-700 dark:text-slate-200";

type Selection = "all" | ProductCategoryLink["key"];

/** Tier and optional status ("New", "Coming soon") badges for a product. */
export function ProductBadges({ product }: { product: ProductLink }) {
  return (
    <>
      {product.tierLabel ? (
      <span
        className={cn(
          "rounded-full px-2 py-0.5 text-[10px] font-semibold",
          product.tier === "pro"
            ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
            : "bg-[#e2f4e6] text-[#1a8d4b] dark:bg-[#1f3a2a] dark:text-[#b8dcbf]",
        )}
      >
        {product.tierLabel}
      </span>
      ) : null}
      {product.statusLabel ? (
        <span className="rounded-full border border-slate-300 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:border-white/25 dark:text-slate-300">
          {product.statusLabel}
        </span>
      ) : null}
    </>
  );
}

export function ProductMenu({
  products,
  categories,
  viewAllHref,
  labels,
}: ProductMenuProps) {
  const [selected, setSelected] = useState<Selection>("all");
  const [query, setQuery] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const searchId = useId();

  const searching = query.trim().length > 0;
  const activeCategory = categories.find((c) => c.key === selected);

  const visible = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    if (needle) {
      return products.filter((p) =>
        `${p.label} ${p.description}`.toLocaleLowerCase().includes(needle),
      );
    }
    return selected === "all"
      ? products
      : products.filter((p) => p.category === selected);
  }, [products, query, selected]);

  const heading = searching
    ? labels.results
    : (activeCategory?.label ?? labels.allProducts);
  const subheading = searching
    ? labels.resultCount.replace("{count}", String(visible.length))
    : (activeCategory?.description ?? labels.intro);

  // Up/Down/Home/End move between the category buttons, like a vertical list.
  function handleListKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
    if (!keys.includes(event.key)) return;
    const buttons = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? [],
    );
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (index === -1) return;
    event.preventDefault();
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? buttons.length - 1
          : (index + (event.key === "ArrowDown" ? 1 : -1) + buttons.length) %
            buttons.length;
    buttons[next].focus();
  }

  const rows: { key: Selection; label: string; icon: CatalogIcon; count: number }[] = [
    { key: "all", label: labels.allProducts, icon: "grid", count: products.length },
    ...categories.map((c) => ({
      key: c.key,
      label: c.label,
      icon: c.icon,
      count: products.filter((p) => p.category === c.key).length,
    })),
  ];

  return (
    <MegaMenu trigger={labels.trigger}>
      <div className="grid grid-cols-[16rem_minmax(0,1fr)] gap-8 xl:grid-cols-[18rem_minmax(0,1fr)]">
        {/* Left: search and category list */}
        <div className="flex flex-col gap-4 border-e border-slate-200 pe-6 dark:border-white/10">
          <div className="relative">
            <label htmlFor={searchId} className="sr-only">
              {labels.searchLabel}
            </label>
            <Search
              aria-hidden="true"
              size={16}
              className="pointer-events-none absolute inset-s-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={labels.searchPlaceholder}
              autoComplete="off"
              className="h-11 w-full rounded-xl border border-slate-200 bg-white ps-9 pe-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>
          <div
            ref={listRef}
            role="group"
            aria-label={labels.categories}
            onKeyDown={handleListKeyDown}
            className="grid gap-1"
          >
            {rows.map((row) => {
              const Icon = catalogIcons[row.icon];
              const active = !searching && selected === row.key;
              return (
                <button
                  key={row.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelected(row.key);
                    setQuery("");
                  }}
                  // Hover previews a category, like zoho.com.
                  onMouseEnter={() => {
                    if (!searching) setSelected(row.key);
                  }}
                  onFocus={() => {
                    if (!searching) setSelected(row.key);
                  }}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-start text-[14px] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none",
                    active
                      ? "bg-[#eaf3ed] dark:bg-white/10"
                      : "hover:bg-slate-100 dark:hover:bg-white/5",
                  )}
                >
                  {/* Own colors: a global dark-mode rule recolors header nav buttons. */}
                  <Icon
                    aria-hidden="true"
                    size={17}
                    className={cn("shrink-0", active ? ACTIVE_TEXT : IDLE_TEXT)}
                  />
                  <span
                    className={cn(
                      "min-w-0 flex-1 truncate",
                      active ? ACTIVE_TEXT : IDLE_TEXT,
                    )}
                  >
                    {row.label}
                  </span>
                  <span className="text-[12px] text-slate-400 tabular-nums">
                    {row.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: heading and product grid */}
        <div className="min-w-0">
          <div className="flex items-start justify-between gap-6">
            <div className="min-w-0">
              <p className="text-[18px] font-semibold text-slate-900 dark:text-white">
                {heading}
              </p>
              <p
                aria-live="polite"
                className="mt-1 text-[13px] leading-6 text-slate-500 dark:text-slate-300"
              >
                {subheading}
              </p>
            </div>
            <Link
              href={viewAllHref}
              className="group/all inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1.5 text-[13px] font-semibold focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none"
            >
              <span className="text-[#1a8d4b] dark:text-[#b8dcbf]">
                {labels.viewAll}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                size={15}
                className={cn("text-[#1a8d4b] dark:text-[#b8dcbf]", flipInRtl)}
              />
            </Link>
          </div>

          {visible.length === 0 ? (
            <p className="mt-6 rounded-2xl bg-[#f6f8f6] p-6 text-[14px] text-slate-600 dark:bg-white/5 dark:text-slate-300">
              {labels.noResults}
            </p>
          ) : (
            <ul className="mt-5 grid max-h-[min(55vh,26rem)] grid-cols-2 gap-3 overflow-y-auto pe-1 xl:grid-cols-3">
              {visible.map((product) => {
                const Icon = catalogIcons[product.icon];
                return (
                  <li key={product.key} className="flex">
                    <Link
                      href={product.href}
                      {...(product.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group/card flex w-full flex-col rounded-2xl border border-slate-200 p-4 transition-colors hover:border-[#32ab60]/50 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none dark:border-white/10 dark:hover:bg-white/5"
                    >
                      <span
                        className={cn(
                          "flex size-11 items-center justify-center rounded-xl",
                          accentClasses[product.accent],
                        )}
                      >
                        <Icon aria-hidden="true" size={22} />
                      </span>
                      <span className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="text-[15px] font-semibold text-slate-900 dark:text-white">
                          {product.label}
                        </span>
                        <ProductBadges product={product} />
                      </span>
                      <span className="mt-1.5 block text-[13px] leading-6 text-slate-500 dark:text-slate-300">
                        {product.description}
                      </span>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[13px] font-semibold text-[#1a8d4b] dark:text-[#b8dcbf]">
                        {product.external ? labels.open : labels.explore}
                        <ArrowUpRight
                          aria-hidden="true"
                          size={15}
                          className={cn(
                            "transition-transform group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5",
                            flipInRtl,
                          )}
                        />
                      </span>
                    </Link>
                  </li>
                );
              })}
              {/* Placeholder for the next product. Names nothing, promises no date. */}
              {searching ? null : (
                <li className="flex">
                  <div className="flex w-full flex-col rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-4 dark:border-white/20 dark:bg-white/5">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-slate-200/70 text-slate-500 dark:bg-white/10 dark:text-slate-300">
                      <Sparkles aria-hidden="true" size={22} />
                    </span>
                    <span className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="text-[15px] font-semibold text-slate-900 dark:text-white">
                        {labels.comingSoon}
                      </span>
                    </span>
                    <span className="mt-1.5 block text-[13px] leading-6 text-slate-500 dark:text-slate-300">
                      {labels.moreOnTheWay}
                    </span>
                  </div>
                </li>
              )}
            </ul>
          )}
        </div>
      </div>
    </MegaMenu>
  );
}
