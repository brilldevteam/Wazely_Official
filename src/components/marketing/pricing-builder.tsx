"use client";

import { ArrowUpRight, Minus, Plus } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";

import type {
  PricingPanel,
} from "@/components/marketing/pricing-explorer";
import { Button } from "@/components/ui/button";
import {
  crmFeaturePlan,
  crmPlanLimits,
  erpFeaturePlan,
  erpPlanLimits,
  getBilledPrice,
  type BillingCycle,
  type CrmFeatureKey,
  type ErpFeatureKey,
} from "@/data/pricing";
import { format } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn, flipInRtl } from "@/lib/utils";

type Ui = Dictionary["product"]["pricingPage"]["ui"];
type ProductId = PricingPanel["id"];

type PricingBuilderProps = {
  panels: PricingPanel[];
  product: ProductId;
  onProductChange: (product: ProductId) => void;
  cycle: BillingCycle;
  ui: Ui;
  money: (value: number) => string;
  contactHref: string;
};

const conversationOptions = [10000, 20000, 50000, 100000, 250000] as const;

const crmFeatureKeys = Object.keys(crmFeaturePlan) as CrmFeatureKey[];
const erpFeatureKeys = Object.keys(erpFeaturePlan) as ErpFeatureKey[];

function emptyFlags<K extends string>(keys: K[]) {
  return Object.fromEntries(keys.map((key) => [key, false])) as Record<
    K,
    boolean
  >;
}

/** Index of the first plan whose limit covers `value`, or Infinity if none. */
function planIndexFor(value: number, limits: readonly (number | null)[]) {
  const index = limits.findIndex((limit) => limit === null || value <= limit);
  return index === -1 ? Infinity : index;
}

function groupDigits(value: number) {
  return value.toLocaleString("en-US");
}

export function PricingBuilder({
  panels,
  product,
  onProductChange,
  cycle,
  ui,
  money,
  contactHref,
}: PricingBuilderProps) {
  const { builder } = ui;
  const [agents, setAgents] = useState(5);
  const [conversations, setConversations] = useState<number>(20000);
  const [flows, setFlows] = useState(1);
  const [crmFeatures, setCrmFeatures] = useState(() =>
    emptyFlags(crmFeatureKeys),
  );
  const [users, setUsers] = useState(3);
  const [erpFeatures, setErpFeatures] = useState(() =>
    emptyFlags(erpFeatureKeys),
  );
  const [customNeeds, setCustomNeeds] = useState(false);

  const panel = panels.find((item) => item.id === product) ?? panels[0];

  // The smallest plan that covers every selection, or "custom" past the plans.
  const tiers: number[] =
    product === "crm"
      ? [
          planIndexFor(agents, crmPlanLimits.agents),
          planIndexFor(conversations, crmPlanLimits.conversations),
          planIndexFor(flows, crmPlanLimits.flows),
          ...crmFeatureKeys
            .filter((key) => crmFeatures[key])
            .map((key) => crmFeaturePlan[key]),
        ]
      : [
          planIndexFor(users, erpPlanLimits.users),
          ...erpFeatureKeys
            .filter((key) => erpFeatures[key])
            .map((key) => erpFeaturePlan[key]),
        ];
  const required = Math.max(0, ...tiers);
  const isCustom = customNeeds || required === Infinity;
  const match = isCustom ? undefined : panel.plans[required];
  const price = match ? getBilledPrice(match.price, cycle) : undefined;

  const selectedFeatures =
    product === "crm"
      ? crmFeatureKeys
          .filter((key) => crmFeatures[key])
          .map((key) => builder.crm.features[key])
      : erpFeatureKeys
          .filter((key) => erpFeatures[key])
          .map((key) => builder.erp.features[key]);

  const needLines =
    product === "crm"
      ? [
          `${builder.crm.agents}: ${groupDigits(agents)}`,
          `${builder.crm.conversations}: ${groupDigits(conversations)}`,
          `${builder.crm.flows}: ${groupDigits(flows)}`,
        ]
      : [`${builder.erp.users}: ${groupDigits(users)}`];
  if (customNeeds) selectedFeatures.push(builder.customNeeds);

  // Pre-fills the message on the contact page for the sales team.
  const message = [
    format(builder.requestIntro, { product: panel.name }),
    ...needLines,
    ...selectedFeatures.map((item) => `+ ${item}`),
    match
      ? format(builder.suggestedPlan, { plan: match.name })
      : builder.needsCustom,
  ].join("\n");
  const requestHref = `${contactHref}?${new URLSearchParams({
    product,
    message,
  }).toString()}`;

  return (
    <section id="custom-package" className="section-space scroll-mt-24 bg-white">
      <div className="page-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center">{builder.eyebrow}</p>
          <h2 className="section-title mt-4">{builder.title}</h2>
          <p className="section-copy mt-5">{builder.description}</p>
        </div>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-[26px] border border-slate-200 bg-white p-6 sm:p-8">
            <div
              role="group"
              aria-label={builder.productLabel}
              className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-1"
            >
              {panels.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={product === item.id}
                  onClick={() => onProductChange(item.id)}
                  className={cn(
                    "min-h-10 rounded-full px-5 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none",
                    product === item.id
                      ? "bg-[#15131e] text-white dark:bg-white dark:text-[#15131e]"
                      : "text-slate-600 hover:text-slate-900 dark:hover:text-white",
                  )}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <h3 className="text-navy mt-8 text-lg font-semibold">
              {builder.yourNeeds}
            </h3>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              {product === "crm" ? (
                <>
                  <Stepper
                    label={builder.crm.agents}
                    value={agents}
                    onChange={setAgents}
                    min={1}
                    max={1000}
                    step={1}
                    ui={builder}
                  />
                  <div>
                    <label
                      htmlFor="builder-conversations"
                      className="text-navy text-sm font-semibold"
                    >
                      {builder.crm.conversations}
                    </label>
                    <select
                      id="builder-conversations"
                      value={conversations}
                      onChange={(event) =>
                        setConversations(Number(event.target.value))
                      }
                      className="text-navy mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none"
                    >
                      {conversationOptions.map((option) => (
                        <option key={option} value={option}>
                          {groupDigits(option)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <Stepper
                    label={builder.crm.flows}
                    value={flows}
                    onChange={setFlows}
                    min={1}
                    max={1000}
                    step={1}
                    ui={builder}
                  />
                </>
              ) : (
                <Stepper
                  label={builder.erp.users}
                  value={users}
                  onChange={setUsers}
                  min={1}
                  max={1000}
                  step={1}
                  ui={builder}
                />
              )}
            </div>

            <h3 className="text-navy mt-8 text-lg font-semibold">
              {builder.addOns}
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {product === "crm"
                ? crmFeatureKeys.map((key) => (
                    <Toggle
                      key={key}
                      label={builder.crm.features[key]}
                      checked={crmFeatures[key]}
                      onChange={(checked) =>
                        setCrmFeatures((state) => ({ ...state, [key]: checked }))
                      }
                    />
                  ))
                : erpFeatureKeys.map((key) => (
                    <Toggle
                      key={key}
                      label={builder.erp.features[key]}
                      checked={erpFeatures[key]}
                      onChange={(checked) =>
                        setErpFeatures((state) => ({ ...state, [key]: checked }))
                      }
                    />
                  ))}
              <Toggle
                label={builder.customNeeds}
                checked={customNeeds}
                onChange={setCustomNeeds}
              />
            </div>
          </div>

          {/* Summary */}
          <aside
            aria-live="polite"
            className="rounded-[26px] bg-[#15131e] p-6 text-white shadow-[0_30px_80px_-40px_rgba(8,174,188,.55)] sm:p-8 lg:sticky lg:top-28"
          >
            <p className="text-xs font-semibold tracking-[.16em] text-cyan-200 uppercase">
              {builder.summaryTitle}
            </p>
            {match && price ? (
              <>
                <p className="mt-4 text-sm text-slate-300">
                  {builder.bestMatch}
                </p>
                <p className="mt-1 text-3xl font-semibold tracking-[-.03em]">
                  {panel.name} {match.name}
                </p>
                <p className="mt-3 text-4xl font-semibold tracking-[-.04em] tabular-nums">
                  {money(price.perMonth)}
                  <span className="ms-2 text-sm font-normal text-slate-300">
                    / {ui.perMonth}
                  </span>
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {cycle === "yearly"
                    ? format(ui.billedYearly, { total: money(price.billedTotal) })
                    : ui.billedMonthly}
                </p>
                <p className="mt-4 text-sm leading-6 text-slate-300">
                  {format(builder.matchCopy, { plan: match.name })}
                </p>
              </>
            ) : (
              <>
                <p className="mt-4 text-3xl font-semibold tracking-[-.03em]">
                  {builder.customTitle}
                </p>
                <p className="mt-4 text-sm leading-6 text-slate-300">
                  {builder.customCopy}
                </p>
              </>
            )}

            <div className="my-6 h-px bg-white/15" />
            <p className="text-xs font-semibold tracking-[.16em] text-slate-400 uppercase">
              {builder.selectedHeading}
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-200">
              {needLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
              {selectedFeatures.length === 0 ? (
                <li className="text-slate-400">{builder.noExtras}</li>
              ) : (
                selectedFeatures.map((item) => <li key={item}>+ {item}</li>)
              )}
            </ul>

            <Button
              asChild
              variant="secondary"
              size="lg"
              className="mt-8 w-full bg-white text-[#15131e] hover:bg-cyan-50 dark:bg-white dark:text-[#15131e]"
            >
              <Link href={requestHref}>
                {builder.request}
                <ArrowUpRight
                  aria-hidden="true"
                  size={18}
                  className={flipInRtl}
                />
              </Link>
            </Button>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Stepper({
  label,
  value,
  onChange,
  min,
  max,
  step,
  ui,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  ui: Ui["builder"];
}) {
  const id = useId();
  const clamp = (next: number) =>
    Math.min(max, Math.max(min, Number.isFinite(next) ? next : min));

  return (
    <div>
      <label htmlFor={id} className="text-navy text-sm font-semibold">
        {label}
      </label>
      <div className="mt-2 flex items-center gap-2">
        <button
          type="button"
          aria-label={format(ui.decrease, { label })}
          onClick={() => onChange(clamp(value - step))}
          disabled={value <= min}
          className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none disabled:opacity-40"
        >
          <Minus aria-hidden="true" size={16} />
        </button>
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(clamp(Number(event.target.value)))}
          className="text-navy h-11 w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 text-center text-sm font-semibold tabular-nums focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none"
        />
        <button
          type="button"
          aria-label={format(ui.increase, { label })}
          onClick={() => onChange(clamp(value + step))}
          disabled={value >= max}
          className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none disabled:opacity-40"
        >
          <Plus aria-hidden="true" size={16} />
        </button>
      </div>
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-3 text-sm leading-5 text-slate-700 transition-colors hover:bg-slate-50 has-[:checked]:border-cyan-400 has-[:checked]:bg-cyan-50 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cyan-500 dark:has-[:checked]:bg-cyan-400/10">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-0.5 size-4 shrink-0 accent-[#08aebc]"
      />
      {label}
    </label>
  );
}
