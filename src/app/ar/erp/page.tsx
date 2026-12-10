import { ErpPage, erpMetadata } from "@/views/erp";

export const metadata = erpMetadata("ar");

export default function ErpArabicRoute() {
  return <ErpPage locale="ar" />;
}
