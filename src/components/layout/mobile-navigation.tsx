"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, ChevronDown, Menu, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";

import type { HeaderNavigation } from "@/data/navigation";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import {
  accentClasses,
  catalogIcons,
  ProductBadges,
} from "@/components/layout/product-menu";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { cn, flipInRtl } from "@/lib/utils";

type MobileNavigationProps = {
  locale: Locale;
  navigation: HeaderNavigation;
  labels: {
    openMenu: string;
    closeMenu: string;
    title: string;
    description: string;
    navLabel: string;
    products: string;
    viewAllProducts: string;
    comingSoon: string;
    moreOnTheWay: string;
    knowledgeBase: string;
    talkToTeam: string;
  };
  languageSwitch: {
    targetLocale: Locale;
    label: string;
    ariaLabel: string;
  };
};

export function MobileNavigation({
  navigation,
  labels,
  languageSwitch,
}: MobileNavigationProps) {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const productsPanelId = useId();

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label={labels.openMenu}
          data-menu-trigger=""
        >
          <Menu aria-hidden="true" size={22} />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="bg-navy/35 data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in fixed inset-0 z-50 backdrop-blur-sm" />
        <Dialog.Content className="theme-sheet data-[state=closed]:animate-slide-out data-[state=open]:animate-slide-in fixed inset-y-0 inset-e-0 z-50 flex w-[min(92vw,390px)] flex-col overflow-y-auto bg-white p-6 shadow-2xl outline-none">
          <div className="flex items-center justify-between">
            <Dialog.Title className="text-navy text-lg font-semibold">
              {labels.title}
            </Dialog.Title>
            <div className="flex items-center gap-1">
              <LanguageSwitcher
                targetLocale={languageSwitch.targetLocale}
                label={languageSwitch.label}
                ariaLabel={languageSwitch.ariaLabel}
                onSelect={() => setOpen(false)}
                className="min-h-11 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white"
              />
              <Dialog.Close asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={labels.closeMenu}
                >
                  <X aria-hidden="true" size={22} />
                </Button>
              </Dialog.Close>
            </div>
          </div>
          <Dialog.Description className="sr-only">
            {labels.description}
          </Dialog.Description>
          <nav aria-label={labels.navLabel} className="mt-8 flex flex-col">
            <button
              type="button"
              aria-expanded={productsOpen}
              aria-controls={productsPanelId}
              onClick={() => setProductsOpen((value) => !value)}
              className="text-navy hover:text-teal flex min-h-13 w-full items-center justify-between gap-3 border-b border-slate-200 text-lg font-medium transition-colors focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <span>{labels.products}</span>
              <ChevronDown
                aria-hidden="true"
                size={20}
                className={cn(
                  "transition-transform",
                  productsOpen && "rotate-180",
                )}
              />
            </button>
            <div id={productsPanelId} hidden={!productsOpen} className="pb-2">
              {navigation.productCategories.map((category) => {
                const items = navigation.products.filter(
                  (product) => product.category === category.key,
                );
                if (items.length === 0) return null;
                return (
                  <div key={category.key} role="group" aria-label={category.label}>
                    <p className="text-teal pt-4 pb-1 text-xs font-semibold tracking-[.14em] uppercase">
                      {category.label}
                    </p>
                    {items.map((product) => {
                      const Icon = catalogIcons[product.icon];
                      return (
                        <Link
                          key={product.key}
                          href={product.href}
                          {...(product.external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                          onClick={() => setOpen(false)}
                          className="flex min-h-14 items-center gap-3 rounded-xl py-2 transition-colors focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:outline-none"
                        >
                          <span
                            className={cn(
                              "flex size-10 shrink-0 items-center justify-center rounded-xl",
                              accentClasses[product.accent],
                            )}
                          >
                            <Icon aria-hidden="true" size={20} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="text-navy flex flex-wrap items-center gap-2 text-base font-semibold">
                              {product.label}
                              <ProductBadges product={product} />
                            </span>
                            <span className="mt-0.5 block text-[13px] leading-5 text-slate-500 dark:text-slate-300">
                              {product.description}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                );
              })}
              <div className="mt-3 flex items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-3 dark:border-white/20 dark:bg-white/5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-slate-200/70 text-slate-500 dark:bg-white/10 dark:text-slate-300">
                  <Sparkles aria-hidden="true" size={20} />
                </span>
                <span className="min-w-0">
                  <span className="text-navy block text-base font-semibold">
                    {labels.comingSoon}
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-5 text-slate-500 dark:text-slate-300">
                    {labels.moreOnTheWay}
                  </span>
                </span>
              </div>
              <Link
                href={navigation.productsHref}
                onClick={() => setOpen(false)}
                className="text-teal mt-2 flex min-h-11 items-center gap-1.5 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none"
              >
                {labels.viewAllProducts}
                <ArrowUpRight aria-hidden="true" size={15} className={flipInRtl} />
              </Link>
            </div>
            {navigation.pages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                onClick={() => setOpen(false)}
                className="text-navy hover:text-teal flex min-h-13 items-center border-b border-slate-200 text-lg font-medium transition-colors focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {page.label}
              </Link>
            ))}
            <Link
              href={navigation.knowledgeBaseHref}
              onClick={() => setOpen(false)}
              className="text-teal mt-6 flex min-h-11 items-center text-xs font-semibold tracking-[.14em] uppercase"
            >
              {labels.knowledgeBase}
            </Link>
            {navigation.knowledgeBases.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="text-navy hover:text-teal flex min-h-13 items-center border-b border-slate-200 ps-4 text-lg font-medium transition-colors focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Button
            asChild
            variant="gradient"
            size="lg"
            className="mt-auto w-full shrink-0"
          >
            <Link href={navigation.contactHref} onClick={() => setOpen(false)}>
              {labels.talkToTeam}{" "}
              <ArrowUpRight
                aria-hidden="true"
                size={17}
                className={flipInRtl}
              />
            </Link>
          </Button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
