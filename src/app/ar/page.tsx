import { HomePage, homeMetadata } from "@/views/home";

export const metadata = homeMetadata("ar");

export default function HomeArabicRoute() {
  return <HomePage locale="ar" />;
}
