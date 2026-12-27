import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Mic,
  Palette,
  Plus,
  MessagesSquare,
  ReceiptText,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Wallet,
  Workflow,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ScrollReveal } from "@/components/marketing/scroll-reveal";
import type { Product } from "@/data/products";
import { siteConfig } from "@/data/site";
import { format, localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { flipInRtl } from "@/lib/utils";

// Homepage sections that follow iqonic.tech's order, drawn in the Clario
// visual style. Every product claim comes from data already on the site.
// The copy lives in the `home` dictionary; each section takes its slice.

type HomeCopy = Dictionary["home"];

const integrations = [
  { name: "WhatsApp", slug: "whatsapp" },
  { name: "Facebook", slug: "facebook" },
  { name: "Instagram", slug: "instagram" },
  { name: "Telegram", slug: "telegram" },
  { name: "Google Sheets", slug: "googlesheets" },
  { name: "Shopify", slug: "shopify" },
] as const;

/* Trust strip (iqonic: ratings + client logos; Wazely: integrations). */
export function HomeTrustStrip({ copy }: { copy: HomeCopy["trust"] }) {
  return (
    <section className="cl-strip" aria-label={copy.label}>
      <div className="page-shell">
        <p>{copy.label}</p>
        <ul>
          {integrations.map((item) => (
            <li key={item.slug}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://cdn.simpleicons.org/${item.slug}/8b8899`}
                alt=""
                width={22}
                height={22}
                loading="lazy"
              />
              {item.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type HomeIntroProps = {
  locale: Locale;
  copy: HomeCopy["intro"];
  products: readonly Product[];
};

/* Intro statement (iqonic: "Your AI-enabled tech partner"). */
export function HomeIntro({ locale, copy, products }: HomeIntroProps) {
  return (
    <section id="about" className="cl-intro" aria-labelledby="intro-heading">
      <div className="page-shell">
        <ScrollReveal className="cl-heading cl-intro-inner">
          <p className="cl-eyebrow">{copy.eyebrow}</p>
          <h2 id="intro-heading">{copy.heading}</h2>
        </ScrollReveal>
        <div id="products" className="cl-family">
          {products.map((product) => (
            <ScrollReveal key={product.slug} className="cl-family-card">
              <Link href={localizePath(locale, product.href)} className="cl-family-link">
                <div className="cl-family-shot">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    width={product.imageWidth}
                    height={product.imageHeight}
                    sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 24vw"
                  />
                </div>
                <div className="cl-family-body">
                  <div className="cl-family-title">
                    <h3>{product.name}</h3>
                    {product.tier ? (
                    <span
                      className={
                        product.tier === "Free" ? "cl-tier cl-tier-free" : "cl-tier"
                      }
                    >
                      {copy.tiers[product.tier]}
                    </span>
                    ) : null}
                  </div>
                  <p className="cl-family-category">{product.category}</p>
                  <p>{copy.summaries[product.slug]}</p>
                  <span className="cl-family-cta">
                    {product.cta} <ArrowUpRight size={15} aria-hidden="true" className={flipInRtl} />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
          <ScrollReveal className="cl-family-card cl-family-next">
            <div className="cl-family-body">
              <span className="cl-feature-icon">
                <Plus size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3>{copy.next.title}</h3>
              <p>{copy.next.copy}</p>
              <Link href={localizePath(locale, "#contact")} className="cl-text-link">
                {copy.next.cta} <ArrowUpRight size={15} aria-hidden="true" className={flipInRtl} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}


/* AI approach (iqonic: "Our AI-first delivery model"). Features from the
   site's own pricing and product data; the ERP has no AI claims. */
/* Icons in the same order as `home.ai.features`. */
const aiIcons = [Bot, BrainCircuit, Mic, Palette] as const;

export function HomeAi({ locale, copy }: { locale: Locale; copy: HomeCopy["ai"] }) {
  return (
    <section id="ai" className="cl-section cl-ai-section" aria-labelledby="ai-heading">
      <div className="page-shell cl-ai">
        <ScrollReveal className="cl-ai-intro">
          <p className="cl-eyebrow">{copy.eyebrow}</p>
          <h2 id="ai-heading">{copy.heading}</h2>
          <p>{copy.copy}</p>
          <Link href={localizePath(locale, "#contact")} className="cl-text-link">
            {copy.cta}{" "}
            <ArrowUpRight size={15} aria-hidden="true" className={flipInRtl} />
          </Link>
        </ScrollReveal>
        <div className="cl-ai-grid">
          {copy.features.map(({ product, title, copy: text }, index) => {
            const Icon = aiIcons[index % aiIcons.length];
            return (
              <ScrollReveal key={title} className="cl-ai-card">
                <div className="cl-ai-card-top">
                  <span className="cl-feature-icon">
                    <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="cl-cap-tag">{product}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* Free tool band (iqonic: free cost calculator). */
export function HomeFreeTool() {
  return (
    <section className="cl-tool-section" aria-labelledby="free-tool-heading">
      <div className="page-shell">
        <ScrollReveal className="cl-tool">
          <div className="cl-tool-copy">
            <p className="cl-chip cl-chip-violet">
              <Sparkles size={13} aria-hidden="true" /> Free tool
            </p>
            <h2 id="free-tool-heading">
              Build your brand color palette with AI, for free
            </h2>
            <p>
              Describe your brand and Wazely Color suggests a palette, checks
              WCAG contrast, and exports it to CSS, Tailwind or Figma.
            </p>
            <Link href={siteConfig.colorUrl} className="cl-btn cl-btn-dark">
              Open Wazely Color <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="cl-tool-visual" aria-hidden="true">
            <Image
              src="/screenshots/color-hero-light.png"
              alt=""
              width={1200}
              height={630}
              sizes="(max-width: 960px) 90vw, 560px"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* Numbered cards + CTA (iqonic: services 01-06 + "Let's build"). */
/* Icons and links in the same order as `home.capabilities.items`. */
const capabilityLinks = [
  { icon: MessagesSquare, href: "/crm" },
  { icon: Send, href: "/crm" },
  { icon: Workflow, href: "/crm" },
  { icon: ReceiptText, href: "/erp" },
  { icon: Wallet, href: "/erp" },
  { icon: ShieldCheck, href: "/knowledge-base" },
] as const;

export function HomeCapabilities({
  locale,
  copy,
}: {
  locale: Locale;
  copy: HomeCopy["capabilities"];
}) {
  return (
    <section id="capabilities" className="cl-section" aria-labelledby="capabilities-heading">
      <div className="page-shell">
        <ScrollReveal className="cl-heading">
          <p className="cl-eyebrow">{copy.eyebrow}</p>
          <h2 id="capabilities-heading">{copy.heading}</h2>
          <p>{copy.copy}</p>
        </ScrollReveal>
        <div className="cl-cap-grid">
          {copy.items.map(({ tag, title, copy: text }, index) => {
            const { icon: Icon, href } = capabilityLinks[index % capabilityLinks.length];
            return (
              <ScrollReveal key={title} className="cl-cap">
                <div className="cl-cap-top">
                  <span className="cl-cap-num">{String(index + 1).padStart(2, "0")}</span>
                  <span className="cl-cap-tag">{tag}</span>
                </div>
                <span className="cl-feature-icon">
                  <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link href={localizePath(locale, href)} className="cl-text-link">
                  {format(copy.learnMore, { title })} <ArrowUpRight size={15} aria-hidden="true" className={flipInRtl} />
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
        <div className="cl-banner cl-tone-color">
          <p>{copy.banner}</p>
          <Link href={localizePath(locale, "#contact")} className="cl-btn cl-btn-dark">
            {copy.bannerCta} <ArrowUpRight size={16} aria-hidden="true" className={flipInRtl} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* Step-by-step model (iqonic: "Our AI-first delivery model"):
   how working with Wazely goes, for any product in the family. */
export function HomeProcess({ copy }: { copy: HomeCopy["process"] }) {
  return (
    <section id="how-it-works" className="cl-section cl-process-section" aria-labelledby="process-heading">
      <div className="page-shell">
        <ScrollReveal className="cl-heading">
          <p className="cl-eyebrow">{copy.eyebrow}</p>
          <h2 id="process-heading">{copy.heading}</h2>
          <p>{copy.copy}</p>
        </ScrollReveal>
        <ol className="cl-process">
          {copy.steps.map((step, index) => (
            <li key={step.title}>
              <span className="cl-process-step">
                {format(copy.stepLabel, { number: index + 1 })}
              </span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* Story block + CTA (iqonic: "Listen..." founder story). */
export function HomeStory({ locale, copy }: { locale: Locale; copy: HomeCopy["story"] }) {
  return (
    <section className="cl-section cl-story-section" aria-labelledby="story-heading">
      <div className="page-shell cl-story">
        <ScrollReveal className="cl-story-copy">
          <p className="cl-eyebrow">{copy.eyebrow}</p>
          <h2 id="story-heading">{copy.heading}</h2>
          <p>{copy.copy}</p>
          <div className="cl-story-actions">
            <Link href={localizePath(locale, "#contact")} className="cl-btn cl-btn-dark">
              {copy.primary} <ArrowUpRight size={16} aria-hidden="true" className={flipInRtl} />
            </Link>
            <Link href={siteConfig.demoUrl} className="cl-text-link">
              {copy.secondary} <ArrowUpRight size={15} aria-hidden="true" className={flipInRtl} />
            </Link>
          </div>
        </ScrollReveal>
        <ScrollReveal className="cl-story-visual">
          <p className="cl-story-label" aria-hidden="true">
            {copy.chatLabel}
          </p>
          <ul aria-label={copy.listLabel}>
            {copy.questions.map((q) => (
              <li key={q.name}>
                <span className="cl-avatar" aria-hidden="true">{q.initials}</span>
                <div>
                  <strong>{q.name}</strong>
                  <p>{q.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="cl-story-answer">
            <span className="cl-story-logo" aria-hidden="true">W</span>
            <p>{copy.answer}</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* Who it's for (iqonic: case studies; Wazely has no clients to show yet). */
/* Icons in the same order as `home.audience.items`. */
const audienceIcons = [ShoppingBag, Wrench, Truck] as const;

export function HomeAudience({ copy }: { copy: HomeCopy["audience"] }) {
  return (
    <section className="cl-section cl-audience-section" aria-labelledby="audience-heading">
      <div className="page-shell">
        <ScrollReveal className="cl-heading">
          <p className="cl-eyebrow">{copy.eyebrow}</p>
          <h2 id="audience-heading">{copy.heading}</h2>
        </ScrollReveal>
        <div className="cl-audience">
          {copy.items.map(({ title, copy: text, tags }, index) => {
            const Icon = audienceIcons[index % audienceIcons.length];
            return (
              <ScrollReveal key={title} className="cl-audience-card">
                <span className="cl-feature-icon">
                  <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
                <div className="cl-audience-tags">
                  {tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
