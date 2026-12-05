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
    line: "The board every enquiry lands on, from New Lead through to Won or Lost.",
  },
  {
    name: "Call Tracking",
    line: "Measures the calls, and produces the numbers in your monthly report.",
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
    line: "Someone fills in your form, they get a text and an email in under a minute.",
    trigger: "a contact form is submitted on your website.",
  },
  {
    id: "missed-call-text-back",
    job: "answer",
    name: "Missed Call Text‑Back",
    short: "Missed Call Text‑Back",
    group: "always",
    line: "A call is missed, they get a text before they dial the next result.",
    trigger: "a call to your business rings out unanswered.",
  },
  {
    id: "after-hours-auto-reply",
    job: "answer",
    name: "After‑Hours Auto‑Reply",
    short: "After‑Hours Auto‑Reply",
    group: "always",
    line: "Evenings and weekends answered. Emergencies get a call back, not a closed sign.",
    trigger: "anyone contacts you outside your business hours.",
  },
  {
    id: "owner-hot-lead-alert",
    job: "answer",
    name: "Owner Hot‑Lead Alert",
    short: "Owner Hot‑Lead",
    group: "always",
    line: "Strong buying signal, your phone buzzes, you call while they're still holding theirs.",
    trigger: "a card reaches Qualified — or someone replies to an estimate chase.",
  },
  {
    id: "arrival-confirmation",
    job: "book",
    name: "Arrival Confirmation + Reminders",
    short: "Arrival Confirmation",
    group: "always",
    line: "Confirmation, then reminders 24 hours and 2 hours before you're due out.",
    trigger: "a visit is booked, by you or by them.",
  },
  {
    id: "cancellation-guard",
    job: "book",
    name: "Cancellation Guard",
    short: "Cancellation Guard",
    group: "always",
    line: "A cancelled job stops its own reminders. Nobody gets a text about a visit that isn't happening.",
    trigger: "a booked visit is cancelled.",
  },
  {
    id: "missed-visit-recovery",
    job: "book",
    name: "Missed Visit Recovery",
    short: "Missed Visit Recovery",
    group: "always",
    line: "Your crew turns up and nobody's home. It rebooks them instead of writing off the trip.",
    trigger: "your crew arrives and nobody’s home.",
  },
  {
    id: "estimate-follow-up",
    job: "chase",
    name: "Estimate Follow‑Up",
    short: "Estimate Follow‑Up",
    group: "always",
    line: "Quote sent and gone quiet: four follow-ups over sixteen days, then it hands off.",
    trigger: "you move the card into the Quote Sent stage.",
  },
  {
    id: "sixty-day-nurture",
    job: "chase",
    name: "60‑Day Nurture",
    short: "60‑Day Nurture",
    group: "always",
    line: "Quoted in spring, closes in the fall. It keeps the conversation alive that long.",
    trigger: "she was interested but never booked — or Estimate Follow‑Up handed her over on day 16.",
  },
  {
    id: "review-request",
    job: "chase",
    name: "Review Request",
    short: "Review Request",
    group: "always",
    line: "Job finished, review asked for, automatically, while they still like you.",
    trigger: "a job is marked Won.",
  },

  // ── THE FIVE — ON BY DEFAULT, OFF ONLY FOR THE REASON WRITTEN ON THEM ───
  {
    id: "webchat-capture",
    name: "Webchat Capture",
    short: "Webchat Capture",
    group: "conditional",
    line: "A visitor's question on your site becomes a text conversation.",
    trigger: "someone types into the chat box on your website.",
    offCondition: "only if the widget can’t go on your website.",
  },
  {
    id: "social-dm-capture",
    name: "Social DM Capture",
    short: "Social DM Capture",
    group: "conditional",
    line: "Instagram and Facebook messages answered like any other enquiry.",
    trigger: "a message arrives on your Instagram or Facebook.",
    offCondition: "only if you have no social accounts at all.",
  },
  {
    id: "deposit-by-text",
    name: "Deposit by Text",
    short: "Deposit by Text",
    group: "conditional",
    line: "A payment link by text the moment the work is agreed.",
    trigger: "you mark a deposit as due.",
    offCondition: "only if you take payment in person and never ask for deposits.",
  },
  {
    id: "database-reactivation",
    name: "Database Reactivation",
    short: "Database Reactivation",
    group: "conditional",
    line: "Everyone you quoted last spring who never called back, worked with three touches.",
    trigger: "a list of people you already quoted is loaded, once.",
    offCondition: "only if there’s no list to work.",
  },
  {
    id: "review-response",
    name: "Review Response",
    short: "Review Response",
    group: "conditional",
    line: "Reviews get replied to. Negative ones get drafted for you, never posted.",
    trigger: "a new review lands on your Google listing.",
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
    line: "When someone texts back, it answers, asks what it needs to and books them in.",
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
    line: "Picks up when nobody can. Qualifies and books by voice, not just text.",
    trigger: "a call comes in and nobody picks it up \u2014 or on every call, if that is what you want.",
  },
  {
    id: "photo-triage",
    name: "Photo Triage",
    short: "Photo Triage",
    group: "future",
    line: "She sends a photo of the damage. It reaches you read, ranked and in order.",
    trigger: "a photo arrives by text, webchat or social DM.",
  },
  {
    id: "weather-triggered-campaigns",
    name: "Weather\u2011Triggered Campaigns",
    short: "Weather Triggers",
    group: "future",
    line: "A storm comes through. Past customers who opted in hear from you the same morning.",
    trigger: "a severe weather warning lands for the area you work in.",
  },
];

export const WORKFLOW_BY_ID: Record<string, Workflow> = Object.fromEntries(
  WORKFLOWS.map((w) => [w.id, w]),
);

export const ALWAYS = WORKFLOWS.filter((w) => w.group === "always");
export const CONDITIONAL = WORKFLOWS.filter((w) => w.group === "conditional");
export const SCOPED = WORKFLOWS.filter((w) => w.group === "scoped");
export const FUTURE = WORKFLOWS.filter((w) => w.group === "future");
