import type { Faq } from "./faq";

/**
 * THE WORKFLOW PAGES — /what-we-do/{id}, one page per workflow in
 * config/workflows.ts. The card's name, trigger and "comes off" line come
 * from there and the With it / Without it lines from config/demos.ts; this
 * file holds only what the page adds: its search title, the opening
 * paragraph, how it works (in order) and the questions owners ask about it.
 *
 * Written 2026-12-05 from the demos and the offer as the site states it
 * (Kevin: "just write all of it, it's all true").
 *
 * ⚠️ PLAIN, BORING ENGLISH (Kevin, 2026-12-05: "explain it as if they're
 * 2 years old, not leaving them assuming"). Say exactly what happens and
 * who does it. No idioms, no British phrasing ("ringing round"), no clever
 * lines, no jargon a roofer would have to work out. If a word needs
 * explaining (Qualified, Quote Sent), explain it.
 *
 * THE COPY RULES BIND IT TOO:
 *  • No prices or dollar figures. No invented results, stats or reviews.
 *  • No counts in any heading, label or button.
 *  • Never "Conversation AI". The add-on is the 24/7 Service Agent.
 *  • The standard workflows send a FIXED first message. Only the Service
 *    Agent answers a customer's question in the business's own words.
 *  • Texts go only to people who contacted you or agreed to get texts.
 *  • The system never tells a homeowner how serious their problem is.
 *  • How anything connects to a business's own tools is confirmed on the
 *    call, never promised here.
 *
 * Every workflow in config/workflows.ts needs an entry here (the type
 * below makes a missing one a build error).
 */
export interface WorkflowPage {
  /** The search phrase the page is written for (plain hyphens). Becomes
   *  "{seo} — ReclaimedHQ" in the title. */
  seo: string;
  /** Meta description: what it does, for whom. Under ~160 characters. */
  description: string;
  /** The paragraph under the heading. */
  lede: string;
  /** How it works, in order. Short sentences. */
  steps: string[];
  /** Questions owners ask about this one. */
  faq: Faq[];
  /** The workflows it works with — linked at the foot of the page. */
  related: string[];
}

const AGENT_NOTE =
  "The text is the same every time, written for your business before it goes live. It doesn't answer questions. If you want AI to text back and forth with them, answer their questions and book them in, that's the 24/7 Service Agent, an add-on we talk about on the call.";

export const WORKFLOW_PAGES: Record<string, WorkflowPage> = {
  // ── ANSWER ────────────────────────────────────────────────────────────
  "instant-lead-response": {
    related: ["missed-call-text-back", "after-hours-auto-reply", "service-agent"],
    seo: "Instant Lead Response for Home Service Businesses",
    description:
      "When someone fills out the form on your website, they get a text and an email from your business in under a minute, even while you're on a job.",
    lede: "When someone fills out the contact form on your website, they get a text and an email from your business in under a minute. The text has a link they can use to book a time. You get their name, number and message on your phone.",
    steps: [
      "Someone fills out the contact form on your website.",
      "In under a minute, they get a text and an email from your business, with a link to book a time.",
      "Their name, number and message show up in the ReclaimedHQ app, and you get them on your phone.",
      "If they book a time, it goes straight into your calendar.",
    ],
    faq: [
      {
        q: "What does the text say?",
        a: `It thanks them, says you'll call them soon and gives them a link to book a time. ${AGENT_NOTE}`,
      },
      {
        q: "Do I need a new form on my website?",
        a: "Usually not. We connect the form you already have. How we connect it depends on how your website was built, so we check that on the call.",
      },
    ],
  },
  "missed-call-text-back": {
    related: ["instant-lead-response", "owner-hot-lead-alert", "service-agent"],
    seo: "Missed Call Text-Back for Home Service Businesses",
    description:
      "When you miss a call, the caller gets a text from your business within seconds, before they call another company. For roofers and home service owners.",
    lede: "You can't answer the phone when you're on a roof or under a house. When you miss a call, the caller gets a text from your business within seconds, before they call another company. When they text back, you see their message on your phone.",
    steps: [
      "Someone calls your business and nobody answers.",
      "Within seconds, they get a text from your business.",
      "When they text back, their message shows up in the ReclaimedHQ app and on your phone.",
      "You call them back, already knowing what they need.",
    ],
    faq: [
      {
        q: "Does the text come from my business?",
        a: "Yes. It uses your business name, and we write the wording with you on the call.",
      },
      {
        q: "What if they text back with a question?",
        a: `Their reply comes to you, and you answer it. ${AGENT_NOTE}`,
      },
    ],
  },
  "after-hours-auto-reply": {
    related: ["instant-lead-response", "missed-call-text-back", "arrival-confirmation"],
    seo: "After-Hours Auto-Reply for Home Service Businesses",
    description:
      "People who contact you on evenings and weekends get a reply right away with a link to book a time. Emergencies get a call back.",
    lede: "Leaks, lockouts and storm damage happen at night and on weekends too. When someone contacts you after you've closed, they get a reply right away. It tells them when you open and gives them a link to book a time. If it's an emergency, they get a call back.",
    steps: [
      "Someone calls, texts or fills out your form after you've closed.",
      "They get a reply right away. It says when you open and has a link to book a time.",
      "If it's an emergency, they get a call back. You decide what counts as an emergency on the call with us.",
      "Anyone who booked overnight is already in your calendar when you start work.",
    ],
    faq: [
      {
        q: "Who sets my business hours?",
        a: "You do. Your hours, your days off and what counts as an emergency are set up with you on the call.",
      },
      {
        q: "Will I get an alert for every message at night?",
        a: "No. Everyone gets the reply and the booking link, and their message waits in the app until morning. Emergencies are handled the way you choose on the call.",
      },
    ],
  },
  "owner-hot-lead-alert": {
    related: ["estimate-follow-up", "missed-call-text-back", "instant-lead-response"],
    seo: "Hot Lead Alerts for Home Service Business Owners",
    description:
      "When a lead is ready to buy, you get an alert on your phone with their name and number, so you can call them right away.",
    lede: "Some leads can wait an hour. Someone who texts \"can you call me tonight?\" can't. When a lead is ready to buy, you get an alert on your phone with their name, their number and what they said, so you can call them right away.",
    steps: [
      "A lead is marked Qualified in the ReclaimedHQ app (that means they're a serious buyer), or someone replies to one of your quote follow-up texts.",
      "You get an alert on your phone with their name, their number and what they said.",
      "You call them right away, while they're still expecting your call.",
    ],
    faq: [
      {
        q: "Will I get an alert for every lead?",
        a: "No. You only get one when a lead is marked Qualified or someone replies to a quote follow-up. Every other lead waits in the app.",
      },
      {
        q: "Can someone on my team get the alert instead?",
        a: "Yes. We set up who gets it, and how, with you on the call.",
      },
    ],
  },

  // ── BOOK ──────────────────────────────────────────────────────────────
  "arrival-confirmation": {
    related: ["cancellation-guard", "missed-visit-recovery", "deposit-by-text"],
    seo: "Appointment Confirmations and Reminders for Home Service Businesses",
    description:
      "Every booked visit gets a confirmation text, then a reminder the day before and 2 hours before, so the customer is home when your crew shows up.",
    lede: "People forget appointments. When a visit is booked, the customer gets a text confirming it. Then they get a reminder the day before and another one 2 hours before you show up, so they're home when you get there.",
    steps: [
      "A visit is booked, either by you or by the customer.",
      "The customer gets a text confirming the day and time, with a way to cancel.",
      "They get a reminder text the day before.",
      "They get another reminder 2 hours before you show up.",
    ],
    faq: [
      {
        q: "What if they need to cancel?",
        a: "The confirmation text tells them how. When they cancel, Cancellation Guard stops their reminders and the time opens up on your calendar.",
      },
      {
        q: "Does it work for visits I book myself?",
        a: "Yes. Visits you book and visits the customer books get the same confirmation and reminders.",
      },
    ],
  },
  "cancellation-guard": {
    related: ["arrival-confirmation", "missed-visit-recovery"],
    seo: "Automatic Reminder Cancellation for Cancelled Appointments",
    description:
      "When a booked visit is cancelled, its reminder texts stop and the time opens up on your calendar. Nobody gets a reminder for a visit that's off.",
    lede: "If a customer cancels and still gets a reminder the next day, it looks bad. When a visit is cancelled, its reminder texts stop on their own, and you can see right away that the time is open again.",
    steps: [
      "A customer cancels a booked visit.",
      "All the reminder texts for that visit stop.",
      "The time opens up on your calendar, and you get a message telling you.",
    ],
    faq: [
      {
        q: "Do I have to do anything when someone cancels?",
        a: "No. The reminders stop on their own and the time opens up.",
      },
      {
        q: "What if the customer tells me directly that they're cancelling?",
        a: "Cancel the visit in your calendar and the same thing happens: the reminders stop.",
      },
    ],
  },
  "missed-visit-recovery": {
    related: ["arrival-confirmation", "cancellation-guard"],
    seo: "No-Show Recovery for Home Service Businesses",
    description:
      "When your crew shows up and nobody's home, the customer gets a text with a link to pick a new time, so the trip isn't wasted.",
    lede: "Your crew shows up and nobody's home. Instead of losing the job, the customer gets a text from your business with a link to pick a new time. When they pick one, it goes on your calendar. Nobody has to call them.",
    steps: [
      "Your crew shows up, nobody's home, and the crew lets the office know.",
      "The customer gets a friendly text with a link to pick a new time.",
      "When they pick a time, it goes on your calendar for the same job.",
    ],
    faq: [
      {
        q: "Won't the text annoy the customer?",
        a: "No. It's short and friendly, we write it with you, and it only offers them a new time.",
      },
      {
        q: "How does it know nobody was home?",
        a: "Your crew lets it know from the job site. We set up how that works for your crew on the call.",
      },
    ],
  },

  // ── CHASE ─────────────────────────────────────────────────────────────
  "estimate-follow-up": {
    related: ["sixty-day-nurture", "owner-hot-lead-alert", "deposit-by-text"],
    seo: "Estimate Follow-Up for Roofers and Home Service Businesses",
    description:
      "You send a quote and the customer stops replying. They get four follow-up texts over sixteen days. The texts stop as soon as they reply.",
    lede: "You send a quote. The customer says they'll think about it, then stops replying. You mean to follow up, but you're busy on jobs. With this, the customer gets four follow-up texts over sixteen days. As soon as they reply, the texts stop and you get an alert.",
    steps: [
      "When you send a quote, you drag the customer into the Quote Sent column in the ReclaimedHQ app.",
      "The customer gets four follow-up texts over sixteen days.",
      "As soon as they reply, the texts stop and you get an alert on your phone.",
      "If they never reply, the 60‑Day Nurture takes over on day 16.",
    ],
    faq: [
      {
        q: "What do I have to do?",
        a: "When you send a quote, drag the customer into the Quote Sent column in the app. That's the only thing it needs from you.",
      },
      {
        q: "Does it keep texting after they say yes or no?",
        a: "No. Any reply stops the texts right away, and you take it from there.",
      },
    ],
  },
  "sixty-day-nurture": {
    related: ["estimate-follow-up", "database-reactivation", "owner-hot-lead-alert"],
    seo: "Lead Nurture for Home Service Businesses",
    description:
      "People who were interested but didn't book get a short text from you now and then for sixty days, so you're the one they call when they're ready.",
    lede: "Some people are interested but not ready yet. They're busy, waiting on insurance, or waiting for the right season. Instead of never hearing from you again, they get a short text from you now and then for sixty days. When they're ready, they reply, and you get their message.",
    steps: [
      "Someone was interested but didn't book, or they never replied to the quote follow-ups.",
      "For the next sixty days, they get a short text from your business now and then.",
      "As soon as they reply, the texts stop and their reply comes to you.",
    ],
    faq: [
      {
        q: "How often does it text them?",
        a: "Not often. A few short texts spread out over sixty days, never every day. We set the wording and timing with you on the call.",
      },
      {
        q: "What happens after sixty days?",
        a: "The texts stop. The person stays in the ReclaimedHQ app so you can still see them.",
      },
    ],
  },
  "review-request": {
    related: ["review-response", "estimate-follow-up"],
    seo: "Automatic Google Review Requests for Home Service Businesses",
    description:
      "When you finish a job, the customer gets a thank-you text the next morning with a link to leave you a Google review.",
    lede: "Happy customers don't often leave a review unless someone asks them. Asking is easy to forget. When a job is marked Won in the app, the customer gets a thank-you text the next morning with a link to leave you a Google review.",
    steps: [
      "You mark the job as Won in the ReclaimedHQ app.",
      "The next morning, the customer gets a thank-you text with a link to leave a Google review.",
      "Their review shows up on your Google listing. You didn't have to ask.",
    ],
    faq: [
      {
        q: "When does the text go out?",
        a: "The morning after the job is marked Won, while the job is still fresh in their mind.",
      },
      {
        q: "Where do the reviews go?",
        a: "To your Google listing. Replying to them is a separate workflow called Review Response.",
      },
    ],
  },

  // ── ON UNLESS THERE'S A REASON NOT TO ─────────────────────────────────
  "webchat-capture": {
    related: ["social-dm-capture", "instant-lead-response", "service-agent"],
    seo: "Website Chat to Text for Home Service Businesses",
    description:
      "Someone asks a question in the chat box on your website. They leave their number, get a text from your business, and become a lead in your app.",
    lede: "Someone is on your website at 10 PM with a question and nobody to ask. A chat box on your website lets them type the question and leave their number. They get a text from your business right away, and you get a new lead with their question attached.",
    steps: [
      "Someone types a question into the chat box on your website.",
      "It asks for their name and number. They get a text from your business right away.",
      "Their name, number and question show up in the ReclaimedHQ app and on your phone.",
    ],
    faq: [
      {
        q: "Does the chat box answer their question?",
        a: `No. It gets their name and number and sends them a text. ${AGENT_NOTE}`,
      },
      {
        q: "When do you leave this one out?",
        a: "Only if the chat box can't go on your website.",
      },
    ],
  },
  "social-dm-capture": {
    related: ["webchat-capture", "instant-lead-response", "service-agent"],
    seo: "Instagram and Facebook Message Replies for Home Service Businesses",
    description:
      "Messages on your Instagram and Facebook get a reply within seconds with a link to book a time, and show up in the same app as your other leads.",
    lede: "Messages on Instagram and Facebook are easy to miss when nobody checks them. With this, every message gets a reply within seconds with a link to book a time. The message shows up in the same app as your calls and website forms.",
    steps: [
      "Someone messages your business on Instagram or Facebook.",
      "They get a reply within seconds with a link to book a time.",
      "Their message shows up in the ReclaimedHQ app with all your other leads.",
    ],
    faq: [
      {
        q: "Do I still have to check Instagram and Facebook?",
        a: "No. The messages come into the ReclaimedHQ app with everything else.",
      },
      {
        q: "When do you leave this one out?",
        a: "Only if your business has no Instagram or Facebook account.",
      },
    ],
  },
  "deposit-by-text": {
    related: ["estimate-follow-up", "arrival-confirmation"],
    seo: "Deposit Requests by Text for Home Service Businesses",
    description:
      "When the job is agreed, the customer gets a text with a link to pay the deposit from their phone. Nobody has to ask them for it.",
    lede: "Asking customers for a deposit takes time you don't have between jobs. When the job is agreed, the customer gets a text with a link to pay the deposit from their phone. You get a message when the payment comes in.",
    steps: [
      "You mark in the app that a deposit is due.",
      "The customer gets a text with a link to pay.",
      "They pay from their phone, and you get a message as soon as the money comes in.",
    ],
    faq: [
      {
        q: "How do they pay?",
        a: "Through a secure payment link in the text. We check how it connects to the way you get paid on the call.",
      },
      {
        q: "When do you leave this one out?",
        a: "Only if you take payment in person and never ask for deposits.",
      },
    ],
  },
  "database-reactivation": {
    related: ["sixty-day-nurture", "estimate-follow-up", "weather-triggered-campaigns"],
    seo: "Past Quote Reactivation for Home Service Businesses",
    description:
      "People you quoted in the past who never booked, and who agreed to get texts from you, get three short texts. Anyone who replies becomes a new lead.",
    lede: "Every business has a list of people it gave quotes to who never booked. Nobody has time to call them all. The people on that list who agreed to get texts from you get three short texts from your business. Anyone who replies shows up as a new lead.",
    steps: [
      "We load your list of people you quoted who never booked. This happens once.",
      "Anyone who hasn't agreed to get texts from you is taken off the list.",
      "Everyone left gets three short texts from your business.",
      "Anyone who replies shows up in the ReclaimedHQ app as a new lead.",
    ],
    faq: [
      {
        q: "Who gets the texts?",
        a: "Only people on your list who agreed to get texts from you. Nobody else.",
      },
      {
        q: "When do you leave this one out?",
        a: "Only if you don't have a list of past quotes.",
      },
    ],
  },
  "review-response": {
    related: ["review-request"],
    seo: "Google Review Responses for Home Service Businesses",
    description:
      "Good Google reviews get a thank-you reply the same day. For bad reviews, a reply is written for you and nothing is posted until you approve it.",
    lede: "When a bad review has no reply from the owner, it's the first thing the next customer reads. With this, good reviews get a thank-you reply the same day. For bad reviews, a reply is written for you and sent to you first. Nothing is posted until you approve it.",
    steps: [
      "A new review shows up on your Google listing.",
      "If it's a good review, a thank-you reply is posted the same day.",
      "If it's a bad review, a reply is written and sent to you. Nothing is posted until you approve it.",
    ],
    faq: [
      {
        q: "Will it reply to a bad review without asking me?",
        a: "Never. Replies to bad reviews are sent to you first and only get posted if you say yes.",
      },
      {
        q: "When do you leave this one out?",
        a: "Only if you'd rather reply to your reviews yourself.",
      },
    ],
  },

  // ── SCOPED ON THE CALL ────────────────────────────────────────────────
  "service-agent": {
    related: ["instant-lead-response", "missed-call-text-back", "webchat-capture", "social-dm-capture"],
    seo: "24/7 AI Service Agent for Home Service Businesses",
    description:
      "AI that texts your customers back, answers their questions about your business and books them into your calendar, at any time of day.",
    lede: "The standard build sends one text and then hands the conversation to you. The 24/7 Service Agent keeps the conversation going. It's AI that has learned about your business. It answers their questions the way you would, and books them into the open times on your calendar, at any hour of the day or night.",
    steps: [
      "Someone replies to one of your texts, your website chat or a social media message, and nobody has answered them yet.",
      "It answers their questions using what it knows about your services, your area and your hours.",
      "It offers them the open times on your calendar and books the one they pick.",
      "The booking and the full conversation show up in the ReclaimedHQ app.",
    ],
    faq: [
      {
        q: "How is this different from the standard build?",
        a: "The standard build sends one text that's the same every time, then hands the conversation to you. The 24/7 Service Agent answers their reply, asks them what it needs to know and books them in.",
      },
      {
        q: "Is it included?",
        a: "No, it's an add-on. We ask about it on every call and figure out with you whether it's worth it for your business.",
      },
      {
        q: "What if it doesn't know the answer?",
        a: "It's set up to hand the conversation to you instead of guessing. We decide with you what it should and shouldn't answer.",
      },
    ],
  },

  // ── FUTURE ADDITIONAL SERVICES ────────────────────────────────────────
  "ai-voice-agent": {
    related: ["missed-call-text-back", "service-agent"],
    seo: "AI Voice Agent for Home Service Businesses",
    description:
      "AI that answers the phone when nobody can, asks the caller what they need and books them in. A future add-on, scoped and priced on the call.",
    lede: "Some customers would rather talk than text. When a call comes in and nobody can answer, the AI Voice Agent picks up. It talks to the caller, asks what they need and books them into your calendar before they hang up. You get the booking on your phone.",
    steps: [
      "A call comes in and nobody answers. (Or every call, if you want it to answer all of them.)",
      "It answers using your business name and asks the caller what they need.",
      "It books them into your calendar before they hang up.",
      "You get the booking and a short summary of the call on your phone.",
    ],
    faq: [
      {
        q: "Is it part of the standard build?",
        a: "No. It's a future add-on. We scope it and price it with you on the call.",
      },
      {
        q: "Can it answer every call, not just the ones I miss?",
        a: "Yes, if you want it to. We decide that with you when we scope it.",
      },
    ],
  },
  "photo-triage": {
    related: ["owner-hot-lead-alert", "service-agent"],
    seo: "Photo Triage for Roofing and Restoration Leads",
    description:
      "A customer texts you a photo of the damage. You get the photo with a short note on what it shows and which job to look at first.",
    lede: "When a customer texts you a photo of the damage, AI looks at it for you. You get the photo with a short note saying what it shows, and the most urgent jobs are listed first, so you know which one to deal with first. The customer gets a text back saying you've seen it, with the first time you can come out, so they don't call another company while they wait.",
    steps: [
      "A customer sends a photo of the damage by text, website chat or social media message.",
      "The customer gets a text back saying you've seen it, with the first time you can come out.",
      "You get the photo with a short note on what it shows. The most urgent jobs are listed first.",
    ],
    faq: [
      {
        q: "Does it tell the customer how bad the damage is?",
        a: "Never. The note about the photo is only for you. The customer is only told that you got their photo and when you can come out.",
      },
      {
        q: "Is it part of the standard build?",
        a: "No. It's a future add-on. We scope it and price it with you on the call.",
      },
    ],
  },
  "weather-triggered-campaigns": {
    related: ["database-reactivation", "after-hours-auto-reply"],
    seo: "Storm and Weather-Triggered Texts for Roofers",
    description:
      "When a severe weather warning is issued for your area, past customers who agreed to get texts from you get one the next morning.",
    lede: "After a storm, homeowners want someone to come out fast, and they call the first roofer they find. When a severe weather warning is issued for the area you work in, past customers who agreed to get texts from you get one the next morning. It offers to come and check their roof and has a link to book a time.",
    steps: [
      "A severe weather warning is issued for the area you work in.",
      "Past customers who agreed to get texts from you get one in the morning, never in the middle of the night.",
      "Anyone who replies shows up in the ReclaimedHQ app as a new lead.",
    ],
    faq: [
      {
        q: "Who gets the text?",
        a: "Only past customers who agreed to get texts from you. Nobody else.",
      },
      {
        q: "Is it part of the standard build?",
        a: "No. It's a future add-on. We scope it and price it with you on the call.",
      },
    ],
  },
};
