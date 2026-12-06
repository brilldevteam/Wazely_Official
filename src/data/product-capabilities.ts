import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BookOpenCheck,
  Boxes,
  Building2,
  FileText,
  RefreshCw,
} from "lucide-react";

/**
 * Icons for the Wazely ERP capability cards, in the same order as
 * dict.product.erp.capabilities.items (the wording lives in the dictionaries).
 */
export const erpCapabilityIcons = [
  Building2,
  Boxes,
  FileText,
  RefreshCw,
  BookOpenCheck,
  BarChart3,
] as const;

/** Pairs dictionary capability copy with its icon, by position. */
export function withIcons(
  items: readonly { title: string; description: string }[],
  icons: readonly LucideIcon[],
) {
  return items.map((item, index) => ({ ...item, icon: icons[index] }));
}
