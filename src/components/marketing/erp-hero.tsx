import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { AnimatedHeroHeading } from "@/components/marketing/animated-hero-heading";
import { ErpHeroAssembly } from "@/components/marketing/erp-hero-assembly";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { flipInRtl } from "@/lib/utils";

export function ErpHero({ locale }: { locale: Locale }) {
  const { labels, erp } = getDictionary(locale).product;
  const { hero } = erp;

  return (
    <section className="hero-surface overflow-hidden pt-16 pb-18 sm:pt-22 sm:pb-24 lg:pt-26 lg:pb-30">
      <div className="page-shell text-center">
        <p className="eyebrow justify-center">Wazely ERP</p>
        <AnimatedHeroHeading
          text={hero.heading}
          gradientWord={hero.gradientWord}
          breakBeforeWord={hero.breakBeforeWord}
          splitCharacters={locale !== "ar"}
        />
        <p className="hero-copy-reveal mx-auto mt-7 max-w-4xl text-[clamp(1.05rem,2vw,1.25rem)] leading-8 text-balance text-slate-600">
          {hero.copy}
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild variant="gradient" size="lg">
            <Link href={siteConfig.erpUrl}>
              {hero.primary}{" "}
              <ArrowUpRight
                aria-hidden="true"
                size={18}
                className={flipInRtl}
              />
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="#wazely-erp">
              {labels.seeWhatItCanDo} <ArrowDown aria-hidden="true" size={17} />
            </Link>
          </Button>
        </div>
        <ErpHeroAssembly imageAlt={hero.imageAlt} />
      </div>
    </section>
  );
}
