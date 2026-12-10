import { ErpPage, erpMetadata } from "@/views/erp";

export const metadata = erpMetadata("en");

export default function ErpRoute() {
  return <ErpPage locale="en" />;
}
