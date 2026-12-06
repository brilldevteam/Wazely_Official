import { AboutPage, aboutMetadata } from "@/views/about";

export const metadata = aboutMetadata("en");

export default function AboutRoute() {
  return <AboutPage locale="en" />;
}
