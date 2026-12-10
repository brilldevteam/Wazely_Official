"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";

import { useHoverMenu } from "@/components/layout/use-hover-menu";
import { cn, flipInRtl } from "@/lib/utils";

type MegaMenuProps = {
  trigger: string;
  children: ReactNode;
};

/**
 * A header dropdown built on <details>: opens on hover with a mouse, on
 * click/tap otherwise, and closes on Escape, outside click or navigation.
 * The panel spans the full header width (the sticky header is its
 * containing block) with the content inside the page container.
 */
export function MegaMenu({ trigger, children }: MegaMenuProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  const hover = useHoverMenu(detailsRef);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    detailsRef.current?.removeAttribute("open");
  }, [pathname]);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      const menu = detailsRef.current;
      if (!menu?.open || menu.contains(event.target as Node)) return;
      menu.removeAttribute("open");
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape" || !detailsRef.current?.open) return;
      detailsRef.current.removeAttribute("open");
      detailsRef.current.querySelector("summary")?.focus();
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Close after any link in the panel is chosen.
  function handlePanelClick(event: MouseEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("a")) {
      detailsRef.current?.removeAttribute("open");
    }
  }

  // ArrowDown on the trigger opens the panel and moves focus into it.
  function handleSummaryKeyDown(event: ReactKeyboardEvent<HTMLElement>) {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();
    const menu = detailsRef.current;
    if (!menu) return;
    menu.open = true;
    menu
      .querySelector<HTMLElement>("input, button, a[href]")
      ?.focus({ preventScroll: true });
  }

  return (
    <details
      ref={detailsRef}
      className="group"
      onToggle={(event) => setExpanded(event.currentTarget.open)}
      onPointerEnter={hover.onPointerEnter}
      onPointerLeave={hover.onPointerLeave}
    >
      <summary
        aria-expanded={expanded}
        onClick={hover.onSummaryClick}
        onKeyDown={handleSummaryKeyDown}
        className="hover:text-navy flex cursor-pointer list-none items-center gap-1 rounded-full px-3 py-2 text-[13px] font-medium whitespace-nowrap text-slate-600 transition-colors group-open:bg-slate-100 hover:bg-slate-100 dark:group-open:bg-white/10 dark:hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none"
      >
        {trigger}
        <ChevronDown
          aria-hidden="true"
          size={14}
          className="transition-transform group-open:rotate-180"
        />
      </summary>
      <div
        onClick={handlePanelClick}
        className="mega-menu absolute inset-x-0 top-full border-t border-b border-slate-200 bg-white shadow-[0_30px_60px_-30px_rgba(15,29,53,.35)] dark:border-white/10 dark:bg-[#1d1729]"
      >
        <div className="mx-auto w-[min(100%-2rem,1360px)] py-7 whitespace-normal md:w-[min(100%-3rem,1360px)]">{children}</div>
      </div>
    </details>
  );
}

type MegaMenuCardProps = {
  href: string;
  external?: boolean;
  image: { src: string; width: number; height: number; alt: string };
  /** Background behind the screenshot. */
  tint: string;
  title: string;
  badge?: { label: string; tone: "dark" | "green" };
  description: string;
  action: string;
};

/** One image card inside a mega menu. */
export function MegaMenuCard({
  href,
  external,
  image,
  tint,
  title,
  badge,
  description,
  action,
}: MegaMenuCardProps) {
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="mega-card group/card flex flex-col rounded-2xl p-2 transition-colors hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none dark:hover:bg-white/5"
    >
      {/* Product screenshots show left-to-right app UI in both languages. */}
      <span
        dir="ltr"
        className="relative block aspect-[16/9] overflow-hidden rounded-xl"
        style={{ background: tint }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1280px) 560px, 40vw"
          // The panel is hidden until opened; fetch early at low priority so
          // the first open never shows empty cards.
          loading="eager"
          fetchPriority="low"
          className="absolute top-5 left-5 w-[125%] max-w-none rounded-tl-lg shadow-[0_12px_32px_-12px_rgba(15,29,53,.35)] transition-transform duration-500 group-hover/card:-translate-y-1"
        />
      </span>
      <span className="mt-4 flex items-center gap-2 px-2">
        <span className="text-[15px] font-semibold text-slate-900 dark:text-white">
          {title}
        </span>
        {badge ? (
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-semibold",
              badge.tone === "dark"
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                : "bg-[#e2f4e6] text-[#1a8d4b] dark:bg-[#1f3a2a] dark:text-[#b8dcbf]",
            )}
          >
            {badge.label}
          </span>
        ) : null}
      </span>
      <span className="mt-1.5 block px-2 text-[13px] leading-6 text-slate-500 dark:text-slate-300">
        {description}
      </span>
      <span className="mt-3 inline-flex items-center gap-1.5 px-2 pb-1 text-[13px] font-semibold text-[#1a8d4b] dark:text-[#b8dcbf]">
        {action}
        <ArrowUpRight
          aria-hidden="true"
          size={15}
          className={cn(
            "transition-transform group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5",
            flipInRtl,
          )}
        />
      </span>
    </Link>
  );
}

type MegaMenuAsideProps = {
  title: string;
  intro: string;
  links: { href: string; label: string }[];
  note?: string;
};

/** The text column beside the cards: a short intro and a few links. */
export function MegaMenuAside({
  title,
  intro,
  links,
  note,
}: MegaMenuAsideProps) {
  return (
    <div className="flex flex-col rounded-2xl bg-[#f6f8f6] p-6 dark:bg-white/5">
      <p className="text-[11px] font-semibold tracking-[.13em] text-[#32ab60] uppercase">
        {title}
      </p>
      <p className="mt-3 text-[14px] leading-6 text-slate-600 dark:text-slate-300">
        {intro}
      </p>
      <ul className="mt-5 grid gap-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group/link flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[14px] font-semibold text-slate-900 transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none dark:text-white dark:hover:bg-white/10"
            >
              {/* Own color: a global dark-mode rule recolors header nav links. */}
              <span className="text-slate-900 dark:text-white">
                {link.label}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                size={15}
                className={cn("text-[#1a8d4b] dark:text-[#b8dcbf]", flipInRtl)}
              />
            </Link>
          </li>
        ))}
      </ul>
      {note ? (
        <p className="mt-auto border-t border-slate-200 pt-4 text-[12px] leading-5 text-slate-500 dark:border-white/10 dark:text-slate-400">
          {note}
        </p>
      ) : null}
    </div>
  );
}
