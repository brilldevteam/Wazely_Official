import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { flipInRtl } from "@/lib/utils";

type HomeHeroProps = {
  locale: Locale;
  copy: Dictionary["home"]["hero"];
};

// Centred hero (iqonic.tech layout): label, two-line headline, copy, buttons.
export function HomeHero({ locale, copy }: HomeHeroProps) {
  return (
    <section className="cl-hero cl-hero-centered" aria-labelledby="home-heading">
      <div className="page-shell cl-hero-frame">

        <div className="cl-hero-center">
          <p className="cl-badge">
            <span aria-hidden="true" /> {copy.badge}
          </p>
          <h1 id="home-heading">{copy.heading}</h1>
          <p className="cl-hero-sub">{copy.copy}</p>
          <div className="cl-hero-actions">
            <Link className="cl-btn cl-btn-dark" href={localizePath(locale, "#products")}>
              {copy.explore} <ArrowUpRight size={17} aria-hidden="true" className={flipInRtl} />
            </Link>
            <Link className="cl-btn cl-btn-light" href={localizePath(locale, "#contact")}>
              {copy.talk} <ArrowRight size={17} aria-hidden="true" className={flipInRtl} />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
