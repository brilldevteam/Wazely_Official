import { LegalPage, legalMetadata } from "@/views/legal";

export const metadata = legalMetadata("terms", "ar");

export default function TermsArabicRoute() {
  return <LegalPage kind="terms" locale="ar" />;
}
