import { LegalPage, legalMetadata } from "@/views/legal";

export const metadata = legalMetadata("privacy", "ar");

export default function PrivacyArabicRoute() {
  return <LegalPage kind="privacy" locale="ar" />;
}
