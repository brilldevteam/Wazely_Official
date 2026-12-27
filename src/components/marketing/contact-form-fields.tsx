"use client";

import {
  ChevronDown,
  LoaderCircle,
  Mail,
  Package,
  Send,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/dictionaries";
import { flipInRtl } from "@/lib/utils";

type Status = "idle" | "sending" | "sent" | "error";

export type ContactFormLabels = Dictionary["home"]["contactForm"];

type ErrorCode = keyof ContactFormLabels["errors"];

/** Client half of the contact form; the labels come from the server. */
export function ContactFormFields({ labels }: { labels: ContactFormLabels }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  // /contact?product=crm&message=... pre-fills the form, e.g. from the custom
  // package builder on /pricing. Only known product values are accepted.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const params = new URLSearchParams(window.location.search);
    const product = params.get("product");
    const message = params.get("message");
    const select = form.elements.namedItem("product") as HTMLSelectElement | null;
    const textarea = form.elements.namedItem("message") as HTMLTextAreaElement | null;
    if (product && select && ["crm", "erp", "color"].includes(product)) {
      select.value = product;
    }
    if (message && textarea && !textarea.value) {
      textarea.value = message.slice(0, 2000);
    }
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          product: data.get("product"),
          message: data.get("message"),
        }),
      });

      const result = (await response.json().catch(() => ({}))) as {
        code?: string;
      };

      if (!response.ok) {
        const code = result.code;
        setErrorMessage(
          code && code in labels.errors
            ? labels.errors[code as ErrorCode]
            : labels.errors.generic,
        );
        setStatus("error");
        return;
      }

      setStatus("sent");
      form.reset();
    } catch {
      setErrorMessage(labels.errors.generic);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        className="contact-pop flex h-full min-h-[21rem] flex-col items-center justify-center rounded-[26px] border border-emerald-200 bg-gradient-to-b from-emerald-50 to-white p-7 text-center"
      >
        <span className="contact-check-ring relative flex size-20 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-10"
            aria-hidden="true"
          >
            <path className="contact-check-path" d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <p className="text-navy mt-6 text-2xl font-semibold">
          {labels.sentTitle}
        </p>
        <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">
          {labels.sentCopy}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-emerald-700 underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
        >
          {labels.sentAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="glow-border flex h-full flex-col rounded-[26px] border border-slate-200 bg-white p-7"
    >
      <div className="grid gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="text-navy text-sm font-semibold"
          >
            {labels.name}
          </label>
          <div className="relative mt-2">
            <User
              aria-hidden="true"
              size={17}
              className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder={labels.namePlaceholder}
              className="text-navy w-full rounded-xl border border-slate-200 bg-white py-2.5 ps-11 pe-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="text-navy text-sm font-semibold"
          >
            {labels.email}
          </label>
          <div className="relative mt-2">
            <Mail
              aria-hidden="true"
              size={17}
              className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={labels.emailPlaceholder}
              className="text-navy w-full rounded-xl border border-slate-200 bg-white py-2.5 ps-11 pe-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            />
          </div>
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-product"
          className="text-navy text-sm font-semibold"
        >
          {labels.product}
        </label>
        <div className="relative mt-2">
          <Package
            aria-hidden="true"
            size={17}
            className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <select
            id="contact-product"
            name="product"
            defaultValue="general"
            className="text-navy w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 ps-11 pe-10 text-sm outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            <option value="general">{labels.productOptions.general}</option>
            <option value="crm">{labels.productOptions.crm}</option>
            <option value="erp">{labels.productOptions.erp}</option>
            <option value="color">{labels.productOptions.color}</option>
          </select>
          <ChevronDown
            aria-hidden="true"
            size={17}
            className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <label
          htmlFor="contact-message"
          className="text-navy text-sm font-semibold"
        >
          {labels.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          placeholder={labels.messagePlaceholder}
          className="text-navy mt-2 min-h-28 w-full flex-1 resize-none rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
        />
      </div>

      {status === "error" && (
        <p className="mt-4 text-sm text-red-600">{errorMessage}</p>
      )}

      <Button
        type="submit"
        variant="primary"
        size="default"
        disabled={status === "sending"}
        aria-busy={status === "sending"}
        className={`relative mt-5 w-full self-start overflow-hidden disabled:opacity-90 sm:w-auto ${status === "sending" ? "contact-sending" : ""}`}
      >
        {status === "sending" ? labels.sending : labels.send}
        {status === "sending" ? (
          <LoaderCircle aria-hidden="true" size={16} className="contact-spin" />
        ) : (
          <Send
            aria-hidden="true"
            size={16}
            className={`contact-send-icon ${flipInRtl}`}
          />
        )}
      </Button>
    </form>
  );
}
