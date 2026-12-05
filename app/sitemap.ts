import type { MetadataRoute } from "next";
import { FAQ_URL, ROOFING_URL, SCAN_URL, SITE_URL, WHAT_WE_DO_URL, workflowUrl } from "@/config/brand";
import { WORKFLOWS } from "@/config/workflows";

/**
 * /sitemap.xml — every public page. ADD NEW PAGES HERE (trade pages, the
 * founder page) or search engines have to stumble on them. The workflow
 * pages are added from config/workflows.ts, so a new workflow is listed
 * on its own. Submit this URL in Google Search Console and Bing Webmaster
 * Tools.
 */
const PAGES: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: WHAT_WE_DO_URL, priority: 0.9, changeFrequency: "weekly" },
  { path: ROOFING_URL, priority: 0.8, changeFrequency: "monthly" },
  { path: FAQ_URL, priority: 0.8, changeFrequency: "monthly" },
  { path: SCAN_URL, priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.4, changeFrequency: "yearly" },
  { path: "/text-us", priority: 0.3, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  ...WORKFLOWS.map((w) => ({
    path: workflowUrl(w.id),
    priority: w.group === "always" ? 0.7 : 0.6,
    changeFrequency: "monthly" as const,
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PAGES.map((p) => ({
    url: p.path === "/" ? SITE_URL : `${SITE_URL}${p.path}`,
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
