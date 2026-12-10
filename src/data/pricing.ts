import type { Dictionary } from "@/i18n/dictionaries";

/**
 * The single source for plan prices. /crm, /erp, /pricing, the
 * SoftwareApplication JSON-LD and llms.txt all read these numbers, so a price
 * change here updates every page and the structured data together.
 * Plan names and feature lists live in the dictionaries (src/i18n).
 */
export const pricingCurrency = "QAR";

export const crmPlanPrices = [
  { id: "startup", price: 189 },
  { id: "medium", price: 369, featured: true },
  { id: "premium", price: 899 },
] as const;

export const erpPlanPrices = [
  { id: "starter", price: 299 },
  { id: "business", price: 599, featured: true },
  { id: "enterprise", price: 999 },
] as const;

/**
 * Yearly billing discount, as a percent off the monthly price. Change it here
 * and every yearly price on /pricing updates. Yearly is billed once a year.
 */
export const yearlyDiscountPercent = 20;

export type BillingCycle = "monthly" | "yearly";

/** What one plan costs per month and per billing period for a cycle. */
export function getBilledPrice(monthlyPrice: number, cycle: BillingCycle) {
  if (cycle === "monthly") {
    return { perMonth: monthlyPrice, billedTotal: monthlyPrice };
  }
  const factor = 1 - yearlyDiscountPercent / 100;
  return {
    perMonth: Math.round(monthlyPrice * factor),
    billedTotal: Math.round(monthlyPrice * 12 * factor),
  };
}

/**
 * Plan limits, in plan order (index 0 is the cheapest plan), used by the
 * custom package builder to find the smallest plan that covers a request.
 * `null` means unlimited. Keep these equal to the plan copy in the
 * dictionaries.
 */
export const crmPlanLimits = {
  agents: [5, 20, 100],
  conversations: [20000, 50000, 100000],
  flows: [1, 20, 100],
} as const;

export const erpPlanLimits = {
  users: [3, 10, null],
} as const;

/** The cheapest plan index (0, 1, 2) that includes each optional feature. */
export const crmFeaturePlan = {
  ai: 1,
  voiceAi: 1,
  allIntegrations: 1,
  customIntegration: 2,
  dedicatedSupport: 2,
} as const;

export const erpFeaturePlan = {
  branches: 2,
  purchases: 1,
  doubleEntry: 1,
  bulkImport: 1,
  roles: 1,
  hrm: 2,
  crm: 2,
  projects: 2,
  pos: 2,
  assets: 2,
  contracts: 2,
  ai: 2,
  training: 2,
} as const;

export type CrmFeatureKey = keyof typeof crmFeaturePlan;
export type ErpFeatureKey = keyof typeof erpFeaturePlan;

export type CrmPlanId = (typeof crmPlanPrices)[number]["id"];
export type ErpPlanId = (typeof erpPlanPrices)[number]["id"];

export type PlanCopy = {
  name: string;
  features: string[];
  audience?: string;
  note?: string;
};

export type PricingPlan = PlanCopy & {
  id: string;
  price: number;
  featured?: boolean;
};

type PlanPrice = { id: string; price: number; featured?: boolean };

export function buildPlans<T extends PlanPrice>(
  prices: readonly T[],
  copy: Record<T["id"], PlanCopy>,
): PricingPlan[] {
  return prices.map((plan) => ({
    ...copy[plan.id as T["id"]],
    id: plan.id,
    price: plan.price,
    featured: "featured" in plan ? plan.featured : false,
  }));
}

/** The plans for one product, priced from this file and worded from the dictionary. */
export function getPlans(slug: "crm" | "erp", dict: Dictionary): PricingPlan[] {
  return slug === "crm"
    ? buildPlans(crmPlanPrices, dict.product.pricing.crmPlans)
    : buildPlans(erpPlanPrices, dict.product.pricing.erpPlans);
}
