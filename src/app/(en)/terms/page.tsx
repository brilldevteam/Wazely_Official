import { LegalPage, legalMetadata } from "@/views/legal";

export const metadata = legalMetadata("terms", "en");

export default function TermsRoute() {
  return <LegalPage kind="terms" locale="en" />;
}
