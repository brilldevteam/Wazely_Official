import { HomePage, homeMetadata } from "@/views/home";

export const metadata = homeMetadata("en");

export default function HomeRoute() {
  return <HomePage locale="en" />;
}
