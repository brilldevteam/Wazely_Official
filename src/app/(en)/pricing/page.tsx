import { PricingPage, pricingMetadata } from "@/views/pricing";

export const metadata = pricingMetadata("en");

export default function PricingRoute() {
  return <PricingPage locale="en" />;
}
