import { CrmPage, crmMetadata } from "@/views/crm";

export const metadata = crmMetadata("en");

export default function CrmRoute() {
  return <CrmPage locale="en" />;
}
