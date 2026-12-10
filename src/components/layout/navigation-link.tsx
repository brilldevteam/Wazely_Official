"use client";

import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";

import type { NavigationItem } from "@/data/navigation";
import { localizePath, type Locale } from "@/i18n/config";

type NavigationLinkProps = {
  item: NavigationItem;
  locale: Locale;
  className: string;
  onSelect?: () => void;
};

export function NavigationLink({
  item,
  locale,
  className,
  onSelect,
}: NavigationLinkProps) {
  const pathname = usePathname();
  const isHomepage = pathname === localizePath(locale, "/");
  const sectionId = item.sectionId;
  // On the homepage the link scrolls in place; elsewhere it points at the
  // section on the homepage of the same language ("/#about", "/ar#about").
  const href = isHomepage
    ? `#${sectionId}`
    : localizePath(locale, `/#${sectionId}`);

  function handleSectionClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!isHomepage) {
      onSelect?.();
      return;
    }

    event.preventDefault();
    onSelect?.();
    window.history.replaceState(null, "", `#${sectionId}`);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "auto"
            : "smooth",
          block: "start",
        });
      });
    });
  }

  return (
    <a href={href} className={className} onClick={handleSectionClick}>
      {item.label}
    </a>
  );
}
