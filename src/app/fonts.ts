import localFont from "next/font/local";

// Same font pairing as the Wazely ERP app (erp.wazely.io): Instrument Sans
// for text and UI, Archivo for headings. Both are variable fonts (SIL Open
// Font License), Latin subset, served from this site. They are self-hosted
// rather than loaded through next/font/google so the build never has to
// reach Google Fonts: Turbopack fails on the font URLs Google returns for
// Archivo ("next/font/google queries have exactly one entry").
export const brandSans = localFont({
  src: "./fonts/instrument-sans-latin-variable.woff2",
  display: "swap",
  variable: "--font-brand",
  weight: "400 700",
  fallback: ["ui-sans-serif", "system-ui", "Segoe UI", "Arial", "sans-serif"],
});

export const brandHeading = localFont({
  src: "./fonts/archivo-latin-variable.woff2",
  display: "swap",
  variable: "--font-heading",
  weight: "500 700",
  fallback: ["ui-sans-serif", "system-ui", "Segoe UI", "Arial", "sans-serif"],
});

/**
 * IBM Plex Sans Arabic (SIL Open Font License), Arabic subset only, served
 * from this site. The unicode-range makes the browser use it for Arabic
 * characters and skip it for Latin ones, so it can sit FIRST in every font
 * stack (globals.css, home-pro.css): Arabic text gets Plex Arabic, and Latin
 * text such as "Wazely CRM" falls through to the brand fonts.
 *
 * No fallback list on purpose: a fallback font with Latin glyphs would catch
 * Latin text before the brand fonts. preload is off so English pages do not
 * download Arabic fonts.
 */
export const plexArabic = localFont({
  src: [
    { path: "./fonts/ibm-plex-sans-arabic-400.woff2", weight: "400" },
    { path: "./fonts/ibm-plex-sans-arabic-500.woff2", weight: "500" },
    { path: "./fonts/ibm-plex-sans-arabic-600.woff2", weight: "600" },
    { path: "./fonts/ibm-plex-sans-arabic-700.woff2", weight: "700" },
  ],
  display: "swap",
  variable: "--font-arabic",
  // Arabic script ranges (Google Fonts "arabic" subset). Must be a literal.
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC",
    },
  ],
  fallback: [],
  adjustFontFallback: false,
  preload: false,
});

export const fontVariables = [
  brandSans.variable,
  brandHeading.variable,
  plexArabic.variable,
].join(" ");
