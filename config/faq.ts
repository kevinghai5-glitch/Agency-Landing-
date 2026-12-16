/**
 * THE FAQ — /faq, its FAQPage structured data, and llms.txt all read this.
 *
 * Kevin's own words (supplied 2026-12-05). Edit here and all three change.
 * The copy rules still bind it: no prices or dollar figures, no invented
 * results, never "Conversation AI" (the add-on is the 24/7 Service Agent),
 * and the standard build only ever sends a fixed FIRST message.
 */
export interface Faq {
  q: string;
  a: string;
}

export const FAQ: Faq[] = [
  {
    q: "What does ReclaimedHQ do?",
    a: "We install custom AI infrastructure into home service businesses that answers every lead you already get, books people into your calendar and follows up with the ones who stop replying. We don't sell leads. We make sure you don't lose the leads you already pay for while you're busy on a job.",
  },
  {
    q: "Do you sell leads?",
    a: "No. Our custom AI infrastructure works on the calls, forms and messages you already get. If nobody is calling you yet, we're not the right fit, and we'll tell you that.",
  },
  {
    q: "I answer my own phone, even at night. Why would I need this?",
    a: "If you answer every call, form and message within minutes, every day, you might not. Most owners can't while they're on a roof or under a sink. It covers those moments: a missed call gets a text back in seconds, a form at 9 PM gets a reply right away, and quotes with no reply get followed up without you having to remember.",
  },
  {
    q: "We call people back the next morning. Isn't that fast enough?",
    a: "Often it isn't. Someone with a leak at 9 PM usually keeps calling until somebody answers, and by morning they've often booked whoever did. It replies that evening and gives them a way to book before they move on.",
  },
  {
    q: "We already have an answering service or an AI receptionist. What's different?",
    a: "An answering service picks up the call. Our custom AI infrastructure covers everything around it: website forms, missed-call texts, reminders so people show up, rebooking no-shows, following up on quotes for weeks, and asking for reviews. It all runs from one app, so you can see where every lead stands.",
  },
  {
    q: "Isn't this just a generic auto-reply?",
    a: "No. Every message is written for your business, your services and your hours, and each one has a job to do: get them booked, remind them, rebook them or follow up on the quote. The build is shaped around your business on the call, not copied from a template.",
  },
  {
    q: "Will my customers feel like they're talking to a robot?",
    a: "The standard build sends a short first message under your business name the moment someone reaches out, and you get an alert on your phone when they text back, so you can call them. If you want AI to carry the conversation, answer their questions and book them in, that's our 24/7 Service Agent, an add-on we go through on the call.",
  },
  {
    q: "What about junk leads and spam?",
    a: "Every lead goes into one app, so you can quickly see which ones are real. You get an alert when a lead texts you back. If you get alerts you don't want, we change what sets them off.",
  },
  {
    q: "Does it work with the software I already use?",
    a: "It runs alongside it. If you already take bookings online, you keep your booking page and we connect it. How it connects depends on the tool you use, so we confirm that on the call.",
  },
  {
    q: "How much work is it for me?",
    a: "Almost none. We build it, test it and show you how it works. The one thing we need from you afterward: when you send a quote, drag that customer's card into the Quote Sent column so it knows to follow up.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on how many leads you get and what a job is worth to you, so we don't post a price. On the demo call we first work out how much money you're losing, using your own numbers. Then we show you what fixing it costs. If it's not worth fixing, we'll tell you.",
  },
  {
    q: "How long does setup take?",
    a: "About two weeks from kickoff to go-live. The texting side can take a few extra days because the phone carriers have to register your business number. If that happens, we'll tell you up front.",
  },
  {
    q: "What trades do you work with?",
    a: "Home exterior and emergency service businesses: roofing, pest control, water restoration, garage door repair, siding, gutters, windows and doors, fencing, concrete and masonry, pressure washing, tree service, fire and smoke restoration, mold remediation, plumbing, HVAC, electrical and locksmiths.",
  },
];
