import "../site-styles";

import type { ReactNode } from "react";

import { rootMetadata, SiteShell, viewport } from "@/components/layout/site-shell";

export const metadata = rootMetadata("en");
export { viewport };

/** Root layout for the English pages. */
export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
