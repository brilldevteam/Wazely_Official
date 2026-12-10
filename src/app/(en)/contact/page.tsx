import { ContactPage, contactMetadata } from "@/views/contact";

export const metadata = contactMetadata("en");

export default function ContactRoute() {
  return <ContactPage locale="en" />;
}
