import type { Locale } from "@/i18n/config";
import ar from "@/i18n/dictionaries/ar";
import en, { type Dictionary } from "@/i18n/dictionaries/en";

const dictionaries: Record<Locale, Dictionary> = { en, ar };

export type { Dictionary };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** "6 December 2026" / "٦ ديسمبر ٢٠٢٦" style date for "Last updated" labels. */
export function formatDate(locale: Locale, isoDate: string): string {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-QA" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
    numberingSystem: "latn",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
