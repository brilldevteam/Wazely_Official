"use client";

import { Languages } from "lucide-react";
import { usePathname } from "next/navigation";

import {
  localeSettings,
  localizePath,
  splitLocaleFromPath,
  type Locale,
} from "@/i18n/config";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  targetLocale: Locale;
  label: string;
  ariaLabel: string;
  className?: string;
  onSelect?: () => void;
};

/**
 * A plain <a href> to the same page in the other language (handoff A1): no
 * JavaScript-only toggle and no automatic redirect by IP or browser language.
 * The href is rendered on the server, so crawlers can follow it.
 */
export function LanguageSwitcher({
  targetLocale,
  label,
  ariaLabel,
  className,
  onSelect,
}: LanguageSwitcherProps) {
  const pathname = usePathname();
  const { path } = splitLocaleFromPath(pathname ?? "/");
  // Blog articles are written per language and slugs differ, so the same slug
  // may not exist in the other language. Send visitors to that language's blog
  // index; an article links to its own translation when one exists.
  const switchPath = path.startsWith("/blog/") ? "/blog" : path;
  const href = localizePath(targetLocale, switchPath);
  const { htmlLang } = localeSettings[targetLocale];

  return (
    <a
      href={href}
      hrefLang={htmlLang}
      lang={htmlLang}
      aria-label={ariaLabel}
      onClick={onSelect}
      className={cn(
        "hover:text-navy inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[13px] font-semibold text-slate-600 transition-colors hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none",
        className,
      )}
    >
      <Languages aria-hidden="true" size={16} />
      {label}
    </a>
  );
}
