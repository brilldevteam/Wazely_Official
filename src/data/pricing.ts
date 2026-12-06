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
