"use client";

import { ArrowUpRight, BookOpen, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import type { Dictionary } from "@/i18n/dictionaries";
import { cn, flipInRtl } from "@/lib/utils";

type HomeFaqProps = {
  copy: Dictionary["home"]["faq"];
  /** Localized links (from localizePath on the server). */
  knowledgeBaseHref: string;
  contactHref: string;
};

export function HomeFaq({ copy, knowledgeBaseHref, contactHref }: HomeFaqProps) {
  const faqItems = copy.items;
  const categories = Array.from(new Set(faqItems.map((item) => item.category)));
  // null means "All".
  const [filter, setFilter] = useState<string | null>(null);
  const [open, setOpen] = useState<number | null>(faqItems.length ? 0 : null);
  const items = faqItems
    .map((item, index) => ({ ...item, index }))
    .filter((item) => filter === null || item.category === filter);

  return (
    <section id="resources" className="cl-section cl-faq-section" aria-labelledby="faq-heading">
      <div className="page-shell">
        <div className="cl-heading">
          <p className="cl-eyebrow">{copy.eyebrow}</p>
          <h2 id="faq-heading">{copy.heading}</h2>
          <p>{copy.copy}</p>
        </div>

        <div className="cl-faq-filters" role="group" aria-label={copy.filterLabel}>
          {[null, ...categories].map((name) => (
            <button
              key={name ?? "all"}
              type="button"
              aria-pressed={filter === name}
              className={cn("cl-faq-filter", filter === name && "is-active")}
              onClick={() => setFilter(name)}
            >
              {name ?? copy.all}
            </button>
          ))}
        </div>

        <div className="cl-faq-list">
          {items.map((item) => {
            const isOpen = open === item.index;
            const id = `faq-${item.index + 1}`;
            return (
              <div key={item.index} className={cn("cl-faq-item", isOpen && "is-open")}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? null : item.index)}
                >
                  <span>{item.question}</span>
                  <span className="cl-faq-icon" aria-hidden="true">
                    <Plus size={16} strokeWidth={2.2} />
                  </span>
                </button>
                <div id={id} className="cl-faq-answer" hidden={!isOpen}>
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="cl-faq-help">
          <div>
            <h3>{copy.help.title}</h3>
            <p>{copy.help.copy}</p>
          </div>
          <div className="cl-faq-help-actions">
            <Link href={knowledgeBaseHref} className="cl-btn cl-btn-light">
              <BookOpen size={16} aria-hidden="true" /> {copy.help.knowledgeBase}
            </Link>
            <Link href={contactHref} className="cl-btn cl-btn-dark">
              {copy.help.talk} <ArrowUpRight size={16} aria-hidden="true" className={flipInRtl} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
