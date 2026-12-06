import { LegalPage, legalMetadata } from "@/views/legal";

export const metadata = legalMetadata("privacy", "en");

export default function PrivacyRoute() {
  return <LegalPage kind="privacy" locale="en" />;
}
