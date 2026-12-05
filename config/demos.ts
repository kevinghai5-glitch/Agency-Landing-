/**
 * THE DEMOS — what plays in the modal when a workflow card is opened.
 *
 * Every demo is the same moment shown two ways on two phones: WITH the
 * workflow, and WITHOUT it (how it goes today). "With" is what opens; the
 * visitor has to ask for "without", so every "with" film must make sense
 * on its own and show what set it off. Each version is a short film: a list
 * of timed steps that say what each phone is showing.
 *
 *   a   the phone on the left  — almost always the customer's
 *   b   the phone on the right — almost always the owner's
 *
 * A step only names what CHANGES. `notes`, `msgs`, `lines` and `web` are
 * counts: how many notifications, thread items, spoken lines or page stages
 * have happened so far. `type` types the next message on that phone into
 * the composer and sends it.
 *
 * ── RULES THIS FILE HAS TO KEEP ──────────────────────────────────────────
 *  • The stand-ins are fictional on purpose: "Apex Roofing", "Sarah
 *    Mitchell", "Mike", the 555 numbers. Never a real business or person.
 *  • No dollar figures, no prices, no percentages, no counts of jobs won.
 *    A demo shows what the workflow DOES. It never claims a result.
 *  • Nothing sent to a homeowner says how serious her problem is. Urgency
 *    is ranked for the OWNER only (see Photo Triage).
 *  • Texts only go to people who asked for one or agreed to them. Where a
 *    workflow messages a list (reactivation, weather) the caption says so.
 *  • Say "the ReclaimedHQ app" / "our platform". Never "proprietary".
 *  • The wording of every message a customer receives is the product.
 *    Change it here and it changes on the site.
 */

export type Side = "a" | "b";
export type Owner = "customer" | "you" | "tech";
export type AppKind = "messages" | "phone" | "rhq" | "mail" | "weather" | "reminders" | "social";
export type ScreenKind = "lock" | "thread" | "call" | "web" | "voice" | "calendar";

/** A notification on a lock screen. */
export interface Note {
  app: AppKind;
  title: string;
  body: string;
}

export type ThreadItem =
  | { stamp: string }
  | { from: "them" | "me"; text: string }
  | { from: "them" | "me"; photo: string };

export interface Thread {
  /** A text conversation, or a social DM. */
  kind?: "sms" | "dm";
  name: string;
  initials: string;
  handle?: string;
  items: ThreadItem[];
}

export type Web =
  | {
      /** A drawn form: estimate request, booking, cancelling, a review. */
      kind: "form";
      url: string;
      /** Not the business's own site, so no site header. */
      plain?: boolean;
      title: string;
      sub?: string;
      stars?: boolean;
      fields: { label: string; value: string }[];
      action: string;
      /** A cancel, not a send. */
      quiet?: boolean;
      done: string;
      doneSub?: string;
    }
  | {
      /** The business's website, with or without a chat box on it. */
      kind: "site";
      url: string;
      headline: string;
      blurb: string;
      hours: string;
      call: string;
      chat?: { from: "them" | "me"; text: string }[];
    }
  | {
      /** A public reviews page. */
      kind: "reviews";
      url: string;
      name: string;
      line: string;
      reviews: { name: string; stars: number; when: string; text: string; reply?: string }[];
    };

/** A day in the owner's calendar, in the ReclaimedHQ app. Hours are 24h
 *  numbers (13.5 = 1:30 PM); the grid runs 8 AM to 4 PM. */
export interface CalEvent {
  from: number;
  to: number;
  /** job: already booked. open: a gap that can be booked. new: the booking
   *  the film adds (shown once the phone's `cal` count reaches 2). */
  kind: "job" | "open" | "new";
  title: string;
  sub?: string;
  tag?: string;
}
export interface Calendar {
  when: string;
  day: string;
  events: CalEvent[];
}

/** Everything one phone CAN show in one version of a demo. */
export interface PhoneScript {
  date?: string;
  notes?: Note[];
  thread?: Thread;
  web?: Web;
  /** What is said on a call, shown one line at a time. */
  lines?: { who: string; text: string; them?: boolean }[];
  voice?: { title: string; lines: string[] };
  calendar?: Calendar;
}

export interface CallState {
  mode: "incoming" | "outgoing" | "active" | "ended";
  name: string;
  sub: string;
}

/** What one phone IS showing right now. */
export interface PhoneState {
  screen: ScreenKind;
  time: string;
  date?: string;
  notes: number;
  /** The small time on each notification ("now", "1h ago"). */
  ago?: string[];
  msgs: number;
  compose: string;
  call?: CallState;
  ringing?: boolean;
  lines: number;
  web: number;
  /** Calendar: 1 = the open gaps light up, 2 = the new booking is in. */
  cal: number;
  timer?: string;
}

export type PhonePatch = Partial<Omit<PhoneState, "call">> & { call?: Partial<CallState> };

export interface Step {
  /** Milliseconds after the step before it. */
  wait: number;
  /** Which phone the eye should be on (and the one shown on a narrow screen). */
  focus?: Side;
  a?: PhonePatch;
  b?: PhonePatch;
  buzz?: Side;
  type?: Side;
}

export interface Scenario {
  /** One line for each phone. `**Name**` is set bold. */
  captions: [string, string];
  a: PhoneScript;
  b: PhoneScript;
  steps: Step[];
}

export interface Person {
  label: string;
  owner: Owner;
}

export interface Demo {
  /** The set-up, in plain words, under the name. One short sentence: the
   *  panel follows it with "This is what happens next." where there's room. */
  sub: string;
  /** false: `sub` says what the thing IS, so no "This is what happens next." */
  next?: false;
  /** One plain sentence beside the phones, for a demo that is easy to mix
   *  up with the workflows next to it. No workflow names in it — a roofer
   *  hasn't learned them yet. */
  explain?: string;
  people: { a: Person; b: Person };
  without: Scenario;
  with: Scenario;
}

/* ── the cast ─────────────────────────────────────────────────────────── */
const BIZ = "Apex Roofing";
const HER = "Sarah Mitchell";
const HER_NUM = "(905) 555-0114";
const NEXT_NUM = "(905) 555-0177";

const SARAH: Person = { label: "Sarah’s phone", owner: "customer" };
const YOU: Person = { label: "Your phone", owner: "you" };
const PEOPLE = { a: SARAH, b: YOU };

/* ── shorthand ────────────────────────────────────────────────────────── */
const s = (wait: number, step: Omit<Step, "wait"> = {}): Step => ({ wait, ...step });
const at = (stamp: string): ThreadItem => ({ stamp });
const them = (text: string): ThreadItem => ({ from: "them", text });
const me = (text: string): ThreadItem => ({ from: "me", text });
const sms = (...items: ThreadItem[]): Thread => ({ name: BIZ, initials: "AR", items });
const dm = (...items: ThreadItem[]): Thread => ({ kind: "dm", name: BIZ, handle: "apexroofing", initials: "AR", items });
const note = (app: AppKind, title: string, body: string): Note => ({ app, title, body });
/** A text from the business, as it lands on her lock screen. */
const text = (body: string) => note("messages", BIZ, body);
/** A notification from the ReclaimedHQ app, on the owner's phone. */
const rhq = (title: string, body: string) => note("rhq", title, body);
const calling = (name: string) => ({ mode: "outgoing" as const, name, sub: "calling…" });

/* ── dates ────────────────────────────────────────────────────────────── */
const TUE = "Tuesday, October 13";
const WED = "Wednesday, October 14";
const THU = "Thursday, October 15";

/* ── the messages a customer receives (the product) ───────────────────── */
const INSTANT_TEXT =
  "Thanks Sarah — we got your request and we’ll call you shortly. Want to skip the wait? Book here: apexroofing.ca/book";
const MISSED_TEXT = "Sorry we missed you — this is Apex Roofing. What’s going on?";
const MISSED_REPLY = "Shingles came off in the storm last night.";
const AFTER_HOURS_TEXT =
  "Thanks for reaching out — we’re closed until 8:00 AM. Grab a slot here and we’ll confirm first thing: apexroofing.ca/book";
const CONFIRM_TEXT = "You’re booked for Thursday at 9:00 AM. We’ll remind you the day before. Reply C to cancel.";
const REMIND_DAY = "You’re booked for tomorrow at 9:00 AM.";
const REMIND_HOURS = "See you in a couple of hours.";
const MISSED_VISIT_TEXT = "Sorry we missed you this morning — want to grab another time? apexroofing.ca/book";
const ESTIMATE_TEXT = "Hi Sarah — any questions on the estimate we sent Tuesday?";
const ESTIMATE_TEXT_2 = "Still happy to walk you through it.";
const NURTURE_TEXT = "Hi Sarah — no pressure on the quote. If you want a second look before the fall rain, we’re around.";
const NURTURE_TEXT_2 = "Hi Sarah — Apex Roofing. We’re booking fall jobs now. Want us to hold a spot for your roof?";
const REVIEW_TEXT = "Thanks for having us out, Sarah — mind leaving a quick review? apexroofing.ca/review";
const CHAT_TEXT =
  "Hi Sarah — Apex Roofing, picking up from the chat. We can be out first thing. Book here, or reply and we’ll call: apexroofing.ca/book";
// Webchat and DMs are standard, so their replies are fixed messages, not
// answers to her question in the business's own words — that is
// the 24/7 Service Agent, which is an extra.
const CHAT_REPLY = "Thanks! Leave your number and we’ll text you.";
const DM_REPLY = "Thanks for the message! Pick a time here and we’ll confirm: apexroofing.ca/book";
const DEPOSIT_TEXT = "Here’s your deposit link for Thursday’s job: apexroofing.ca/pay";
const REACTIVATION_TEXT =
  "Hi Sarah — Apex Roofing here. We quoted your roof in the spring. If it’s still on the list, we’ve got room this month: apexroofing.ca/book";
// The 24/7 Service Agent. Her question is one a fixed message can't answer;
// the two times it offers are the two open gaps in the owner's calendar.
const AGENT_Q = "Shingles came off in the storm. Do you do repairs?";
const AGENT_OFFER = "We do. I’ve got tomorrow at 9:00 AM or 1:00 PM. Which suits you?";
const AGENT_PICK = "9, please. 14 Bronte Road.";
const AGENT_BOOKED = "Booked: tomorrow at 9:00 AM, 14 Bronte Road. See you then.";
const TOMORROW: Calendar = {
  when: "Tomorrow",
  day: "Thursday, October 15",
  events: [
    { from: 8, to: 9, kind: "job", title: "Gutter repair", sub: "Kerr St" },
    { from: 9, to: 10, kind: "open", title: "Open" },
    { from: 10, to: 12.5, kind: "job", title: "Henderson re-roof", sub: "22 Wedgewood Dr" },
    { from: 13, to: 14, kind: "open", title: "Open" },
    { from: 14.5, to: 16, kind: "job", title: "Estimate", sub: "Lakeshore Rd W" },
    {
      from: 9,
      to: 10,
      kind: "new",
      title: "Sarah Mitchell",
      sub: "14 Bronte Rd · storm repair",
      tag: "Booked by your 24/7 Service Agent",
    },
  ],
};
const PHOTO_REPLY =
  "Thanks Sarah — we’ve got your photo and the owner has seen it. The first slot tomorrow is yours if you want it: apexroofing.ca/book";
const WEATHER_TEXT =
  "Morning Sarah — Apex Roofing. Rough wind overnight. If you want us to take a look at your roof, we’ve kept slots free today: apexroofing.ca/book";
const WEATHER_REPLY = "Yes please, there’s a tile in the driveway.";

/* ── the pages she uses ───────────────────────────────────────────────── */
const estimateForm = (message: string): Web => ({
  kind: "form",
  url: "apexroofing.ca",
  title: "Get a Free Estimate",
  fields: [
    { label: "Name", value: HER },
    { label: "Phone", value: HER_NUM },
    { label: "How can we help?", value: message },
  ],
  action: "Send",
  done: "Request sent",
  doneSub: "Thanks, Sarah.",
});
const BOOK_FORM: Web = {
  kind: "form",
  url: "apexroofing.ca/book",
  title: "Book a visit",
  fields: [
    { label: "Name", value: HER },
    { label: "When", value: "Thursday, 9:00 AM" },
    { label: "What for", value: "Shingles off after the storm" },
  ],
  action: "Confirm",
  done: "You’re booked",
  doneSub: "Thursday, 9:00 AM",
};
const CANCEL_FORM: Web = {
  kind: "form",
  url: "apexroofing.ca/book",
  title: "Your booking",
  fields: [
    { label: "Name", value: HER },
    { label: "When", value: "Thursday, 9:00 AM" },
  ],
  action: "Cancel visit",
  quiet: true,
  done: "Visit cancelled",
  doneSub: "Thursday, 9:00 AM",
};
const REVIEW_FORM: Web = {
  kind: "form",
  url: "google.com",
  plain: true,
  title: BIZ,
  sub: "Rate and review",
  stars: true,
  fields: [{ label: "Your review", value: "Quick, tidy, fair." }],
  action: "Post",
  done: "Review posted",
  doneSub: "Thanks, Sarah.",
};
const SITE: Web = {
  kind: "site",
  url: "apexroofing.ca",
  headline: "Roof repair and replacement in Oakville",
  blurb: "Leaks, storm damage and full replacements. Free estimates.",
  hours: "Closed now · Opens 8:00 AM",
  call: "Call (905) 555-0198",
};
const reviews = (reply?: string): Web => ({
  kind: "reviews",
  url: "google.com",
  name: BIZ,
  line: "Roofing contractor · Oakville, ON",
  reviews: [
    { name: "Dan R.", stars: 1, when: "Today", text: "Nobody called me back." },
    { name: "Sarah M.", stars: 5, when: "Today", text: "Quick, tidy, fair.", reply },
  ],
});

const MISSED_CALL = note("phone", HER_NUM, "Missed Call");
const NOBODY_HOME = note("messages", "Mike", "At the Mitchell place. Knocked twice, nobody’s home.");
const WIND_WARNING = note("weather", "Wind warning", "Gusts to 90 km/h overnight in Oakville.");
const QUOTE_EMAIL = note("mail", BIZ, "Your roof estimate is attached.");

export const DEMOS: Record<string, Demo> = {
  // ── ANSWER ─────────────────────────────────────────────────────────────
  "instant-lead-response": {
    sub: "Someone fills in the form on your website.",
    people: PEOPLE,
    without: {
      captions: [
        "**Sarah** sends your form at 8:12 PM, hears nothing, and calls the next roofer.",
        "**You** find it in your email the next morning.",
      ],
      a: { date: TUE, web: estimateForm("Shingles off after the storm") },
      b: {
        date: TUE,
        notes: [note("mail", "Website form", `New enquiry from ${HER}, ${HER_NUM}: Shingles off after the storm`)],
      },
      steps: [
        s(0, { focus: "a", a: { screen: "web", time: "8:12" }, b: { screen: "lock", time: "8:12" } }),
        s(500, { a: { web: 1 } }),
        s(1500, { a: { web: 2 } }),
        s(1700, { a: { screen: "call", time: "8:40", call: calling(NEXT_NUM) } }),
        s(2300, { focus: "b", b: { time: "7:30", date: WED, notes: 1, ago: ["11h ago"] } }),
      ],
    },
    with: {
      captions: [
        "**Sarah** sends your form at 8:12 PM and gets a text 11 seconds later.",
        "**You** get her details on your phone. You never touched it.",
      ],
      a: {
        date: TUE,
        web: estimateForm("Shingles off after the storm"),
        notes: [text(INSTANT_TEXT)],
        thread: sms(at("Today 8:12 PM"), them(INSTANT_TEXT)),
      },
      b: {
        date: TUE,
        notes: [rhq("New lead from your website", `${HER}, ${HER_NUM}: Shingles off after the storm`)],
      },
      steps: [
        s(0, { focus: "a", a: { screen: "web", time: "8:12" }, b: { screen: "lock", time: "8:12" } }),
        s(500, { a: { web: 1 } }),
        s(1500, { a: { web: 2 } }),
        s(1500, { a: { screen: "lock" } }),
        s(900, { a: { notes: 1 }, buzz: "a" }),
        s(1800, { a: { screen: "thread", msgs: 2 } }),
        s(2000, { focus: "b", b: { notes: 1 }, buzz: "b" }),
      ],
    },
  },

  "missed-call-text-back": {
    sub: "You miss a call.",
    people: PEOPLE,
    without: {
      captions: ["**Sarah** gets voicemail and tries the next roofer.", "**You** find a missed call when you climb down."],
      a: { date: WED },
      b: { date: WED, notes: [MISSED_CALL] },
      steps: [
        s(0, {
          focus: "a",
          a: { screen: "call", time: "6:47", call: { mode: "ended", name: BIZ, sub: "Call Ended" } },
          b: { screen: "lock", time: "6:47", notes: 1 },
        }),
        s(1600, { a: { call: calling(NEXT_NUM) } }),
        s(2700, { focus: "b", b: { time: "8:15", ago: ["1h ago"] } }),
      ],
    },
    with: {
      captions: [
        "**Sarah** gets a text from you 8 seconds later, and replies.",
        "**You** have her message on your phone.",
      ],
      a: {
        date: WED,
        notes: [text(MISSED_TEXT)],
        thread: sms(at("Today 6:47 PM"), them(MISSED_TEXT), me(MISSED_REPLY)),
      },
      b: { date: WED, notes: [MISSED_CALL, rhq("New lead from a missed call", `${HER_NUM}: ${MISSED_REPLY}`)] },
      steps: [
        // Opens on the same frame as "without": her call to you has just rung out.
        s(0, {
          focus: "a",
          a: { screen: "call", time: "6:47", call: { mode: "ended", name: BIZ, sub: "Call Ended" } },
          b: { screen: "lock", time: "6:47", notes: 1 },
        }),
        s(1500, { a: { screen: "lock" } }),
        s(900, { a: { notes: 1 }, buzz: "a" }),
        s(1700, { a: { screen: "thread", msgs: 2 } }),
        s(800, { type: "a" }),
        s(1000, { focus: "b", b: { time: "6:48", notes: 2 }, buzz: "b" }),
      ],
    },
  },

  "after-hours-auto-reply": {
    sub: "Someone gets in touch after you’ve closed.",
    people: PEOPLE,
    without: {
      captions: [
        "**Sarah** writes to you at 9:40 PM and hears nothing all night.",
        "**You** open it at 8:00 AM, ten hours later.",
      ],
      a: { date: TUE, web: estimateForm("Quote for a new roof — no rush") },
      b: {
        date: TUE,
        notes: [note("mail", "Website form", `New enquiry from ${HER}, ${HER_NUM}: Quote for a new roof — no rush`)],
      },
      steps: [
        s(0, { focus: "a", a: { screen: "web", time: "9:40" }, b: { screen: "lock", time: "9:40" } }),
        s(500, { a: { web: 1 } }),
        s(1500, { a: { web: 2 } }),
        s(1700, { a: { screen: "lock", time: "11:15" } }),
        s(2000, { focus: "b", b: { time: "8:00", date: WED, notes: 1, ago: ["10h ago"] } }),
      ],
    },
    with: {
      captions: [
        "**Sarah** gets an answer at 9:40 PM with a booking link, and books herself in.",
        "**You** wake up to a booked visit.",
      ],
      a: {
        date: TUE,
        web: estimateForm("Quote for a new roof — no rush"),
        notes: [text(AFTER_HOURS_TEXT)],
        thread: sms(at("Today 9:40 PM"), them(AFTER_HOURS_TEXT), at("Wednesday 7:15 AM"), them(CONFIRM_TEXT)),
      },
      b: { date: TUE, notes: [rhq("Booked while you were closed", `${HER} · Thursday, 9:00 AM`)] },
      steps: [
        s(0, { focus: "a", a: { screen: "web", time: "9:40" }, b: { screen: "lock", time: "9:40" } }),
        s(500, { a: { web: 1 } }),
        s(1500, { a: { web: 2 } }),
        s(1500, { a: { screen: "lock" } }),
        s(900, { a: { notes: 1 }, buzz: "a" }),
        s(1800, { a: { screen: "thread", msgs: 2 } }),
        s(1900, { a: { time: "7:15", msgs: 4 } }),
        s(1800, { focus: "b", b: { time: "7:15", date: WED, notes: 1 }, buzz: "b" }),
      ],
    },
  },

  "owner-hot-lead-alert": {
    sub: "A customer says she’s ready.",
    people: PEOPLE,
    without: {
      captions: [
        "**Sarah** asks for a call, and waits by her phone.",
        "**You** don’t see it until you check your messages, two hours later.",
      ],
      a: {
        date: TUE,
        thread: sms(at("Today 8:12 PM"), them(INSTANT_TEXT), me("Yes please. Can someone call me tonight?")),
      },
      b: { date: TUE },
      steps: [
        s(0, { focus: "a", a: { screen: "thread", time: "8:13", msgs: 2 }, b: { screen: "lock", time: "8:13" } }),
        s(700, { type: "a" }),
        s(1500, { a: { time: "9:05" } }),
        s(1500, { focus: "b", b: { time: "10:14" } }),
      ],
    },
    with: {
      captions: [
        "**Sarah** asks for a call, and her phone rings a minute later. It’s you.",
        "**You** get a buzz with her name and number, and call.",
      ],
      a: {
        date: TUE,
        thread: sms(at("Today 8:12 PM"), them(INSTANT_TEXT), me("Yes please. Can someone call me tonight?")),
      },
      b: {
        date: TUE,
        notes: [
          rhq(
            "Apex Roofing · Alert",
            `Hot lead: ${HER}, ${HER_NUM} — “Shingles off after the storm.” Call her now.`,
          ),
        ],
      },
      steps: [
        s(0, { focus: "a", a: { screen: "thread", time: "8:13", msgs: 2 }, b: { screen: "lock", time: "8:13" } }),
        s(700, { type: "a" }),
        s(900, { focus: "b", b: { time: "8:14", notes: 1 }, buzz: "b" }),
        s(2200, { b: { screen: "call", call: calling(HER) } }),
        s(1400, { focus: "a", a: { screen: "call", time: "8:14", call: { mode: "incoming", name: BIZ, sub: "mobile" }, ringing: true } }),
        s(2800, { a: { ringing: false, call: { mode: "active", sub: "0:03" } }, b: { call: { mode: "active", sub: "0:03" } } }),
      ],
    },
  },

  // ── BOOK ───────────────────────────────────────────────────────────────
  "arrival-confirmation": {
    sub: "A visit gets booked.",
    people: PEOPLE,
    without: {
      captions: [
        "**Sarah** books Thursday at 9:00 AM. By Thursday she has forgotten.",
        "**You** send a crew to an empty house.",
      ],
      a: { date: TUE, web: BOOK_FORM },
      b: { date: TUE, notes: [NOBODY_HOME] },
      steps: [
        s(0, { focus: "a", a: { screen: "web", time: "4:12" }, b: { screen: "lock", time: "4:12" } }),
        s(500, { a: { web: 1 } }),
        s(1500, { a: { web: 2 } }),
        s(1700, { a: { screen: "lock", time: "9:00", date: THU } }),
        s(1900, { focus: "b", b: { time: "9:06", date: THU, notes: 1 }, buzz: "b" }),
      ],
    },
    with: {
      captions: [
        "**Sarah** gets a confirmation, then a reminder the day before and two hours before.",
        "**You** turn up, and she’s expecting you.",
      ],
      a: {
        date: TUE,
        web: BOOK_FORM,
        thread: sms(
          at("Tuesday 4:12 PM"),
          them(CONFIRM_TEXT),
          at("Wednesday 9:00 AM"),
          them(REMIND_DAY),
          at("Thursday 7:00 AM"),
          them(REMIND_HOURS),
        ),
      },
      b: { date: TUE, notes: [note("messages", "Mike", "At the Mitchell place. She’s here, we’re starting.")] },
      steps: [
        s(0, { focus: "a", a: { screen: "web", time: "4:12" }, b: { screen: "lock", time: "4:12" } }),
        s(500, { a: { web: 1 } }),
        s(1500, { a: { web: 2 } }),
        s(1500, { a: { screen: "thread", msgs: 2 } }),
        s(1700, { a: { time: "9:00", msgs: 4 } }),
        s(1700, { a: { time: "7:00", msgs: 6 } }),
        s(1900, { focus: "b", b: { time: "9:00", date: THU, notes: 1 }, buzz: "b" }),
      ],
    },
  },

  "cancellation-guard": {
    sub: "A customer cancels a booked visit.",
    people: PEOPLE,
    without: {
      captions: [
        "**Sarah** cancels on Wednesday, and still gets a reminder on Thursday morning.",
        "**You** start the day with a confused customer.",
      ],
      a: {
        date: WED,
        web: CANCEL_FORM,
        notes: [text(REMIND_HOURS)],
        thread: sms(at("Thursday 7:00 AM"), them(REMIND_HOURS), me("I cancelled this yesterday?")),
      },
      b: { date: WED, notes: [note("messages", HER, "I cancelled this yesterday?")] },
      steps: [
        s(0, { focus: "a", a: { screen: "web", time: "6:03", web: 1 }, b: { screen: "lock", time: "6:03" } }),
        s(1300, { a: { web: 2 } }),
        s(1700, { a: { screen: "lock", time: "7:00", date: THU } }),
        s(900, { a: { notes: 1 }, buzz: "a" }),
        s(1700, { a: { screen: "thread", msgs: 2 } }),
        s(700, { type: "a" }),
        s(1000, { focus: "b", b: { time: "7:02", date: THU, notes: 1 }, buzz: "b" }),
      ],
    },
    with: {
      captions: [
        "**Sarah** cancels on Wednesday. On Thursday morning her phone stays quiet.",
        "**You** know the slot is free the moment she cancels.",
      ],
      a: { date: WED, web: CANCEL_FORM },
      b: {
        date: WED,
        notes: [rhq("Visit cancelled", `${HER} · Thursday, 9:00 AM. Reminders stopped, the slot is free.`)],
      },
      steps: [
        s(0, { focus: "a", a: { screen: "web", time: "6:03", web: 1 }, b: { screen: "lock", time: "6:03" } }),
        s(1300, { a: { web: 2 } }),
        s(1300, { focus: "b", b: { notes: 1 }, buzz: "b" }),
        s(2300, { focus: "a", a: { screen: "lock", time: "7:00", date: THU } }),
      ],
    },
  },

  "missed-visit-recovery": {
    sub: "Your crew turns up and nobody’s home.",
    people: PEOPLE,
    without: {
      captions: ["**Sarah** forgot the visit, and never hears about it again.", "**You** write off the trip."],
      a: { date: THU },
      b: { date: THU, notes: [NOBODY_HOME] },
      steps: [
        s(0, { focus: "b", a: { screen: "lock", time: "9:06" }, b: { screen: "lock", time: "9:06" } }),
        s(900, { b: { notes: 1 }, buzz: "b" }),
        s(2300, { focus: "a", a: { time: "10:06" } }),
        s(1500, { a: { time: "4:30" } }),
      ],
    },
    with: {
      captions: [
        "**Sarah** gets a text an hour later, and rebooks for Monday.",
        "**You** get the job back without chasing anyone.",
      ],
      a: {
        date: THU,
        notes: [text(MISSED_VISIT_TEXT)],
        thread: sms(at("Today 10:06 AM"), them(MISSED_VISIT_TEXT), me("So sorry — Monday?")),
      },
      b: { date: THU, notes: [NOBODY_HOME, rhq("Visit rebooked", `${HER} · Monday. Same crew, same job.`)] },
      steps: [
        s(0, { focus: "b", a: { screen: "lock", time: "9:06" }, b: { screen: "lock", time: "9:06" } }),
        s(900, { b: { notes: 1 }, buzz: "b" }),
        s(2000, { focus: "a", a: { time: "10:06" } }),
        s(800, { a: { notes: 1 }, buzz: "a" }),
        s(1700, { a: { screen: "thread", msgs: 2 } }),
        s(800, { type: "a" }),
        s(1000, { focus: "b", b: { time: "1:06", notes: 2, ago: ["4h ago", "now"] }, buzz: "b" }),
      ],
    },
  },

  // ── CHASE ──────────────────────────────────────────────────────────────
  "estimate-follow-up": {
    sub: "You send a quote and the customer goes quiet.",
    people: PEOPLE,
    without: {
      captions: [
        "**Sarah** has your quote and a busy week. She hears nothing more.",
        "**You** mean to follow up, and never get to it.",
      ],
      a: { date: TUE, notes: [QUOTE_EMAIL] },
      b: { date: TUE, notes: [note("reminders", "Reminders", `Follow up with ${HER} about the quote`)] },
      steps: [
        s(0, { focus: "a", a: { screen: "lock", time: "2:30", notes: 1 }, b: { screen: "lock", time: "2:30" } }),
        s(1900, { a: { date: "Thursday, October 29", ago: ["16d ago"] } }),
        s(1900, { focus: "b", b: { date: "Thursday, October 29", notes: 1, ago: ["Overdue"] } }),
      ],
    },
    with: {
      captions: [
        "**Sarah** gets four follow-ups over sixteen days, until she replies.",
        "**You** get a buzz the moment she does.",
      ],
      a: {
        date: THU,
        notes: [text(ESTIMATE_TEXT)],
        thread: sms(
          at("Thu, Oct 15 at 10:00 AM"),
          them(ESTIMATE_TEXT),
          at("Thu, Oct 22 at 10:00 AM"),
          them(ESTIMATE_TEXT_2),
          me("Yes — can you call me about it?"),
        ),
      },
      b: {
        date: THU,
        notes: [rhq(`${HER} replied to your estimate`, "“Yes — can you call me about it?” Follow-ups stopped.")],
      },
      steps: [
        s(0, { focus: "a", a: { screen: "lock", time: "10:00" }, b: { screen: "lock", time: "10:00" } }),
        s(900, { a: { notes: 1 }, buzz: "a" }),
        s(1700, { a: { screen: "thread", msgs: 2 } }),
        s(1800, { a: { msgs: 4 } }),
        s(900, { type: "a" }),
        s(1000, { focus: "b", b: { time: "10:04", date: "Thursday, October 22", notes: 1 }, buzz: "b" }),
      ],
    },
  },

  "sixty-day-nurture": {
    sub: "A customer was interested but never booked.",
    people: PEOPLE,
    without: {
      captions: [
        "**Sarah** liked the quote and got busy. She never hears from you again.",
        "**You** are on to newer jobs.",
      ],
      a: { date: "Monday, May 4", notes: [QUOTE_EMAIL] },
      b: { date: "Monday, May 4" },
      steps: [
        s(0, {
          focus: "a",
          a: { screen: "lock", time: "10:00", notes: 1, ago: ["2w ago"] },
          b: { screen: "lock", time: "10:00" },
        }),
        s(1900, { a: { date: "Thursday, July 2", ago: ["10w ago"] } }),
        s(1900, { focus: "b", b: { date: "Thursday, July 2" } }),
      ],
    },
    with: {
      captions: [
        "**Sarah** keeps hearing from you, lightly, for sixty days.",
        "**You** hear from her the moment she’s ready.",
      ],
      a: {
        date: "Monday, May 4",
        notes: [text(NURTURE_TEXT)],
        thread: sms(
          at("Mon, May 4 at 10:00 AM"),
          them(NURTURE_TEXT),
          at("Wed, Jun 10 at 10:00 AM"),
          them(NURTURE_TEXT_2),
          me("Yes, let’s do it. Can you call me?"),
        ),
      },
      b: { date: "Monday, May 4", notes: [rhq(`${HER} replied`, "“Yes, let’s do it. Can you call me?”")] },
      steps: [
        s(0, { focus: "a", a: { screen: "lock", time: "10:00" }, b: { screen: "lock", time: "10:00" } }),
        s(900, { a: { notes: 1 }, buzz: "a" }),
        s(1700, { a: { screen: "thread", msgs: 2 } }),
        s(1900, { a: { msgs: 4 } }),
        s(1100, { type: "a" }),
        s(1000, { focus: "b", b: { time: "10:03", date: "Wednesday, June 10", notes: 1 }, buzz: "b" }),
      ],
    },
  },

  "review-request": {
    sub: "You finish a job.",
    people: PEOPLE,
    without: {
      captions: [
        "**Sarah** is happy with the job. Nobody asks, so she never leaves a review.",
        "**You** meant to ask, and forgot.",
      ],
      a: { date: "Saturday, October 17" },
      b: { date: "Saturday, October 17", notes: [note("reminders", "Reminders", `Ask ${HER} for a review`)] },
      steps: [
        s(0, { focus: "a", a: { screen: "lock", time: "10:00" }, b: { screen: "lock", time: "10:00" } }),
        s(1800, { a: { date: "Saturday, October 31" } }),
        s(1800, { focus: "b", b: { date: "Saturday, October 31", notes: 1, ago: ["Overdue"] } }),
      ],
    },
    with: {
      captions: [
        "**Sarah** gets a thank-you and a link the next morning, and leaves five stars.",
        "**You** get a new review without asking for it.",
      ],
      a: {
        date: "Saturday, October 17",
        notes: [text(REVIEW_TEXT)],
        thread: sms(at("Today 10:00 AM"), them(REVIEW_TEXT)),
        web: REVIEW_FORM,
      },
      b: {
        date: "Saturday, October 17",
        notes: [rhq("New review on Google", "★★★★★ from Sarah M. “Quick, tidy, fair.”")],
      },
      steps: [
        s(0, { focus: "a", a: { screen: "lock", time: "10:00" }, b: { screen: "lock", time: "10:00" } }),
        s(900, { a: { notes: 1 }, buzz: "a" }),
        s(1700, { a: { screen: "thread", msgs: 2 } }),
        s(1800, { a: { screen: "web", time: "7:40", date: "Tuesday, October 20" } }),
        s(500, { a: { web: 1 } }),
        s(1700, { a: { web: 2 } }),
        s(1600, { focus: "b", b: { time: "7:41", date: "Tuesday, October 20", notes: 1 }, buzz: "b" }),
      ],
    },
  },

  // ── ON UNLESS THERE'S A REASON NOT TO ──────────────────────────────────
  "webchat-capture": {
    sub: "A visitor has a question on your website.",
    people: PEOPLE,
    without: {
      captions: [
        "**Sarah** has a question at 10:20 PM, finds nobody to ask, and leaves.",
        "**You** never know she was there.",
      ],
      a: { date: TUE, web: SITE },
      b: { date: TUE },
      steps: [
        s(0, { focus: "a", a: { screen: "web", time: "10:20" }, b: { screen: "lock", time: "10:20" } }),
        s(2700, { a: { screen: "lock", time: "10:22" } }),
        s(1700, { focus: "b", b: { time: "10:22" } }),
      ],
    },
    with: {
      captions: [
        "**Sarah** asks in the chat box, gets a reply straight away, and leaves her number.",
        "**You** get a new lead, with her question attached.",
      ],
      a: {
        date: TUE,
        web: {
          ...SITE,
          chat: [
            { from: "me", text: "Do you do emergency tarping?" },
            { from: "them", text: CHAT_REPLY },
            { from: "me", text: `Sarah, ${HER_NUM}` },
          ],
        },
        thread: sms(at("Today 10:21 PM"), them(CHAT_TEXT)),
      },
      b: {
        date: TUE,
        notes: [rhq("New lead from your website chat", `Sarah, ${HER_NUM}: Do you do emergency tarping?`)],
      },
      steps: [
        s(0, { focus: "a", a: { screen: "web", time: "10:20" }, b: { screen: "lock", time: "10:20" } }),
        s(900, { a: { web: 1 } }),
        s(1300, { a: { web: 2 } }),
        s(1500, { a: { web: 3 } }),
        s(1700, { a: { screen: "thread", time: "10:21", msgs: 2 } }),
        s(2100, { focus: "b", b: { time: "10:21", notes: 1 }, buzz: "b" }),
      ],
    },
  },

  "social-dm-capture": {
    sub: "Someone messages you on Instagram or Facebook.",
    people: PEOPLE,
    without: {
      captions: [
        "**Sarah** messages you on Instagram and gets no answer.",
        "**You** find it three days later, in an inbox nobody checks.",
      ],
      a: {
        date: TUE,
        thread: dm(at("Today 7:52 PM"), me("Saw the roof you posted last week."), me("Do you do estimates in Oakville?")),
      },
      b: { date: TUE, notes: [note("social", "Instagram", "sarah.mitchell: Do you do estimates in Oakville?")] },
      steps: [
        s(0, { focus: "a", a: { screen: "thread", time: "7:52", msgs: 2 }, b: { screen: "lock", time: "7:52" } }),
        s(600, { type: "a" }),
        s(1700, { a: { time: "9:30" } }),
        s(1500, { focus: "b", b: { time: "4:10", date: "Friday, October 16", notes: 1, ago: ["3d ago"] } }),
      ],
    },
    with: {
      captions: [
        "**Sarah** messages you on Instagram and gets a reply in seconds, with a booking link.",
        "**You** get a booked visit, not an unread message.",
      ],
      a: {
        date: TUE,
        thread: dm(
          at("Today 7:52 PM"),
          me("Saw the roof you posted last week."),
          me("Do you do estimates in Oakville?"),
          them(DM_REPLY),
          me("Booked Thursday. Thanks!"),
        ),
      },
      b: { date: TUE, notes: [rhq("New booking from Instagram", `${HER} · Thursday`)] },
      steps: [
        s(0, { focus: "a", a: { screen: "thread", time: "7:52", msgs: 2 }, b: { screen: "lock", time: "7:52" } }),
        s(600, { type: "a" }),
        s(1300, { a: { msgs: 4 } }),
        s(1700, { type: "a" }),
        s(1000, { focus: "b", b: { time: "7:53", notes: 1 }, buzz: "b" }),
      ],
    },
  },

  "deposit-by-text": {
    sub: "The work is agreed and you need a deposit.",
    people: PEOPLE,
    without: {
      captions: [
        "**Sarah** means to pay, and says she’ll sort it when you’re there.",
        "**You** chase the deposit yourself, between jobs.",
      ],
      a: {
        date: TUE,
        thread: sms(
          at("Today 11:30 AM"),
          them("Hi Sarah, any chance you can send the deposit before Thursday?"),
          me("I’ll sort it when you’re here."),
        ),
      },
      b: { date: TUE, notes: [note("messages", HER, "I’ll sort it when you’re here.")] },
      steps: [
        s(0, { focus: "a", a: { screen: "thread", time: "11:30", msgs: 2 }, b: { screen: "lock", time: "11:30" } }),
        s(1100, { type: "a" }),
        s(1000, { focus: "b", b: { time: "11:42", notes: 1 }, buzz: "b" }),
      ],
    },
    with: {
      captions: [
        "**Sarah** gets a payment link by text and pays from her phone.",
        "**You** see the deposit land. Nobody chased it.",
      ],
      a: {
        date: TUE,
        notes: [text(DEPOSIT_TEXT)],
        thread: sms(at("Today 11:30 AM"), them(DEPOSIT_TEXT), me("Paid — see you Thursday.")),
      },
      b: { date: TUE, notes: [rhq("Deposit received", `${HER} · Thursday’s job`)] },
      steps: [
        s(0, { focus: "a", a: { screen: "lock", time: "11:30" }, b: { screen: "lock", time: "11:30" } }),
        s(900, { a: { notes: 1 }, buzz: "a" }),
        s(1700, { a: { screen: "thread", msgs: 2 } }),
        s(1400, { a: { time: "11:39" }, type: "a" }),
        s(1000, { focus: "b", b: { time: "11:39", notes: 1 }, buzz: "b" }),
      ],
    },
  },

  "database-reactivation": {
    sub: "You have a list of people you quoted who never booked.",
    people: PEOPLE,
    without: {
      captions: [
        "**Sarah** got a quote from you in the spring, and hasn’t heard from you since.",
        "**You** have a list of people like her, and no time to call them.",
      ],
      a: { date: "Monday, October 5" },
      b: { date: "Monday, October 5", notes: [note("reminders", "Reminders", "Call back the spring quotes")] },
      steps: [
        s(0, {
          focus: "a",
          a: { screen: "lock", time: "10:00" },
          b: { screen: "lock", time: "10:00", notes: 1, ago: ["Overdue"] },
        }),
        s(1800, { a: { date: "Monday, October 12" } }),
        s(1700, { focus: "b", b: { date: "Monday, October 12" } }),
      ],
    },
    with: {
      captions: [
        "**Sarah** said you could text her. She gets one about the roof she never booked.",
        "**You** get her reply as a new lead. Nobody made a call.",
      ],
      a: {
        date: "Monday, October 5",
        notes: [text(REACTIVATION_TEXT)],
        thread: sms(at("Today 10:00 AM"), them(REACTIVATION_TEXT), me("It is. Can you do next week?")),
      },
      b: { date: "Monday, October 5", notes: [rhq("Reply from a past quote", `${HER}: It is. Can you do next week?`)] },
      steps: [
        s(0, { focus: "a", a: { screen: "lock", time: "10:00" }, b: { screen: "lock", time: "10:00" } }),
        s(900, { a: { notes: 1 }, buzz: "a" }),
        s(1700, { a: { screen: "thread", msgs: 2 } }),
        s(1900, { a: { time: "10:26" }, type: "a" }),
        s(1000, { focus: "b", b: { time: "10:26", notes: 1 }, buzz: "b" }),
      ],
    },
  },

  "review-response": {
    sub: "New reviews land on your Google listing.",
    people: { a: { label: "A customer’s phone", owner: "customer" }, b: YOU },
    without: {
      captions: [
        "**Customers** read a one-star review with no answer from you.",
        "**You** don’t know either review is there.",
      ],
      a: { date: TUE, web: reviews() },
      b: { date: TUE },
      steps: [
        s(0, { focus: "a", a: { screen: "web", time: "9:05" }, b: { screen: "lock", time: "9:05" } }),
        s(2800, { focus: "b" }),
        s(1500, { b: { time: "5:40" } }),
      ],
    },
    with: {
      captions: [
        "**Customers** see you thank a five-star review the same morning.",
        "**You** get the one-star as a draft. Nothing posts until you say so.",
      ],
      a: { date: TUE, web: reviews("Thanks, Sarah. Glad we could get it sorted for you.") },
      b: {
        date: TUE,
        notes: [
          rhq("New review · 5★", "5★ from Sarah M. — replied in your voice, already posted."),
          rhq("New review · 1★", "1★ — draft ready. Nothing posts until you say so. Reply YES to post it."),
        ],
      },
      steps: [
        s(0, { focus: "a", a: { screen: "web", time: "9:05" }, b: { screen: "lock", time: "9:05" } }),
        s(1500, { a: { web: 1 } }),
        s(2000, { focus: "b", b: { notes: 1 }, buzz: "b" }),
        s(1600, { b: { notes: 2 }, buzz: "b" }),
      ],
    },
  },

  // ── FUTURE ADDITIONAL SERVICES ─────────────────────────────────────────
  // "Without it" here is the standard build: the first text goes out, and
  // her reply waits for you.
  "service-agent": {
    sub: "Trained on your business. Connected to your calendar. Answers and books, 24/7.",
    next: false,
    explain:
      "Without this, she gets one automatic text and then waits for you to call her back. With it, she gets her questions answered like you would answer them, and gets booked into your calendar, any time of day.",
    people: PEOPLE,
    without: {
      captions: [
        "**Sarah** gets your first text and asks if you do repairs. Nobody answers.",
        "**You** see her question an hour later, after she’s called someone else.",
      ],
      a: { date: WED, thread: sms(at("Today 6:47 PM"), them(MISSED_TEXT), me(AGENT_Q)) },
      b: { date: WED, notes: [rhq("New lead from a missed call", `${HER_NUM}: ${AGENT_Q}`)] },
      steps: [
        s(0, { focus: "a", a: { screen: "thread", time: "6:47", msgs: 2 }, b: { screen: "lock", time: "6:47" } }),
        s(700, { type: "a" }),
        s(1000, { focus: "b", b: { time: "6:48", notes: 1 }, buzz: "b" }),
        s(2000, { focus: "a", a: { time: "7:20" } }),
        s(1500, { a: { screen: "call", call: calling(NEXT_NUM) } }),
        s(2200, { focus: "b", b: { time: "8:15", ago: ["1h ago"] } }),
      ],
    },
    with: {
      captions: [
        "**Sarah** asks if you do repairs. It knows you do, and offers her the two times your calendar has open.",
        "**You** find her booked into the 9:00\u00a0AM gap. Nobody picked up a phone.",
      ],
      a: {
        date: WED,
        thread: sms(at("Today 6:47 PM"), them(MISSED_TEXT), me(AGENT_Q), them(AGENT_OFFER), me(AGENT_PICK), them(AGENT_BOOKED)),
      },
      b: { date: WED, calendar: TOMORROW },
      steps: [
        s(0, { focus: "a", a: { screen: "thread", time: "6:47", msgs: 2 }, b: { screen: "calendar", time: "6:47" } }),
        s(700, { type: "a" }),
        // It checks the calendar: the open gaps light up on the owner's phone.
        s(1000, { focus: "b", b: { cal: 1 } }),
        s(1900, { focus: "a", a: { msgs: 4 } }),
        s(1400, { a: { time: "6:48" }, type: "a" }),
        s(1100, { a: { msgs: 6 } }),
        s(1300, { focus: "b", b: { time: "6:48", cal: 2 }, buzz: "b" }),
      ],
    },
  },

  "ai-voice-agent": {
    sub: "A call comes in and nobody can pick up.",
    people: PEOPLE,
    without: {
      captions: ["**Sarah** calls at 7:38 PM, gets voicemail, and hangs up.", "**You** see a missed call after dinner."],
      a: { date: TUE },
      b: { date: TUE, notes: [MISSED_CALL] },
      steps: [
        s(0, { focus: "a", a: { screen: "call", time: "7:38", call: calling(BIZ) }, b: { screen: "lock", time: "7:38" } }),
        s(1900, { a: { call: { mode: "ended", sub: "Call Ended" } }, b: { notes: 1 } }),
        s(2300, { focus: "b", b: { time: "8:50", ago: ["1h ago"] } }),
      ],
    },
    with: {
      captions: [
        "**Sarah** is answered on the second ring, and booked in before she hangs up.",
        "**You** get the job on your phone. You never picked up.",
      ],
      a: {
        date: TUE,
        lines: [
          { who: BIZ, them: true, text: "Apex Roofing, good evening. What can I help you with?" },
          { who: "Sarah", text: "Hi — I’ve got water coming through the ceiling in the back bedroom." },
          {
            who: BIZ,
            them: true,
            text: "Let me get someone out to you. Can I take the address, and I’ll find you the earliest slot we have?",
          },
          { who: "Sarah", text: "Yes please — 14 Bronte Road." },
          {
            who: BIZ,
            them: true,
            text: "Booked for tomorrow 8am, and I’m flagging it to the owner now. You’ll get a text confirmation in a moment.",
          },
        ],
      },
      b: {
        date: TUE,
        notes: [
          rhq(
            "Call answered and booked",
            `${HER}, 14 Bronte Road. Water through the ceiling, back bedroom. Booked tomorrow 8am.`,
          ),
        ],
      },
      steps: [
        s(0, { focus: "a", a: { screen: "call", time: "7:38", call: calling(BIZ) }, b: { screen: "lock", time: "7:38" } }),
        s(1300, { a: { call: { mode: "active", sub: "0:02" }, lines: 1 } }),
        s(2000, { a: { call: { sub: "0:08" }, lines: 2 } }),
        s(2200, { a: { call: { sub: "0:15" }, lines: 3 } }),
        s(2600, { a: { call: { sub: "0:27" }, lines: 4 } }),
        s(1500, { a: { call: { sub: "2:04" }, lines: 5 } }),
        s(3000, { a: { call: { mode: "ended", sub: "2:10" } } }),
        s(900, { focus: "b", b: { time: "7:41", notes: 1 }, buzz: "b" }),
      ],
    },
  },

  "photo-triage": {
    sub: "A customer texts you a photo of the damage.",
    people: PEOPLE,
    without: {
      captions: [
        "**Sarah** sends a photo of her roof at 6:02 AM, and waits.",
        "**You** get to it when you get to your inbox.",
      ],
      a: { date: WED, thread: sms(at("Today 6:02 AM"), { from: "me", photo: "/img/demo-photo.jpg" }) },
      b: { date: WED, notes: [note("messages", HER, "Attachment: 1 Image")] },
      steps: [
        s(0, { focus: "a", a: { screen: "thread", time: "6:02", msgs: 1 }, b: { screen: "lock", time: "6:02" } }),
        s(900, { a: { msgs: 2 } }),
        s(1200, { b: { notes: 1 } }),
        s(1400, { a: { time: "9:30" } }),
        s(1500, { focus: "b", b: { time: "11:40", ago: ["5h ago"] } }),
      ],
    },
    with: {
      captions: [
        "**Sarah** gets an answer and a time, so she stops ringing round.",
        "**You** get it first, read and ranked, before you’ve opened the van door.",
      ],
      a: {
        date: WED,
        thread: sms(at("Today 6:02 AM"), { from: "me", photo: "/img/demo-photo.jpg" }, them(PHOTO_REPLY)),
      },
      b: {
        date: WED,
        notes: [
          rhq("Top of your morning", `${HER}, 14 Bronte Road. Ridge tiles off, felt torn, open to weather.`),
          rhq(HER, `She’s been offered the first slot tomorrow and knows you’ve seen it. Call her: ${HER_NUM}`),
        ],
      },
      steps: [
        s(0, { focus: "a", a: { screen: "thread", time: "6:02", msgs: 1 }, b: { screen: "lock", time: "6:02" } }),
        s(900, { a: { msgs: 2 } }),
        s(1500, { focus: "b", b: { notes: 1 }, buzz: "b" }),
        s(2100, { focus: "a", a: { msgs: 3 } }),
        s(2300, { focus: "b", b: { notes: 2 }, buzz: "b" }),
      ],
    },
  },

  "weather-triggered-campaigns": {
    sub: "A storm comes through your area overnight.",
    people: PEOPLE,
    without: {
      captions: [
        "**Sarah** wakes up to a tile in the driveway, and calls the first roofer she finds.",
        "**You** never hear from her.",
      ],
      a: { date: WED, notes: [WIND_WARNING] },
      b: { date: WED, notes: [WIND_WARNING] },
      steps: [
        s(0, {
          focus: "a",
          a: { screen: "lock", time: "3:14", notes: 1 },
          b: { screen: "lock", time: "3:14", notes: 1 },
        }),
        s(1800, { a: { time: "7:10", ago: ["4h ago"] } }),
        s(1400, { a: { screen: "call", call: calling(NEXT_NUM) } }),
        s(2300, { focus: "b", b: { time: "7:10", ago: ["4h ago"] } }),
      ],
    },
    with: {
      captions: [
        "**Sarah** opted in to texts from you. At 7:00 AM, not 3:00 AM, she gets one.",
        "**You** get her reply as a new lead.",
      ],
      a: {
        date: WED,
        notes: [WIND_WARNING, text(WEATHER_TEXT)],
        thread: sms(at("Today 7:00 AM"), them(WEATHER_TEXT), me(WEATHER_REPLY)),
      },
      b: { date: WED, notes: [WIND_WARNING, rhq("Reply to your storm text", `${HER}: ${WEATHER_REPLY}`)] },
      steps: [
        s(0, {
          focus: "a",
          a: { screen: "lock", time: "3:14", notes: 1 },
          b: { screen: "lock", time: "3:14", notes: 1 },
        }),
        s(1800, { a: { time: "7:00", ago: ["4h ago"] } }),
        s(900, { a: { notes: 2, ago: ["4h ago", "now"] }, buzz: "a" }),
        s(1900, { a: { screen: "thread", msgs: 2 } }),
        s(900, { type: "a" }),
        s(1000, { focus: "b", b: { time: "7:06", notes: 2, ago: ["4h ago", "now"] }, buzz: "b" }),
      ],
    },
  },

  "voice-notes-to-crm": {
    sub: "Your tech finishes a job.",
    people: { a: { label: "Your tech’s phone", owner: "tech" }, b: YOU },
    without: {
      captions: [
        "**Your tech** finishes at 4:48 PM and drives to the next job.",
        "**You** are still piecing the day together at nine that night.",
      ],
      a: { date: THU },
      b: { date: THU, notes: [note("messages", "Mike", "Bronte Road’s done. I’ll fill you in tomorrow.")] },
      steps: [
        s(0, { focus: "a", a: { screen: "lock", time: "4:48" }, b: { screen: "lock", time: "4:48" } }),
        s(2000, { a: { time: "5:20" } }),
        s(1500, { focus: "b", b: { time: "9:02", notes: 1 }, buzz: "b" }),
      ],
    },
    with: {
      captions: [
        "**Your tech** talks for thirty seconds in the driveway.",
        "**You** get the job written up, and the new lead he mentioned.",
      ],
      a: {
        date: THU,
        voice: {
          title: "14 Bronte Road",
          lines: [
            "“Valley flashing replaced, all good.”",
            "“She asked about the garage roof.”",
            "“Tell the office she pays Friday.”",
          ],
        },
      },
      b: {
        date: THU,
        notes: [
          rhq("Job updated · 14 Bronte Road", "Work done: valley flashing replaced. Note for the office: paying Friday."),
          rhq("New lead", "New opportunity spotted — garage roof. Card opened in New Lead."),
        ],
      },
      steps: [
        s(0, { focus: "a", a: { screen: "voice", time: "4:48", timer: "0:00" }, b: { screen: "lock", time: "4:48" } }),
        s(900, { a: { lines: 1, timer: "0:09" } }),
        s(1400, { a: { lines: 2, timer: "0:19" } }),
        s(1400, { a: { lines: 3, timer: "0:30" } }),
        s(1800, { focus: "b", b: { time: "4:49", notes: 1 }, buzz: "b" }),
        s(1600, { b: { notes: 2 }, buzz: "b" }),
      ],
    },
  },
};
