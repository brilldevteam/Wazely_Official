import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { BrandLogo } from "@/components/layout/brand-logo";
import { getFooterNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { format, localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { flipInRtl } from "@/lib/utils";

const linkClassName =
  "hover:text-teal text-sm text-slate-600 transition-colors focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none";

export function SiteFooter({ locale }: { locale: Locale }) {
  const { common, layout } = getDictionary(locale);
  const { footer } = layout;
  const { groups, legal } = getFooterNavigation(locale);

  return (
    <footer className="site-footer border-t border-slate-200 bg-white py-14 sm:py-18">
      <div className="page-shell">
        <div className="wz-footer-cta">
          <div>
            <p className="wz-footer-cta-kicker">{footer.ctaKicker}</p>
            <h2>{footer.ctaHeading}</h2>
          </div>
          <div className="wz-footer-cta-actions">
            <Link
              href={localizePath(locale, "/#contact")}
              className="hv-pill hv-pill-outline"
            >
              {footer.getInTouch}
            </Link>
            <Link href={siteConfig.demoUrl} className="hv-pill hv-pill-dark">
              {common.tryDemo}{" "}
              <ArrowUpRight
                aria-hidden="true"
                size={17}
                className={flipInRtl}
              />
            </Link>
          </div>
        </div>
      </div>
      <div className="page-shell grid gap-12 lg:grid-cols-[1fr_2.6fr]">
        <div className="max-w-sm">
          <BrandLogo />
          <p className="mt-5 text-sm leading-6 text-slate-600">
            {footer.blurb}
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            {Object.entries(siteConfig.socialLinks).map(([network, href]) => (
              <Link
                key={network}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal rounded-sm text-sm font-semibold text-slate-600 capitalize transition-colors focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none"
              >
                {footer.social[network as keyof typeof footer.social] ??
                  network}
              </Link>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 xl:grid-cols-5">
          {groups.map((group) => (
            <div key={group.key}>
              <h2 className="text-navy text-sm font-semibold">{group.title}</h2>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => {
                  const external =
                    link.href.startsWith("http") &&
                    link.href !== siteConfig.colorUrl;
                  return (
                    <li key={link.label}>
                      <Link
                        className={linkClassName}
                        href={link.href}
                        {...(external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="page-shell mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500">
        <span>
          {format(footer.copyright, { year: new Date().getFullYear() })}
        </span>
        <nav
          aria-label={footer.legalNav}
          className="flex flex-wrap gap-x-5 gap-y-2"
        >
          {legal.map((link) => (
            <Link key={link.href} href={link.href} className={linkClassName}>
              {link.label}
            </Link>
          ))}
        </nav>
        <span>
          {format(footer.serving, { markets: common.countries.join(" · ") })}
        </span>
      </div>
    </footer>
  );
}
