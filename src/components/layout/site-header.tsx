import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { BrandLogo } from "@/components/layout/brand-logo";
import { KnowledgeBaseMenu } from "@/components/layout/knowledge-base-menu";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { ProductMenu } from "@/components/layout/product-menu";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { getHeaderNavigation } from "@/data/navigation";
import { localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { flipInRtl } from "@/lib/utils";

const navLinkClass =
  "whitespace-nowrap hover:text-navy rounded-full px-3 py-2 text-[13px] font-medium text-slate-600 transition-colors hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none";

export function SiteHeader({ locale }: { locale: Locale }) {
  const { common, layout } = getDictionary(locale);
  const navigation = getHeaderNavigation(locale);
  const [pricing, blog, about, contact] = navigation.pages;
  const targetLocale: Locale = locale === "ar" ? "en" : "ar";
  const languageSwitch = {
    targetLocale,
    label: common.switchLanguage,
    ariaLabel: common.switchLanguageLabel,
  };

  return (
    <header className="site-header sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="page-shell flex h-18 items-center justify-between gap-2 sm:gap-6">
        <Link
          href={localizePath(locale, "/")}
          aria-label={common.homeLabel}
          className="shrink-0 rounded-sm focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-4 focus-visible:outline-none"
        >
          <BrandLogo preload />
        </Link>
        <nav
          aria-label={layout.header.primaryNav}
          className="hidden items-center gap-0.5 lg:flex"
        >
          <ProductMenu
            products={navigation.products}
            categories={navigation.productCategories}
            viewAllHref={navigation.productsHref}
            labels={layout.productMenu}
          />
          <Link href={pricing.href} className={navLinkClass}>
            {pricing.label}
          </Link>
          <KnowledgeBaseMenu
            knowledgeBases={navigation.knowledgeBases}
            viewAllHref={navigation.knowledgeBaseHref}
            labels={layout.knowledgeBaseMenu}
          />
          <Link href={blog.href} className={navLinkClass}>
            {blog.label}
          </Link>
          <Link href={about.href} className={navLinkClass}>
            {about.label}
          </Link>
          <Link href={contact.href} className={navLinkClass}>
            {contact.label}
          </Link>
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <LanguageSwitcher
            {...languageSwitch}
            className="wh-theme-toggle inline-flex min-h-11 max-[359px]:hidden"
          />
          <ThemeToggle
            className="wh-theme-toggle hidden lg:inline-flex"
            label={layout.header.toggleTheme}
          />
          {/* From xl only: at 1024px the full nav plus this button overflows. */}
          <div className="hidden items-center xl:flex">
            <Link className="wh-header-primary" href={navigation.contactHref}>
              {layout.header.talkToTeam}{" "}
              <ArrowUpRight
                aria-hidden="true"
                size={17}
                className={flipInRtl}
              />
            </Link>
          </div>
          <ThemeToggle
            className="wh-theme-toggle inline-flex lg:hidden"
            label={layout.header.toggleTheme}
          />
          <MobileNavigation
            locale={locale}
            navigation={navigation}
            labels={{ ...layout.mobile, talkToTeam: layout.header.talkToTeam }}
            languageSwitch={languageSwitch}
          />
        </div>
      </div>
    </header>
  );
}
