import { AboutPage, aboutMetadata } from "@/views/about";

export const metadata = aboutMetadata("ar");

export default function AboutArabicRoute() {
  return <AboutPage locale="ar" />;
}
