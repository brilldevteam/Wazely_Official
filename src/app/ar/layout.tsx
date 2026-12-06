import "../site-styles";

import type { ReactNode } from "react";

import { rootMetadata, SiteShell, viewport } from "@/components/layout/site-shell";

export const metadata = rootMetadata("ar");
export { viewport };

/** Root layout for the Arabic pages. */
export default function ArabicLayout({ children }: { children: ReactNode }) {
  return <SiteShell locale="ar">{children}</SiteShell>;
}
