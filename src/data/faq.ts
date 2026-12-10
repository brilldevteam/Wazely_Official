import { getDictionary, type Dictionary } from "@/i18n/dictionaries";

/** One homepage FAQ entry. The copy lives in the `home.faq` dictionary. */
export type FaqItem = Dictionary["home"]["faq"]["items"][number];

/** The homepage FAQ in the dictionary's language. */
export function getFaqItems(dict: Dictionary): readonly FaqItem[] {
  return dict.home.faq.items;
}

/**
 * English FAQ, kept for older components that are not localized yet
 * (faq-section.tsx). New code should call getFaqItems(dict).
 */
export const faqItems: readonly FaqItem[] = getFaqItems(getDictionary("en"));
