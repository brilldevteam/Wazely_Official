import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/data/site";

/**
 * Search and AI assistant crawlers, named so the intent is explicit (handoff
 * T7). robots.txt alone does not unblock them: also check that Cloudflare or
 * the hosting firewall does not block or challenge these user agents.
 */
const searchAndAnswerBots = [
  "Googlebot",
  "Bingbot",
  "Applebot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
  "DuckAssistBot",
];

/** Training crawlers. Allowed on purpose so future models know Wazely. */
const trainingBots = [
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: [...searchAndAnswerBots, ...trainingBots], allow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: new URL("/sitemap.xml", getSiteUrl()).toString(),
  };
}
