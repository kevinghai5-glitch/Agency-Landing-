import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/brand";

/**
 * /robots.txt — everything is open, and the AI crawlers are named and let
 * in on purpose (Kevin, 2026-12-05: be findable in ChatGPT, Claude,
 * Perplexity and Google's AI answers, not just Google). The `*` rule
 * already admits them; naming them makes the intent explicit, and a bot
 * with its own group follows that group.
 *
 *   GPTBot / OAI-SearchBot / ChatGPT-User   OpenAI (training, search, live)
 *   ClaudeBot / Claude-SearchBot / Claude-User   Anthropic
 *   PerplexityBot / Perplexity-User         Perplexity
 *   Google-Extended                         Gemini and Google's AI features
 *   Applebot-Extended                       Apple Intelligence
 *   CCBot                                   Common Crawl (many models train on it)
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_CRAWLERS, allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
