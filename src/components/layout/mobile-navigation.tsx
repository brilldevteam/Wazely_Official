"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import type { HeaderNavigation } from "@/data/navigation";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { flipInRtl } from "@/lib/utils";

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
        <Dialog.Content className="theme-sheet data-[state=closed]:animate-slide-out data-[state=open]:animate-slide-in fixed inset-y-0 inset-e-0 z-50 flex w-[min(92vw,390px)] flex-col bg-white p-6 shadow-2xl outline-none">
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
            <Link
              href={navigation.productsHref}
              onClick={() => setOpen(false)}
              className="text-teal flex min-h-11 items-center text-xs font-semibold tracking-[.14em] uppercase"
            >
              {labels.products}
            </Link>
            {navigation.products.map((product) => (
              <Link
                key={product.href}
                href={product.href}
                onClick={() => setOpen(false)}
                className="text-navy hover:text-teal flex min-h-13 items-center justify-between gap-3 border-b border-slate-200 ps-4 text-lg font-medium transition-colors focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <span>{product.label}</span>
                <span
                  className={
                    product.tier === "pro"
                      ? "rounded-full bg-slate-900 px-2.5 py-1 text-[10px] font-semibold text-white dark:bg-white dark:text-slate-900"
                      : "rounded-full bg-teal-50 px-2.5 py-1 text-[10px] font-semibold text-teal-700 dark:bg-teal-900 dark:text-teal-200"
                  }
                >
                  {product.tierLabel}
                </span>
              </Link>
            ))}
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
            className="mt-auto w-full"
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
