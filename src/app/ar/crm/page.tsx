import { CrmPage, crmMetadata } from "@/views/crm";

export const metadata = crmMetadata("ar");

export default function CrmArabicRoute() {
  return <CrmPage locale="ar" />;
}
