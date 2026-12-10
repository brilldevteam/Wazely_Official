import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { fontVariables } from "@/app/fonts";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { JsonLd } from "@/components/seo/json-ld";
import { getSiteUrl, siteConfig } from "@/data/site";
import { localeSettings, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { siteGraphJsonLd } from "@/lib/seo";

/** Metadata shared by every page of one language. Pages add the rest. */
export function rootMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  return {
    metadataBase: getSiteUrl(),
    title: {
      default: dict.meta.siteTitle,
      template: `%s | ${siteConfig.companyName}`,
    },
    description: dict.meta.siteDescription,
    applicationName: siteConfig.companyName,
    authors: [{ name: siteConfig.companyName, url: "/" }],
    creator: siteConfig.companyName,
    publisher: siteConfig.companyName,
    category: "business software",
    manifest: "/manifest.webmanifest",
    icons: { icon: "/wazely-favicon.png", apple: "/wazely-favicon.png" },
    formatDetection: { telephone: false, email: false, address: false },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    verification: process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : undefined,
  };
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

// Light by default; dark only when the visitor picked it with the toggle.
const themeScript = `(function(){try{var t=localStorage.getItem('wazely-theme');var d=t==='dark';document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light'}catch(e){}})();`;

/**
 * The <html> document for one language. Rendered by the two root layouts:
 * app/(en)/layout.tsx (lang="en") and app/ar/layout.tsx (lang="ar" dir="rtl").
 */
export function SiteShell({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const dict = getDictionary(locale);
  const { htmlLang, dir } = localeSettings[locale];

  return (
    <html
      lang={htmlLang}
      dir={dir}
      className={fontVariables}
      suppressHydrationWarning
    >
      {/* Root layouts own <head> in the App Router; next/head does not apply. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd data={siteGraphJsonLd(locale)} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          {dict.common.skipToContent}
        </a>
        <SiteHeader locale={locale} />
        <main id="main-content">{children}</main>
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
