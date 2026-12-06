"use client";

import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { siteConfig } from "@/data/site";
import { format, localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn, flipInRtl } from "@/lib/utils";

// iqonic.tech's "Specialized solutions" slot (tabs, feature list, CTA banner)
// in the Clario visual style. The copy lives in the `home.solutions`
// dictionary; this list holds the product, images and links.
const solutions = [
  {
    id: "crm",
    product: "Wazely CRM",
    href: "/crm",
    image: "/screenshots/crm-shared-inbox.png",
    width: 1742,
    height: 903,
    bannerHref: siteConfig.demoUrl,
  },
  {
    id: "erp",
    product: "Wazely ERP",
    href: "/erp",
    image: "/screenshots/erp/quotations-and-invoices.png",
    width: 1920,
    height: 950,
    bannerHref: "#contact",
  },
  {
    id: "color",
    product: "Wazely Color",
    href: siteConfig.colorUrl,
    image: "/screenshots/color-hero-light.png",
    width: 1200,
    height: 630,
    bannerHref: siteConfig.colorUrl,
  },
] as const;

type HomeSolutionsProps = {
  locale: Locale;
  copy: Dictionary["home"]["solutions"];
};

export function HomeSolutions({ locale, copy }: HomeSolutionsProps) {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<HTMLDivElement>(null);

  // All three solutions are stacked on the page. The tab bar sticks under
  // the header and highlights whichever card is currently in view; clicking
  // a tab scrolls to that card.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const tabs = tabsRef.current?.getBoundingClientRect();
      const line = (tabs?.bottom ?? 0) + window.innerHeight * 0.25;
      let current = 0;
      solutions.forEach((solution, index) => {
        const el = document.getElementById(`solution-${solution.id}`);
        if (el && el.getBoundingClientRect().top <= line) current = index;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // On phones the tabs are one swipeable row; keep the active one visible.
  useEffect(() => {
    const bar = tabsRef.current;
    const tab = bar?.children[active] as HTMLElement | undefined;
    if (!bar || !tab || bar.scrollWidth <= bar.clientWidth) return;
    bar.scrollTo({
      left: tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  const goTo = (index: number) => {
    const el = document.getElementById(`solution-${solutions[index].id}`);
    if (!el) return;
    const tabsBottom = tabsRef.current?.getBoundingClientRect().bottom ?? 0;
    const top = el.getBoundingClientRect().top + window.scrollY - tabsBottom - 16;
    window.scrollTo({ top, behavior: "smooth" });
    setActive(index);
  };

  return (
    <section
      id="solutions"
      className="cl-section cl-solutions-section"
      aria-labelledby="solutions-heading"
    >
      <div className="page-shell">
        <div className="cl-heading">
          <p className="cl-eyebrow">{copy.eyebrow}</p>
          <h2 id="solutions-heading">{copy.heading}</h2>
          <p>{copy.copy}</p>
        </div>

        <div
          ref={tabsRef}
          className="cl-tabs cl-tabs-sticky"
          aria-label={copy.tabsLabel}
        >
          {solutions.map((solution, index) => (
            <button
              key={solution.id}
              type="button"
              aria-current={index === active ? "true" : undefined}
              aria-controls={`solution-${solution.id}`}
              className={cn("cl-tab", index === active && "is-active")}
              onClick={() => goTo(index)}
            >
              {copy.items[solution.id].tab}
            </button>
          ))}
        </div>

        {solutions.map((item) => {
          const text = copy.items[item.id];
          return (
            <div
              key={item.id}
              id={`solution-${item.id}`}
              className="cl-solution-group"
            >
              <article className={`cl-solution cl-tone-${item.id}`}>
                <div className="cl-solution-copy">
                  <p className="cl-product-eyebrow">{item.product}</p>
                  <h3>{text.title}</h3>
                  <p>{text.copy}</p>
                  <ul>
                    {text.features.map((feature) => (
                      <li key={feature}>
                        <Check size={15} strokeWidth={2.4} aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href={localizePath(locale, item.href)} className="cl-text-link">
                    {format(copy.knowMore, { product: item.product })}{" "}
                    <ArrowUpRight size={16} aria-hidden="true" className={flipInRtl} />
                  </Link>
                </div>
                <div className="cl-solution-visual">
                  <Image
                    src={item.image}
                    alt={format(copy.imageAlt, { product: item.product })}
                    width={item.width}
                    height={item.height}
                    sizes="(max-width: 960px) 90vw, 640px"
                  />
                </div>
              </article>

              <div className={`cl-banner cl-tone-${item.id}`}>
                <p>{text.banner}</p>
                <Link href={localizePath(locale, item.bannerHref)} className="cl-btn cl-btn-dark">
                  {text.bannerCta} <ArrowUpRight size={16} aria-hidden="true" className={flipInRtl} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
