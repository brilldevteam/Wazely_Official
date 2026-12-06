import type { Metadata } from "next";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import Link from "next/link";

import { ContactForm } from "@/components/marketing/contact-form";
import { HomeFaq } from "@/components/marketing/home-faq";
import { HomeHero } from "@/components/marketing/home-hero";
import {
  HomeAi,
  HomeAudience,
  HomeCapabilities,
  HomeIntro,
  HomeProcess,
  HomeStory,
  HomeTrustStrip,
} from "@/components/marketing/home-products";
import { HomeSolutions } from "@/components/marketing/home-solutions";
import { JsonLd } from "@/components/seo/json-ld";
import { getFaqItems } from "@/data/faq";
import { getProducts } from "@/data/products";
import { localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import {
  absoluteUrl,
  createPageMetadata,
  faqJsonLd,
  graph,
  organizationId,
  webPageJsonLd,
} from "@/lib/seo";
import { flipInRtl } from "@/lib/utils";

export function homeMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  return createPageMetadata({
    locale,
    path: "/",
    title: dict.meta.siteTitle,
    description: dict.meta.siteDescription,
    absoluteTitle: true,
  });
}

// Section order follows iqonic.tech (hero, trust strip, intro, solution tabs,
// free tool, numbered capabilities, process, story, use cases, grouped FAQ,
// contact); the visual style follows the Dribbble "Clario" shot.
export function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { home } = dict;
  const products = getProducts(dict);
  const faqItems = getFaqItems(dict);
  const path = (value: string) => localizePath(locale, value);

  const jsonLd = graph(
    webPageJsonLd({
      locale,
      path: "/",
      name: dict.meta.siteTitle,
      description: dict.meta.siteDescription,
      extra: {
        about: { "@id": organizationId },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: products.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: product.name,
            url: product.href.startsWith("http")
              ? product.href
              : absoluteUrl(product.href, locale),
          })),
        },
      },
    }),
    faqJsonLd(faqItems),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="video-home cl-home">
        <HomeHero locale={locale} copy={home.hero} />
        <HomeTrustStrip copy={home.trust} />
        <HomeIntro locale={locale} copy={home.intro} products={products} />
        <HomeAi locale={locale} copy={home.ai} />
        <HomeSolutions locale={locale} copy={home.solutions} />
        <HomeCapabilities locale={locale} copy={home.capabilities} />
        <HomeProcess copy={home.process} />
        <HomeStory locale={locale} copy={home.story} />
        <HomeAudience copy={home.audience} />

        <HomeFaq
          copy={home.faq}
          knowledgeBaseHref={path("/knowledge-base")}
          contactHref={path("#contact")}
        />

        <section
          id="contact"
          className="hv-contact hv-space"
          aria-labelledby="contact-heading"
        >
          <div className="page-shell hv-contact-layout">
            <div className="hv-contact-copy">
              <p className="hv-section-kicker">{home.contact.eyebrow}</p>
              <h2 id="contact-heading">{home.contact.heading}</h2>
              <p className="hv-contact-intro">{home.contact.intro}</p>
              <div className="hv-contact-note">
                <span className="hv-contact-note-icon">
                  <MessageCircle size={23} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <p>{home.contact.note}</p>
              </div>
              <Link href={path("#products")} className="hv-contact-secondary">
                {home.contact.explore}{" "}
                <ArrowUpRight size={18} aria-hidden="true" className={flipInRtl} />
              </Link>
            </div>
            <div className="hv-contact-form-wrap">
              <div className="hv-contact-form-heading">
                <span>{home.contact.formEyebrow}</span>
                <h3>{home.contact.formTitle}</h3>
                <p>{home.contact.formCopy}</p>
              </div>
              <ContactForm locale={locale} />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
