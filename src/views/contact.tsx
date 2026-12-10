import { MessageSquareText } from "lucide-react";
import type { Metadata } from "next";

import { ContactForm } from "@/components/marketing/contact-form";
import { PageIntro } from "@/components/marketing/page-intro";
import { JsonLd } from "@/components/seo/json-ld";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import {
  breadcrumbJsonLd,
  createPageMetadata,
  graph,
  organizationId,
  webPageJsonLd,
} from "@/lib/seo";

export function contactMetadata(locale: Locale): Metadata {
  const { contact } = getDictionary(locale);
  return createPageMetadata({
    locale,
    path: "/contact",
    title: contact.meta.title,
    description: contact.meta.description,
  });
}

export function ContactPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { contact: page } = dict;

  const jsonLd = graph(
    webPageJsonLd({
      locale,
      path: "/contact",
      name: page.meta.title,
      description: page.meta.description,
      type: "ContactPage",
      extra: { about: { "@id": organizationId } },
    }),
    breadcrumbJsonLd(locale, [{ name: dict.common.pageNames.contact, path: "/contact" }]),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageIntro
        locale={locale}
        path="/contact"
        crumb={dict.common.pageNames.contact}
        eyebrow={page.eyebrow}
        heading={page.heading}
        answer={page.copy}
        icon={MessageSquareText}
        showLastUpdated={false}
      />

      <section className="section-space bg-soft">
        <div className="page-shell grid items-start gap-6 lg:grid-cols-[1.35fr_1fr]">
          <div
            id="book-demo"
            className="scroll-mt-24 rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_28px_75px_-52px_rgba(15,29,53,.55)] sm:p-10"
          >
            <h2 className="text-navy text-2xl font-semibold tracking-[-.03em] sm:text-3xl">
              {page.formTitle}
            </h2>
            <p className="mt-3 leading-7 text-slate-600">{page.formCopy}</p>
            <div className="mt-8">
              <ContactForm locale={locale} />
            </div>
          </div>

          <div className="grid gap-6">
            <div className="rounded-[28px] border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-navy text-xl font-semibold">
                {page.nextTitle}
              </h2>
              <ol className="mt-6 grid gap-5">
                {page.steps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="text-[#25b754] flex size-8 shrink-0 items-center justify-center rounded-full bg-[#e2f4e6] text-sm font-semibold">
                      {index + 1}
                    </span>
                    <span>
                      <span className="text-navy block font-semibold">
                        {step.title}
                      </span>
                      <span className="mt-1 block text-sm leading-6 text-slate-600">
                        {step.description}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
