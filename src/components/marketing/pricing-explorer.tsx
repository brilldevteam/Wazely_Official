"use client";

import { ArrowUpRight, Check, Minus } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { PricingBuilder } from "@/components/marketing/pricing-builder";
import { Button } from "@/components/ui/button";
import {
  getBilledPrice,
  yearlyDiscountPercent,
  type BillingCycle,
  type PricingPlan,
} from "@/data/pricing";
import { format } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn, flipInRtl } from "@/lib/utils";

export type PricingRow = { label: string; values: (string | boolean)[] };

export type PricingPanel = {
  id: "crm" | "erp";
  name: string;
  section: { eyebrow: string; title: string; description: string };
  plans: PricingPlan[];
  rows: PricingRow[];
  demoHref: string;
};

type PricingLabels = Dictionary["product"]["pricing"];
type PageLabels = Dictionary["product"]["pricingPage"];

type PricingExplorerProps = {
  panels: PricingPanel[];
  labels: PricingLabels;
  compare: PageLabels["compare"];
  ui: PageLabels["ui"];
  mostPopular: string;
  contactHref: string;
};

const COLLAPSED_FEATURES = 8;

/** 1234 -> "1,234", always with Western digits, like the rest of the prices. */
function groupDigits(value: number) {
  return value.toLocaleString("en-US");
}

export function PricingExplorer({
  panels,
  labels,
  compare,
  ui,
  mostPopular,
  contactHref,
}: PricingExplorerProps) {
  const [product, setProduct] = useState<PricingPanel["id"]>(panels[0].id);
  const [cycle, setCycle] = useState<BillingCycle>("monthly");

  // Deep links: /pricing?product=erp (and the old #erp-plans) open that
  // product. Selecting only swaps the panel in place; the page never scrolls.
  useEffect(() => {
    const hash = window.location.hash;
    const fromQuery = new URLSearchParams(window.location.search).get(
      "product",
    );
    const target = panels.find(
      (panel) => hash === `#${panel.id}-plans` || fromQuery === panel.id,
    );
    if (!target) return;
    const frame = requestAnimationFrame(() => setProduct(target.id));
    return () => cancelAnimationFrame(frame);
  }, [panels]);

  // Keep the address bar in step with the tab so the view can be shared,
  // without adding history entries or moving the page.
  function selectProduct(next: PricingPanel["id"]) {
    setProduct(next);
    const url = new URL(window.location.href);
    url.searchParams.set("product", next);
    url.hash = "";
    window.history.replaceState(window.history.state, "", url);
  }

  const money = (value: number) =>
    format(labels.price, { price: groupDigits(value) });

  return (
    <>
      <section id="plans" className="bg-soft scroll-mt-24 pb-16 sm:pb-24">
        <div className="page-shell">
          {/* Product tabs sit on the edge of the hero band, like zoho.com. */}
          <div className="relative z-10 -mt-7 flex justify-center">
            <div
              role="group"
              aria-label={ui.productTabsLabel}
              className="inline-flex rounded-full border-2 border-[#15131e] bg-white p-1 shadow-lg dark:border-white/70"
            >
              {panels.map((panel) => (
                <button
                  key={panel.id}
                  type="button"
                  aria-pressed={product === panel.id}
                  onClick={() => selectProduct(panel.id)}
                  className={cn(
                    "min-h-11 rounded-full px-6 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none sm:px-8",
                    product === panel.id
                      ? "bg-[#0a6bb5] text-white"
                      : "text-slate-700 hover:text-slate-900 dark:hover:text-white",
                  )}
                >
                  {panel.name}
                </button>
              ))}
            </div>
          </div>

          {/* Billing switch */}
          <div className="mt-8 flex items-center justify-end gap-3 text-sm font-medium text-slate-700">
            <span
              className={cn(cycle === "monthly" && "text-navy font-semibold")}
            >
              {ui.monthly}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={cycle === "yearly"}
              aria-label={ui.billingLabel}
              onClick={() =>
                setCycle((value) => (value === "yearly" ? "monthly" : "yearly"))
              }
              className="relative h-7 w-12 shrink-0 rounded-full bg-[#15131e] transition-colors focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:outline-none dark:bg-slate-600"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-1 size-5 rounded-full bg-white transition-all",
                  cycle === "yearly" ? "inset-s-6" : "inset-s-1",
                )}
              />
            </button>
            <span
              className={cn(cycle === "yearly" && "text-navy font-semibold")}
            >
              {ui.yearly}
            </span>
            <span className="text-sm font-semibold text-[#0a6bb5] dark:text-cyan-300">
              ({format(ui.saveBadge, { percent: yearlyDiscountPercent })})
            </span>
          </div>
          <p aria-live="polite" className="sr-only">
            {format(cycle === "yearly" ? ui.yearlyNote : ui.monthlyNote, {
              percent: yearlyDiscountPercent,
            })}
          </p>

          {panels.map((panel) => (
            <div
              key={panel.id}
              id={`${panel.id}-plans`}
              hidden={product !== panel.id}
              className="scroll-mt-24"
            >
              <p className="mt-2 mb-4 text-sm text-slate-500">
                {panel.section.description}
              </p>

              {/* Plans: one joined row, like zoho.com */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_60px_-42px_rgba(15,29,53,.5)]">
                <div className="grid divide-y divide-slate-200 lg:grid-cols-3 lg:divide-x lg:divide-y-0 rtl:lg:divide-x-reverse">
                  {panel.plans.map((plan) => (
                    <PlanColumn
                      key={plan.id}
                      plan={plan}
                      cycle={cycle}
                      labels={labels}
                      ui={ui}
                      money={money}
                      mostPopular={mostPopular}
                      demoHref={panel.demoHref}
                      contactHref={contactHref}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-dashed border-slate-300 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
                <div className="max-w-2xl">
                  <h3 className="text-navy text-xl font-semibold">
                    {ui.customBand.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {ui.customBand.copy}
                  </p>
                </div>
                <Button asChild variant="primary" size="lg">
                  <Link href="#custom-package">
                    {ui.customBand.cta}
                    <ArrowUpRight
                      aria-hidden="true"
                      size={18}
                      className={flipInRtl}
                    />
                  </Link>
                </Button>
              </div>

              <ComparisonTable
                panel={panel}
                cycle={cycle}
                compare={compare}
                ui={ui}
                money={money}
              />
            </div>
          ))}
        </div>
      </section>

      <PricingBuilder
        panels={panels}
        product={product}
        onProductChange={selectProduct}
        cycle={cycle}
        ui={ui}
        money={money}
        contactHref={contactHref}
      />
    </>
  );
}

function PlanColumn({
  plan,
  cycle,
  labels,
  ui,
  money,
  mostPopular,
  demoHref,
  contactHref,
}: {
  plan: PricingPlan;
  cycle: BillingCycle;
  labels: PricingLabels;
  ui: PageLabels["ui"];
  money: (value: number) => string;
  mostPopular: string;
  demoHref: string;
  contactHref: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const { perMonth, billedTotal } = getBilledPrice(plan.price, cycle);
  const hiddenCount = plan.features.length - COLLAPSED_FEATURES;

  return (
    <article className="flex min-w-0 flex-col">
      {/* Accent bar marks the featured plan. */}
      <div
        className={cn(
          "h-1.5",
          plan.featured ? "bg-[#08aebc]" : "bg-transparent",
        )}
      />
      <div className="border-b border-slate-200 px-6 py-4 text-center">
        <h3 className="text-navy text-sm font-semibold tracking-[.22em] uppercase">
          {plan.name}
        </h3>
        <p className="text-teal mt-1 h-4 text-xs font-semibold">
          {plan.featured ? mostPopular : null}
        </p>
      </div>

      <div className="flex flex-1 flex-col px-6 pt-6 pb-8">
        <p className="min-h-[4.5rem] text-center text-sm leading-6 text-slate-600">
          {plan.audience
            ? format(labels.bestFor, { audience: plan.audience })
            : null}
        </p>

        <div className="mt-4 text-center">
          <p className="h-6 text-lg text-slate-400 line-through tabular-nums">
            {cycle === "yearly" ? (
              <>
                <span aria-hidden="true">{money(plan.price)}</span>
                <span className="sr-only">
                  {format(ui.wasPrice, { price: money(plan.price) })}
                </span>
              </>
            ) : null}
          </p>
          <p className="text-navy mt-1 text-5xl font-semibold tracking-[-.04em] tabular-nums">
            {money(perMonth)}
          </p>
          <p className="mt-3 min-h-10 text-sm leading-5 text-slate-600">
            {cycle === "yearly"
              ? format(ui.billedYearly, { total: money(billedTotal) })
              : ui.billedMonthly}
          </p>
        </div>

        <Button
          asChild
          variant="primary"
          size="lg"
          className={cn(
            "mt-5 w-full",
            plan.featured &&
              "bg-[#08aebc] text-white hover:bg-[#0897a4] dark:bg-[#08aebc] dark:text-white dark:hover:bg-[#0897a4]",
          )}
        >
          <Link href={demoHref}>{ui.tryDemo}</Link>
        </Button>
        <Link
          href={contactHref}
          className="text-teal mt-3 rounded-full py-1 text-center text-sm font-semibold hover:underline focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none"
        >
          {ui.talkToTeam}
        </Link>

        <div className="my-6 h-px bg-slate-200" />
        <p className="text-xs font-semibold tracking-[.16em] text-slate-500 uppercase">
          {ui.includedHeading}
        </p>
        <ul className="mt-4 flex-1 space-y-3">
          {plan.features.map((feature, index) => (
            <li
              key={feature}
              hidden={!expanded && index >= COLLAPSED_FEATURES}
              className="flex items-start gap-3 text-sm leading-6 text-slate-700"
            >
              <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                <Check aria-hidden="true" size={13} strokeWidth={2.5} />
              </span>
              {feature}
            </li>
          ))}
        </ul>
        {hiddenCount > 0 ? (
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
            className="text-teal mt-5 self-start rounded-md text-sm font-semibold hover:underline focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none"
          >
            {expanded
              ? ui.showLess
              : format(ui.showAll, { count: plan.features.length })}
          </button>
        ) : null}
        {plan.note ? (
          <p className="mt-6 rounded-xl border border-cyan-200 bg-cyan-50 p-4 text-sm leading-6 text-slate-700">
            {plan.note}
          </p>
        ) : null}
      </div>
    </article>
  );
}

function ComparisonTable({
  panel,
  cycle,
  compare,
  ui,
  money,
}: {
  panel: PricingPanel;
  cycle: BillingCycle;
  compare: PageLabels["compare"];
  ui: PageLabels["ui"];
  money: (value: number) => string;
}) {
  return (
    <div className="mt-16">
      <h3 className="text-navy text-2xl font-semibold tracking-tight sm:text-3xl">
        {format(compare.title, { product: panel.name })}
      </h3>
      <p className="mt-2 text-sm text-slate-500 sm:hidden">{ui.compare.hint}</p>
      <div className="relative mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-[0_20px_60px_-42px_rgba(15,29,53,.5)]">
        <table className="w-full min-w-[640px] border-collapse text-start text-sm">
          <caption className="sr-only">
            {format(compare.caption, { product: panel.name })}
          </caption>
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th
                scope="col"
                className="text-navy sticky start-0 bg-slate-50 p-4 text-start font-semibold sm:px-6"
              >
                {compare.feature}
              </th>
              {panel.plans.map((plan) => (
                <th
                  key={plan.id}
                  scope="col"
                  className={cn(
                    "text-navy p-4 text-center font-semibold",
                    plan.featured && "text-teal",
                  )}
                >
                  {plan.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-200">
              <th
                scope="row"
                className="sticky start-0 bg-white p-4 text-start font-medium text-slate-700 sm:px-6"
              >
                {cycle === "yearly" ? ui.compare.yearlyPrice : compare.monthlyPrice}
              </th>
              {panel.plans.map((plan) => (
                <td
                  key={plan.id}
                  className="text-navy p-4 text-center text-base font-semibold whitespace-nowrap tabular-nums"
                >
                  {money(getBilledPrice(plan.price, cycle).perMonth)}
                </td>
              ))}
            </tr>
            {cycle === "yearly" ? (
              <tr className="border-b border-slate-200">
                <th
                  scope="row"
                  className="sticky start-0 bg-white p-4 text-start font-medium text-slate-700 sm:px-6"
                >
                  {ui.compare.billedYearlyRow}
                </th>
                {panel.plans.map((plan) => (
                  <td
                    key={plan.id}
                    className="p-4 text-center whitespace-nowrap text-slate-700 tabular-nums"
                  >
                    {money(getBilledPrice(plan.price, cycle).billedTotal)}
                  </td>
                ))}
              </tr>
            ) : null}
            {panel.rows.map((row) => (
              <tr
                key={row.label}
                className="border-b border-slate-200 last:border-0"
              >
                <th
                  scope="row"
                  className="sticky start-0 bg-white p-4 text-start font-medium text-slate-700 sm:px-6"
                >
                  {row.label}
                </th>
                {row.values.map((value, index) => (
                  <td
                    key={`${row.label}-${panel.plans[index]?.id ?? index}`}
                    className="p-4 text-center text-slate-700"
                  >
                    {value === true ? (
                      <span className="inline-flex size-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                        <Check aria-hidden="true" size={14} strokeWidth={2.5} />
                        <span className="sr-only">{compare.included}</span>
                      </span>
                    ) : value === false ? (
                      <span className="inline-flex size-6 items-center justify-center text-slate-400">
                        <Minus aria-hidden="true" size={14} />
                        <span className="sr-only">{compare.notIncluded}</span>
                      </span>
                    ) : (
                      value
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
