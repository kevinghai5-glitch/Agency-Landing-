/**
 * THE WORKFLOWS — the cards under "What gets built" on /what-we-do.
 * Deliberately NOT a fixed count: the page must never read as a closed
 * catalogue of N things, so don't reintroduce a number here or in any
 * heading, label or button that points at this list.
 *
 * This file is the CARD: the name, the one-liner (read to screen readers,
 * not printed) and what starts it. What PLAYS when a card is opened —
 * the two phones, "With it" and "Without it" — is in config/demos.ts, one
 * entry per id here. Add a workflow here and it needs a demo there.
 *
 * Names carry NON-BREAKING hyphens (U+2011) so "Text‑Back", "After‑Hours",
 * "Auto‑Reply", "Follow‑Up", "60‑Day", "Hot‑Lead" never split across a
 * line. Keep them when editing. No dollar figures anywhere in here.
 */

/**
 * The three pieces of infrastructure that are built on EVERY job and never
 * come off (the internal offer doc, "INFRASTRUCTURE (3), ALWAYS BUILT").
 * They are not workflows — nothing triggers them, so they have no demo.
 * Call Tracking in particular is never offered as an option: it is what
 * produces the numbers in the monthly report.
 *
 * Booking Page does NOT mean a new page on their site. A business that
 * already takes bookings keeps its page and it gets connected; one is only
 * set up when there is nothing to connect. The tag has to say so (its
 * `note`), or it reads as "we rebuild your booking page".
 */
export interface Piece {
  name: string;
  /** What it is. Not printed — the tag is just the name — but read out to
   *  screen readers. */
  line: string;
  /** The few words that ARE printed beside the name, where one is needed. */
  note?: string;
}

export const INFRASTRUCTURE: Piece[] = [
  {
    name: "CRM Pipeline",
    line: "The app where every lead is listed, from New Lead to Won or Lost.",
  },
  {
    name: "Call Tracking",
    line: "Tracks your calls and gives you the numbers in your monthly report.",
  },
  {
    name: "Booking Page",
    line: "Where customers book themselves. No new page needed.",
    note: "Already have one? We connect it.",
  },
];

export interface Workflow {
  id: string;
  name: string;
  /** Short name for the "hands off to" pills. */
  short: string;
  group: "always" | "conditional" | "scoped" | "future";
  /** Always-installed only — which of the three jobs this one does. The
   *  offer doc explains the system as answer → book → chase, so the page
   *  does too rather than listing ten in a row. */
  job?: "answer" | "book" | "chase";
  /** What it does, in one line. NOT printed on the card (the demo does the
   *  showing); it is the card's description for screen readers. */
  line: string;
  /** Completes the sentence "Starts when …" — lower-case first letter. */
  trigger: string;
  /** Conditional only — completes "Comes off …". */
  offCondition?: string;
}

export const WORKFLOWS: Workflow[] = [
  // ── THE TEN — ALWAYS INSTALLED ──────────────────────────────────────────
  {
    id: "instant-lead-response",
    job: "answer",
    name: "Instant Lead Response",
    short: "Instant Lead Response",
    group: "always",
    line: "Someone fills out your website form. They get a text and an email in under a minute.",
    trigger: "a contact form is submitted on your website.",
  },
  {
    id: "missed-call-text-back",
    job: "answer",
    name: "Missed Call Text‑Back",
    short: "Missed Call Text‑Back",
    group: "always",
    line: "You miss a call. The caller gets a text from you before they call another company.",
    trigger: "someone calls your business and nobody answers.",
  },
  {
    id: "after-hours-auto-reply",
    job: "answer",
    name: "After‑Hours Auto‑Reply",
    short: "After‑Hours Auto‑Reply",
    group: "always",
    line: "People who contact you at night or on weekends get a reply right away. Emergencies get a call back.",
    trigger: "anyone contacts you outside your business hours.",
  },
  {
    id: "owner-hot-lead-alert",
    job: "answer",
    name: "Owner Hot‑Lead Alert",
    short: "Owner Hot‑Lead",
    group: "always",
    line: "When a lead is ready to buy, you get an alert on your phone so you can call them right away.",
    trigger: "a lead is marked Qualified in the app (a serious buyer), or someone replies to a quote follow-up text.",
  },
  {
    id: "arrival-confirmation",
    job: "book",
    name: "Arrival Confirmation + Reminders",
    short: "Arrival Confirmation",
    group: "always",
    line: "A confirmation text, then reminders the day before and 2 hours before you show up.",
    trigger: "a visit is booked, by you or by them.",
  },
  {
    id: "cancellation-guard",
    job: "book",
    name: "Cancellation Guard",
    short: "Cancellation Guard",
    group: "always",
    line: "When a visit is cancelled, its reminders stop. Nobody gets a reminder for a visit that's off.",
    trigger: "a booked visit is cancelled.",
  },
  {
    id: "missed-visit-recovery",
    job: "book",
    name: "Missed Visit Recovery",
    short: "Missed Visit Recovery",
    group: "always",
    line: "Your crew shows up and nobody's home. The customer gets a text to pick a new time.",
    trigger: "your crew shows up and nobody’s home.",
  },
  {
    id: "estimate-follow-up",
    job: "chase",
    name: "Estimate Follow‑Up",
    short: "Estimate Follow‑Up",
    group: "always",
    line: "You send a quote and they stop replying. They get four follow-up texts over sixteen days.",
    trigger: "you send a quote and drag the customer into the Quote Sent column in the app.",
  },
  {
    id: "sixty-day-nurture",
    job: "chase",
    name: "60‑Day Nurture",
    short: "60‑Day Nurture",
    group: "always",
    line: "People who were interested but didn't book get a short text from you now and then for sixty days.",
    trigger: "someone was interested but didn’t book, or never replied to the quote follow-up texts.",
  },
  {
    id: "review-request",
    job: "chase",
    name: "Review Request",
    short: "Review Request",
    group: "always",
    line: "When a job is done, the customer gets a text asking them to leave a Google review.",
    trigger: "you mark a job as Won in the app.",
  },

  // ── THE FIVE — ON BY DEFAULT, OFF ONLY FOR THE REASON WRITTEN ON THEM ───
  {
    id: "webchat-capture",
    name: "Webchat Capture",
    short: "Webchat Capture",
    group: "conditional",
    line: "Someone asks a question in the chat box on your website and gets a text back from you.",
    trigger: "someone types into the chat box on your website.",
    offCondition: "only if the chat box can’t go on your website.",
  },
  {
    id: "social-dm-capture",
    name: "Social DM Capture",
    short: "Social DM Capture",
    group: "conditional",
    line: "Messages on your Instagram and Facebook get a reply, just like calls and forms do.",
    trigger: "a message arrives on your Instagram or Facebook.",
    offCondition: "only if your business has no Instagram or Facebook account.",
  },
  {
    id: "deposit-by-text",
    name: "Deposit by Text",
    short: "Deposit by Text",
    group: "conditional",
    line: "When the job is agreed, the customer gets a text with a link to pay the deposit.",
    trigger: "you mark in the app that a deposit is due.",
    offCondition: "only if you take payment in person and never ask for deposits.",
  },
  {
    id: "database-reactivation",
    name: "Database Reactivation",
    short: "Database Reactivation",
    group: "conditional",
    line: "People you quoted in the past who never booked, and agreed to get texts, get three short texts.",
    trigger: "we load your list of past quotes. This happens once.",
    offCondition: "only if you don’t have a list of past quotes.",
  },
  {
    id: "review-response",
    name: "Review Response",
    short: "Review Response",
    group: "conditional",
    line: "Good reviews get a thank-you reply. Replies to bad ones wait for your OK before they're posted.",
    trigger: "a new review shows up on your Google listing.",
    offCondition: "only if you reply to them yourself.",
  },
  // ── SCOPED ON THE CALL ──────────────────────────────────────────────────
  // The 24/7 Service Agent, in a group of its own (2026-12-05). It is not a
  // "future" service: it is the one we ask about on every call. NOT called
  // "Conversation AI" anywhere on the site (Kevin, 2026-12-04).
  //
  // It picks up where Instant Lead Response and Missed Call Text‑Back stop.
  // Those send the FIRST message only; this is what carries the
  // conversation on from there. So no standard demo may show the business
  // answering a customer's question in its own words — that would be this,
  // given away for free.
  {
    id: "service-agent",
    name: "24/7 Service Agent",
    short: "24/7 Service Agent",
    group: "scoped",
    line: "When someone texts back, AI answers their questions and books them into your calendar.",
    trigger: "someone replies to a text, a chat or a DM and nobody has answered yet.",
  },

  // ── FUTURE ADDITIONAL SERVICES ──────────────────────────────────────────
  // Scoped and priced per business on the call, not part of the standard
  // build. Same demo and same treatment as everything else — only the card
  // they sit in differs. These track PHASE 2 of the offer doc's ladder
  // only, in the ladder's order. Phase 3 was dropped (2026-12-05). If the
  // ladder changes, change these.
  //
  // ⚠️ The system NEVER tells a homeowner how serious their problem is.
  // Rank urgency for the OWNER; never state it back to the customer.
  {
    id: "ai-voice-agent",
    name: "AI Voice Agent",
    short: "AI Voice Agent",
    group: "future",
    line: "AI answers the phone when nobody can, asks the caller what they need and books them in.",
    trigger: "a call comes in and nobody picks it up \u2014 or on every call, if that is what you want.",
  },
  {
    id: "photo-triage",
    name: "Photo Triage",
    short: "Photo Triage",
    group: "future",
    line: "A customer texts a photo of the damage. You get it with a note on what it shows and how urgent it is.",
    trigger: "a customer sends a photo by text, website chat or social media message.",
  },
  {
    id: "weather-triggered-campaigns",
    name: "Weather\u2011Triggered Campaigns",
    short: "Weather Triggers",
    group: "future",
    line: "After a storm, past customers who agreed to get texts from you get one the next morning.",
    trigger: "a severe weather warning is issued for the area you work in.",
  },
];

export const WORKFLOW_BY_ID: Record<string, Workflow> = Object.fromEntries(
  WORKFLOWS.map((w) => [w.id, w]),
);

export const ALWAYS = WORKFLOWS.filter((w) => w.group === "always");
export const CONDITIONAL = WORKFLOWS.filter((w) => w.group === "conditional");
export const SCOPED = WORKFLOWS.filter((w) => w.group === "scoped");
export const FUTURE = WORKFLOWS.filter((w) => w.group === "future");
