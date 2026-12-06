import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

/**
 * Handoff T6: a production build must never emit canonical, og:url, hreflang
 * or sitemap URLs that point at localhost. Fail the build instead.
 * (.env.local is loaded for builds too, which is how a localhost canonical
 * reached production before.)
 */
function assertProductionSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) return; // falls back to https://wazely.io in src/data/site.ts

  let url: URL;
  try {
    url = new URL(configured);
  } catch {
    throw new Error(
      `NEXT_PUBLIC_SITE_URL is not a valid URL ("${configured}"). Set it to https://wazely.io or remove it.`,
    );
  }

  const localHosts = ["localhost", "127.0.0.1", "0.0.0.0", "[::1]"];
  if (
    localHosts.includes(url.hostname) ||
    url.hostname.endsWith(".local") ||
    url.protocol !== "https:"
  ) {
    throw new Error(
      `Refusing to build: NEXT_PUBLIC_SITE_URL is "${configured}". Production canonicals must use https://wazely.io. Remove the value from .env.local or your hosting settings.`,
    );
  }
}

export default function config(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD) assertProductionSiteUrl();

  return {
    poweredByHeader: false,
    experimental: {
      globalNotFound: true,
    },
    async redirects() {
      return [
        // English lives at the root; /en/... is never a second copy of it.
        { source: "/en", destination: "/", permanent: true },
        { source: "/en/:path*", destination: "/:path*", permanent: true },
      ];
    },
  };
}
