import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { flipInRtl } from "@/lib/utils";

type BreadcrumbsProps = {
  locale: Locale;
  /** Trail after "Home"; the last item is the current page. */
  items: { name: string; path: string }[];
  className?: string;
};

/** Visible breadcrumb trail; pair it with breadcrumbJsonLd() on the page. */
export function Breadcrumbs({ locale, items, className }: BreadcrumbsProps) {
  const dict = getDictionary(locale);
  const trail = [{ name: dict.common.home, path: "/" }, ...items];

  return (
    <nav aria-label={dict.common.breadcrumb} className={className}>
      <ol className="flex flex-wrap items-center justify-center gap-1.5 text-sm text-slate-500">
        {trail.map((item, index) => {
          const current = index === trail.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {current ? (
                <span aria-current="page" className="text-navy font-medium">
                  {item.name}
                </span>
              ) : (
                <>
                  <Link
                    href={localizePath(locale, item.path)}
                    className="hover:text-teal transition-colors"
                  >
                    {item.name}
                  </Link>
                  <ChevronRight
                    aria-hidden="true"
                    size={14}
                    className={flipInRtl}
                  />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
