import { ContactFormFields } from "@/components/marketing/contact-form-fields";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/**
 * Contact form used on the homepage and the contact page. This server
 * wrapper picks the labels for the language, so the client bundle only
 * carries the form's own strings instead of whole dictionaries.
 */
export function ContactForm({ locale = "en" }: { locale?: Locale }) {
  return <ContactFormFields labels={getDictionary(locale).home.contactForm} />;
}
