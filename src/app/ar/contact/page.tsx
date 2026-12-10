import { ContactPage, contactMetadata } from "@/views/contact";

export const metadata = contactMetadata("ar");

export default function ContactArabicRoute() {
  return <ContactPage locale="ar" />;
}
