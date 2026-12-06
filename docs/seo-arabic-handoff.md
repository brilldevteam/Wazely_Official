# SEO, AI search and Arabic: what was done

Built on the live design (branch `homepage-ui-change`, commit a475e7c) in branch
`feat/seo-arabic-live`. The English text of /, /crm, /erp and /knowledge-base is
identical to wazely.io; the visible changes in English are the simpler header
(Products, Pricing, Knowledge Base, About, Contact, language switch, one
"Talk to our team" button) and the new footer links (Pricing, Privacy, Terms).

This is the status of each item in "Wazely.io SEO and AI Search Fix List Developer Handoff".

## Done in code

| Item | What changed |
| --- | --- |
| T1 html lang | English pages: `<html lang="en">`. Arabic pages: `<html lang="ar" dir="rtl">`. There are two root layouts, `app/(en)` and `app/ar`. |
| T2 headings | The animated headings now put real spaces between words, so the H1 text reads as normal words. Arabic animates whole words. |
| T3 JSON-LD | On every page: Organization and WebSite. Then by page type: WebPage, BreadcrumbList, SoftwareApplication with QAR monthly offers (CRM and ERP), and FAQPage. Prices come from `src/data/pricing.ts` only. |
| T4 sitemap | Generated from `src/data/pages.ts` with a real `lastmod`. 18 URLs (9 pages × English and Arabic). |
| T5 legal | `/privacy` and `/terms`, plus their Arabic versions. They are linked in the footer. |
| T6 canonicals | Canonicals use `NEXT_PUBLIC_SITE_URL`. A production build stops with an error if that value is localhost, `.local`, not https, or invalid. |
| A1 Arabic | Every page exists under `/ar/`. Each has its own canonical, and hreflang links (en, ar, x-default) in both directions. The layout is RTL. The language switcher is a plain `<a>` link to the same page in the other language. The Arabic font is IBM Plex Sans Arabic, self-hosted and limited to Arabic characters. Product names stay in Latin script. `/en/*` redirects permanently to `/*`. |
| P1 pricing | `/pricing`: plan cards, an HTML comparison table and an FAQ. |
| P3 about | `/about`: facts only. No invented founders, founding year, address or customers. |
| S1–S4 | Titles are 65 characters or fewer and descriptions 160 or fewer. Every page has its own og:image. Images have alt text. Visible breadcrumbs. |
| AI crawlers | `robots.txt` names the search, answer and training bots and allows them. `/llms.txt` gives an English and Arabic summary built from the same copy and prices as the pages. |
| 404 | One 404 page in both languages, set to noindex. |

## Checked

- `next build`: passes, 60 static routes.
- `tsc` and `eslint`: clean.
- Script check of all 18 pages: correct lang and dir, exactly one H1, correct canonical and hreflang, og:image present, no "localhost" in the HTML, every image has alt text. Result: 0 issues.
- Checked in the browser:
  - Arabic home, pricing and contact pages, on desktop and mobile.
  - The Arabic font is applied to Arabic text, and Latin text still uses Mona Sans.

## Needs a person

1. **Native Arabic review.** All Arabic copy is a draft in Gulf business Arabic. A native speaker should review it before launch. The copy lives in `src/i18n/dictionaries/ar.ts`.
2. **Legal review.** The privacy and terms texts are drafts. A lawyer should check them against Qatar law (Law No. 13 of 2016 on personal data protection) and any other country you sell in.
3. **Left out on purpose; add only when the facts are confirmed:** WhatsApp number and email addresses (the live site uses the contact form only, so the site, JSON-LD and llms.txt point to /contact), street address, founders, founding year, LinkedIn or other `sameAs` profiles, yearly prices, customer logos and reviews.
4. **Outside the code:**
   - T7: let AI crawlers through the Cloudflare or CDN bot settings.
   - T8: help.wazely.io.
   - T9: Google Search Console and Bing Webmaster Tools. Submit `https://wazely.io/sitemap.xml`. Set the `GOOGLE_SITE_VERIFICATION` environment variable for the meta tag.
5. **Not built, because each needs verified content:**
   - P2 comparison pages
   - P4 country pages
   - P5–P7
   - How it works

## Keeping it right

- When a page's content changes, update its `lastModified` in `src/data/pages.ts`. That date feeds the sitemap and the "Last updated" line on the page.
- Change prices only in `src/data/pricing.ts`.
- Add new copy to both `en.ts` and `ar.ts`. TypeScript fails the build if the Arabic file is missing a key.
- A new page needs:
  - a route in both `app/(en)` and `app/ar`
  - an entry in `sitePages`
  - its own `opengraph-image`, because a page that sets its own `openGraph` loses the image it would otherwise inherit.

## Other fixes found on the way

- The Wazely Color product card pointed at `/screenshots/color-hero.png`, which does not exist; it now uses `color-hero-light.png`.
- `next build` shows a Next.js security notice for 16.4.0. Upgrade Next.js before deploying.
