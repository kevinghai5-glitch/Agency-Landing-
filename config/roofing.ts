import type { Faq } from "./faq";

/**
 * THE ROOFING PAGE — /roofing, the first trade page (roofers are the top
 * trade; every trade in config/trades.ts is still accepted).
 *
 * Written 2026-12-05 (Kevin: "just write all of it, it's all true"). The
 * site's copy rules bind it: no prices or figures, no invented stats or
 * results ("most roofers…"), never "Conversation AI", the standard build
 * sends a fixed first message only, texts go only to people who reached
 * out or opted in, and nothing ever tells a homeowner how bad the damage
 * is. Where a workflow is not in the standard build, say so.
 *
 * Each "leak" names the workflows that close it (ids from
 * config/workflows.ts); the page links each to its own page.
 */
export const ROOFING = {
  seo: "AI Lead Follow-Up for Roofing Companies in Canada and the US",
  description:
    "Custom AI that answers, books and follows up with every roofing lead: missed calls while you're on a roof, busy storm seasons, inspection no-shows and quotes with no reply.",
  lede: "Custom AI infrastructure for roofing companies in Canada and the US. It answers, books and follows up with every lead you already get, while you're busy on a roof: missed calls, website forms, busy storm seasons and quotes that get no reply.",
} as const;

/** Beside the demo at the top: where, what it works on, how long. All
 *  three are said elsewhere on the site (config/faq.ts). */
export const ROOFING_FACTS: [string, string][] = [
  ["Where", "Roofing companies anywhere in Canada and the US."],
  ["Works on", "The calls, forms and messages you already get. We don't sell leads."],
  ["Setup", "About two weeks from kickoff to go-live."],
];

export interface Leak {
  title: string;
  body: string;
  /** The workflows that close it. */
  fixes: string[];
}

export const ROOFING_LEAKS: Leak[] = [
  {
    title: "Calls you miss on the roof",
    body: "You're working on a roof when the phone rings. The homeowner gets your voicemail and calls another roofer.",
    fixes: ["missed-call-text-back", "instant-lead-response"],
  },
  {
    title: "Storm season",
    body: "After wind or hail, the phone doesn't stop ringing, even at night and on weekends. Every call you can't answer goes to another roofer.",
    fixes: ["after-hours-auto-reply", "owner-hot-lead-alert", "weather-triggered-campaigns"],
  },
  {
    title: "Quotes with no reply",
    body: "A new roof is a big decision. Homeowners compare quotes and take their time, and you're too busy on jobs to follow up.",
    fixes: ["estimate-follow-up", "sixty-day-nurture"],
  },
  {
    title: "Insurance jobs that take a long time",
    body: "A homeowner waiting on their insurance company can stop replying for weeks, then suddenly be ready. You want to be the roofer they remember.",
    fixes: ["sixty-day-nurture", "owner-hot-lead-alert"],
  },
  {
    title: "Nobody home for the inspection",
    body: "A free inspection booked on Monday is easy to forget by Thursday. When nobody's home, your whole morning is wasted.",
    fixes: ["arrival-confirmation", "missed-visit-recovery"],
  },
  {
    title: "Reviews nobody asked for",
    body: "Homeowners read reviews before they hire a roofer, and happy customers often don't leave one unless someone asks them.",
    fixes: ["review-request", "review-response"],
  },
];

export const ROOFING_FAQ: Faq[] = [
  {
    q: "Do you work with roofing companies outside Ontario?",
    a: "Yes. We work with roofing companies anywhere in Canada and the United States.",
  },
  {
    q: "Do you sell roofing leads?",
    a: "No. It works on the calls, forms and messages you already get. If nobody is calling you yet, we're not the right fit, and we'll tell you that.",
  },
  {
    q: "Does it handle storm and insurance work?",
    a: "Yes. Storm leads get answered the same way as every other lead, day or night. For insurance jobs that take weeks, the 60-Day Nurture keeps texting the homeowner now and then until they're ready.",
  },
  {
    q: "Can it text my past customers after a storm?",
    a: "Only the ones who agreed to get texts from you. That's Weather-Triggered Campaigns, a future add-on we scope and price with you on the call.",
  },
  {
    q: "I already use roofing software. Does this replace it?",
    a: "No. It runs alongside it. If you already take bookings online, you keep your booking page and we connect it. How it connects depends on the tool you use, so we confirm that on the call.",
  },
  {
    q: "Will homeowners know it's automatic?",
    a: "The standard build sends a short first message under your business name the moment someone reaches out, and you get an alert on your phone when someone's ready to buy, so you can call them. If you want AI to text back and forth with them and book inspections, that's our 24/7 Service Agent, an add-on we talk about on the call.",
  },
];
