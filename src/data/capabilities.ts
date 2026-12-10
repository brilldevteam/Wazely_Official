import {
  Blocks,
  CalendarDays,
  ContactRound,
  MessageSquareText,
  ShoppingBag,
  UsersRound,
} from "lucide-react";

/**
 * Icons for the Wazely CRM capability cards, in the same order as
 * dict.product.crm.capabilities.items (the wording lives in the dictionaries).
 */
export const crmCapabilityIcons = [
  ContactRound,
  MessageSquareText,
  UsersRound,
  CalendarDays,
  ShoppingBag,
  Blocks,
] as const;
