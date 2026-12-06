import { PricingPage, pricingMetadata } from "@/views/pricing";

export const metadata = pricingMetadata("ar");

export default function PricingArabicRoute() {
  return <PricingPage locale="ar" />;
}
