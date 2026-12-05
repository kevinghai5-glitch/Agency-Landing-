/**
 * The INTERNAL LEAKS QUIZ — questions, severities, leak rates, and all
 * result copy. This file plus config/verticals.ts is the entire tuning
 * surface: no math constants live anywhere else.
 *
 * Each question maps 1:1 to a system we build — the walkthrough converts
 * answer → fix, so the `system` field is the bridge to the sales
 * conversation, and the transformation block's after-lines describe that
 * system live.
 *
 * ── BENCHMARKS the rates below are grounded in (source names, kept here so
 *    the numbers stay defensible when tuned) ──────────────────────────────
 *  - CallRail missed-call research: roughly 27–29% of inbound calls to
 *    local service businesses go unanswered; ~85% of callers who reach
 *    voicemail don't leave a message — they dial the next result.
 *  - MIT Lead Response study (popularized via Harvard Business Review):
 *    contacting a web lead within 5 minutes vs. 30+ makes qualifying
 *    contact dramatically more likely; response the next day is close to
 *    starting over.
 *  - Follow-up pattern (industry sales studies, framed as a pattern, no
 *    fake precision): most businesses stop after a single follow-up;
 *    close to half of unclosed quotes never get one at all.
 *
 * RATES: each severity maps to a [LOW, HIGH] estimate of the FRACTION OF
 * TOTAL MONTHLY ENQUIRIES lost to that leak. Channel mix (what share of
 * leads are calls vs forms vs bookings) is folded into the rate — that
 * keeps the math one multiplication: enquiries × rate = jobs lost. The
 * numbers are deliberately conservative: better to undershoot and be
 * believed. Severity 0 is best practice = no loss.
 *
 * "Don't know / don't track" options are FINDINGS, not nulls: they carry
 * `untracked: true`, count at the second-worst severity (2), and render
 * with an assumption label plus the you're-not-measuring-this line.
 *
 * ⚠️ QUESTION SIX IS NOT THE PAST-CUSTOMERS QUESTION (Zoom SOP p.16).
 * Six is THIS year's enquiries going cold — someone who contacted them
 * recently and drifted — and it prices the Lead Nurture gap, which is in
 * every build. Past customers and old quotes is a SCOPE question asked
 * once on the call (§7.1); it decides whether Database Reactivation gets
 * built at all. Asking it here too would run the same answer through the
 * arithmetic twice and print a duplicate row.
 */

export type Severity = 0 | 1 | 2 | 3;

export interface QuizOption {
  label: string;
  severity: Severity;
  untracked?: boolean;
}

export interface QuizQuestion {
  id: string;
  /** Two or three words for the scan's step rail. */
  short: string;
  /** The system we build for this leak — the walkthrough's answer→fix map. */
  system: string;
  question: string;
  /** Ordered best-practice → worst. */
  options: QuizOption[];
  /** [lo, hi] loss per severity 1–3, as a fraction of monthly enquiries. */
  rates: Record<1 | 2 | 3, [number, number]>;
  /** Their answer restated as fact, per severity. */
  restate: Partial<Record<1 | 2 | 3, string>>;
  restateUntracked?: string;
  /** How the lead is lost — one line. */
  mechanism: string;
  /** Honest acknowledgment when the answer is best practice. */
  clean: string;
  /** Transformation block: before-state per answer bucket, after-state fixed. */
  beforeMild: string;
  beforeBad: string;
  beforeUntracked?: string;
  after: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "after-hours",
    short: "After hours",
    system: "24/7 instant lead response",
    question:
      "Someone fills out your form or calls at 8pm on a Tuesday. What happens between then and the next morning?",
    options: [
      { label: "Something answers them within minutes", severity: 0 },
      { label: "They get voicemail, we call back next morning", severity: 1 },
      { label: "Nothing until someone checks", severity: 2 },
      { label: "Honestly not sure", severity: 2, untracked: true },
    ],
    rates: { 1: [0.01, 0.025], 2: [0.03, 0.06], 3: [0.03, 0.06] },
    restate: {
      1: "You said after-hours leads get voicemail and wait for a morning callback.",
      2: "You said after-hours leads wait until someone checks.",
    },
    restateUntracked: "You're not sure what happens to after-hours leads.",
    mechanism:
      "Evenings are when homeowners finally have time to deal with this. If they can't reach you, they book whoever answers.",
    clean: "Your after-hours replies sound good. You're not losing leads here.",
    beforeMild: "After-hours leads wait for a morning callback",
    beforeBad: "Leads wait overnight",
    beforeUntracked: "Nobody knows what happens after hours",
    after: "Every lead answered in seconds, 24/7",
  },
  {
    id: "missed-calls",
    short: "Missed calls",
    system: "missed-call text-back",
    question:
      "During a busy day a call comes in and nobody can grab it. Does anything happen automatically, or is it on someone to call back?",
    options: [
      { label: "They get a text back automatically", severity: 0 },
      { label: "Someone calls back when they're free", severity: 1 },
      {
        label: "They hit voicemail and we hope they leave a message",
        severity: 2,
      },
      { label: "No idea how many we miss", severity: 2, untracked: true },
    ],
    rates: { 1: [0.015, 0.03], 2: [0.04, 0.07], 3: [0.04, 0.07] },
    restate: {
      1: "You said missed calls get a callback when someone can get to it.",
      2: "You said missed calls hit voicemail and you hope they leave a message.",
    },
    restateUntracked: "You don't know how many calls you're missing.",
    mechanism:
      "Most callers who get voicemail don't leave a message. They call another company instead.",
    clean: "Missed calls already get a text back. You're not losing leads here.",
    beforeMild: "Missed calls wait for a callback",
    beforeBad: "Missed calls vanish",
    beforeUntracked: "Nobody counts the missed calls",
    after: "Every missed call gets an instant text back",
  },
  {
    id: "speed-to-lead",
    short: "Response speed",
    system: "instant form-fill response",
    question:
      "An enquiry comes in during the day. Realistically, how long before someone gets back to them?",
    options: [
      { label: "Under five minutes", severity: 0 },
      { label: "Within a few hours", severity: 1 },
      { label: "Later that day, or the next", severity: 2 },
      { label: "We don't track it", severity: 2, untracked: true },
    ],
    rates: { 1: [0.01, 0.025], 2: [0.03, 0.06], 3: [0.03, 0.06] },
    restate: {
      1: "You said daytime leads wait a few hours for a reply.",
      2: "You said daytime leads wait until later that day, or the next day.",
    },
    restateUntracked: "You're not tracking how fast leads get answered.",
    mechanism:
      "Someone who fills out a form wants to talk now. By tomorrow, they've usually talked to another company.",
    clean: "Website forms get answered within five minutes. That's how it should work.",
    beforeMild: "Website forms wait hours for a reply",
    beforeBad: "Website forms wait days for a reply",
    beforeUntracked: "Nobody tracks response time",
    after: "Every website form answered in under five minutes",
  },
  {
    id: "quote-follow-up",
    short: "Quote follow-up",
    system: "automated quote follow-up",
    question:
      "You send a quote and they go quiet. Does anything chase them, or is it on whoever remembers?",
    options: [
      { label: "An automatic sequence chases them", severity: 0 },
      { label: "One follow-up, if someone remembers", severity: 1 },
      { label: "Usually nothing", severity: 2 },
      { label: "Nothing — we move on", severity: 3 },
    ],
    rates: { 1: [0.015, 0.03], 2: [0.035, 0.06], 3: [0.05, 0.09] },
    restate: {
      1: "You said quotes get one follow-up — if someone remembers.",
      2: "You said quotes with no reply usually don't get followed up.",
      3: "You said quotes with no reply don't get followed up. You move on.",
    },
    mechanism:
      "A quote with no reply isn't a no. Usually, nobody followed up a second time.",
    clean: "Your quote follow-up sounds good. You're not losing leads here.",
    beforeMild: "Quotes get one follow-up, sometimes",
    beforeBad: "Quotes with no reply get dropped",
    after: "Every quote followed up until it's a yes or a no",
  },
  {
    id: "no-shows",
    short: "No-shows",
    system: "booking reminders + no-show recovery",
    question:
      "Someone books and doesn't turn up. Does anything go out before to remind them, or after to get them rebooked?",
    options: [
      { label: "Reminders before, a rebooking text after", severity: 0 },
      { label: "We call if we notice", severity: 1 },
      { label: "Nothing", severity: 2 },
      { label: "We don't track no-shows", severity: 2, untracked: true },
    ],
    rates: { 1: [0.01, 0.02], 2: [0.025, 0.05], 3: [0.025, 0.05] },
    restate: {
      1: "You said no-shows get a call if somebody notices.",
      2: "You said no-shows get nothing.",
    },
    restateUntracked: "You're not tracking no-shows at all.",
    mechanism:
      "A no-show already wanted the appointment. If nobody contacts them, they don't come back.",
    clean: "Bookings get reminders and no-shows get rebooked. You're not losing leads here.",
    beforeMild: "No-shows get a call if someone notices",
    beforeBad: "No-shows never hear from you again",
    beforeUntracked: "No-shows aren't even counted",
    after: "Every booking confirmed and reminded, and every no-show rebooked",
  },
  {
    id: "went-cold",
    short: "Went cold",
    system: "60-day lead nurture",
    question:
      "Someone gets in touch, you speak, and they don't book — not a no, just nothing. A month later, has anything gone back out to them?",
    options: [
      { label: "They're on a nurture sequence for weeks after", severity: 0 },
      { label: "Sometimes, if someone thinks of it", severity: 1 },
      { label: "No — that one's finished", severity: 2 },
      {
        label: "Not sure we'd even know who they were",
        severity: 2,
        untracked: true,
      },
    ],
    rates: { 1: [0.015, 0.03], 2: [0.035, 0.07], 3: [0.035, 0.07] },
    restate: {
      1: "You said leads who stop replying only hear from you if someone remembers.",
      2: "You said a lead who stops replying is given up on.",
    },
    restateUntracked: "You said you couldn't list the leads who stopped replying.",
    mechanism:
      "Roofing and restoration jobs take a long time to close. Someone who contacts you in March often books in September, with whoever kept in touch.",
    clean: "Leads who stop replying keep getting follow-ups. Most businesses give up on them.",
    beforeMild: "Old leads only hear from you if someone remembers",
    beforeBad: "Leads who stop replying are given up on",
    beforeUntracked: "Nobody knows which leads stopped replying",
    after: "Every lead who stops replying gets follow-ups for sixty days",
  },
];

/** Rendered under every untracked (assumed) finding. */
export const UNTRACKED_LINE =
  "You're not tracking this. The problems nobody tracks are usually the biggest ones.";

/**
 * Believability caps (see lib/quizMath.ts). Booked revenue for the trade
 * is estimated from its own profile — enquiries × CLOSE_RATE × job value —
 * and the total loss may not exceed CAP_LO_SHARE / CAP_HI_SHARE of it.
 * When either trips, ALL ranges compress together and the copy adds
 * "conservatively" framing: better to undershoot and be believed.
 */
export const CLOSE_RATE = 0.3;
export const CAP_LO_SHARE = 0.3;
export const CAP_HI_SHARE = 0.55;
