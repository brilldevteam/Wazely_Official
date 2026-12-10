export const locales = ["en", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

type LocaleSettings = {
  /** Value for <html lang>, JSON-LD inLanguage and hreflang. */
  htmlLang: string;
  dir: "ltr" | "rtl";
  /** Open Graph locale. en_GB is kept on purpose for GCC business English. */
  ogLocale: string;
  /** Prefix added in front of every path; English lives at the root. */
  prefix: "" | "/ar";
  /** Native name, shown in the language switcher. */
  nativeName: string;
};

export const localeSettings: Record<Locale, LocaleSettings> = {
  en: {
    htmlLang: "en",
    dir: "ltr",
    ogLocale: "en_GB",
    prefix: "",
    nativeName: "English",
  },
  ar: {
    htmlLang: "ar",
    dir: "rtl",
    ogLocale: "ar_AR",
    prefix: "/ar",
    nativeName: "العربية",
  },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Turns a locale-neutral path ("/crm", "/#products") into the path for one
 * language ("/ar/crm", "/ar#products"). External URLs pass through untouched.
 */
export function localizePath(locale: Locale, path: string): string {
  if (/^[a-z]+:/i.test(path)) return path;
  const { prefix } = localeSettings[locale];
  if (!prefix) return path;
  if (path === "/") return prefix;
  if (path.startsWith("/#")) return `${prefix}${path.slice(1)}`;
  return `${prefix}${path}`;
}

/** Reads the locale and locale-neutral path from a URL pathname. */
export function splitLocaleFromPath(pathname: string): {
  locale: Locale;
  path: string;
} {
  for (const locale of locales) {
    const { prefix } = localeSettings[locale];
    if (!prefix) continue;
    if (pathname === prefix) return { locale, path: "/" };
    if (pathname.startsWith(`${prefix}/`)) {
      return { locale, path: pathname.slice(prefix.length) };
    }
  }
  return { locale: defaultLocale, path: pathname || "/" };
}

/** Replaces {name} placeholders in a dictionary string. */
export function format(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
