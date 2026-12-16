import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * robots.txt: lets every search engine and AI assistant crawler read the site
 * (Google, Bing, ChatGPT, Claude, Perplexity, Gemini, Apple), so Mintaera can appear
 * in search results and AI answers. Only the form endpoint is kept out.
 */
export default function robots(): MetadataRoute.Robots {
  const aiBots = [
    "GPTBot", "OAI-SearchBot", "ChatGPT-User",
    "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai",
    "PerplexityBot", "Perplexity-User",
    "Google-Extended", "Applebot", "Applebot-Extended",
    "Bingbot", "CCBot", "Meta-ExternalAgent", "DuckAssistBot",
  ];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: aiBots, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
