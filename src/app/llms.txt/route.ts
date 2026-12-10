import { sitePages } from "@/data/pages";
import { getSiteUrl, siteConfig } from "@/data/site";
import ar from "@/i18n/dictionaries/ar";
import en from "@/i18n/dictionaries/en";
import { absoluteUrl } from "@/lib/seo";
import { getPlans, yearlyDiscountPercent } from "@/data/pricing";
import { getPosts } from "@/lib/blog/posts";

/** Static, but refreshed every 5 minutes and whenever an admin saves a post so new posts appear. */
export const revalidate = 300;

/**
 * /llms.txt: a plain-language summary of Wazely for AI assistants and answer
 * engines (llmstxt.org convention). Built from the same dictionaries and
 * price list as the pages, so it never drifts from what the site says.
 */
export async function GET() {
  const posts = await getPosts("en");
  const crmPlans = getPlans("crm", en)
    .map((plan) => `${plan.name} QAR ${plan.price}/month`)
    .join(", ");
  const erpPlans = getPlans("erp", en)
    .map((plan) => `${plan.name} QAR ${plan.price}/month`)
    .join(", ");

  const titles: Record<string, string> = {
    "/": "Home",
    "/crm": en.product.crm.meta.title,
    "/erp": en.product.erp.meta.title,
    "/pricing": en.product.pricingPage.meta.title,
    "/knowledge-base": en.product.knowledgeBase.meta.title,
    "/blog": en.blog.meta.title,
    "/about": en.about.meta.title,
    "/contact": en.contact.meta.title,
    "/privacy": en.privacy.meta.title,
    "/terms": en.terms.meta.title,
  };

  const lines = [
    "# Wazely",
    "",
    `> ${en.meta.organizationDescription}`,
    "",
    en.about.answer,
    "",
    "## Products",
    "",
    `- [Wazely CRM](${absoluteUrl("/crm")}): ${en.product.crm.meta.description} Plans: ${crmPlans}.`,
    `- [Wazely ERP](${absoluteUrl("/erp")}): ${en.product.erp.meta.description} Plans: ${erpPlans}.`,
    `- [Wazely Color](${siteConfig.colorUrl}): ${en.product.products.color.description}`,
    "",
    "## Key facts",
    "",
    `- Countries served: ${en.common.countries.join(", ")}.`,
    `- Billing: monthly or yearly in Qatari riyals (QAR); yearly billing saves ${yearlyDiscountPercent}%.`,
    "- Website languages: English and Arabic (Arabic pages under /ar/).",
    `- Contact: the form at ${absoluteUrl("/contact")}.`,
    "",
    "## Pages (English)",
    "",
    ...sitePages.map(
      (page) => `- [${titles[page.path]}](${absoluteUrl(page.path, "en")})`,
    ),
    "",
    "## الصفحات (العربية)",
    "",
    `- [${ar.meta.siteTitle}](${absoluteUrl("/", "ar")})`,
    `- [${ar.product.crm.meta.title}](${absoluteUrl("/crm", "ar")})`,
    `- [${ar.product.erp.meta.title}](${absoluteUrl("/erp", "ar")})`,
    `- [${ar.product.pricingPage.meta.title}](${absoluteUrl("/pricing", "ar")})`,
    `- [${ar.about.meta.title}](${absoluteUrl("/about", "ar")})`,
    `- [${ar.contact.meta.title}](${absoluteUrl("/contact", "ar")})`,
    "",
    ...(posts.length
      ? [
          "## Blog articles (English)",
          "",
          ...posts.map(
            (post) =>
              `- [${post.title}](${absoluteUrl(`/blog/${post.slug}`, "en")}): ${post.excerpt}`,
          ),
          "",
        ]
      : []),
    "## Help",
    "",
    `- [Wazely CRM guides](${siteConfig.knowledgeBaseUrl})`,
    `- [Wazely ERP guides](${siteConfig.erpKnowledgeBaseUrl})`,
    `- [Sitemap](${new URL("/sitemap.xml", getSiteUrl()).toString()})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
