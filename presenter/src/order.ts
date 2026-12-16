import { DEMOS } from "@/config/demos";
import { WORKFLOWS } from "@/config/workflows";
import { hotLeadProblems } from "./hot-lead";

/**
 * The order the presenter walks through the workflows on a sales call, split
 * up the way the site does it (Answer / Book / Chase on /what-we-do).
 *
 * The site numbers the three jobs 1 Answer, 2 Book, 3 Chase. The call runs
 * Chase before Book, so there are no numbers here.
 *
 * Only ids live here: names come from config/workflows.ts and what plays
 * comes from config/demos.ts, so edits there show up on the next build.
 */
export interface Section {
  title: string;
  /** One of the site's three jobs: gives the section the site's icon. */
  job?: "answer" | "book" | "chase";
  ids: string[];
}

export const SECTIONS: Section[] = [
  {
    title: "Answer",
    job: "answer",
    ids: ["missed-call-text-back", "owner-hot-lead-alert", "after-hours-auto-reply", "instant-lead-response"],
  },
  { title: "Chase", job: "chase", ids: ["estimate-follow-up", "sixty-day-nurture"] },
  { title: "Book", job: "book", ids: ["arrival-confirmation", "missed-visit-recovery", "cancellation-guard"] },
  {
    title: "Also included",
    ids: ["review-request", "webchat-capture", "social-dm-capture", "deposit-by-text", "database-reactivation", "review-response"],
  },
  { title: "Add-on", ids: ["service-agent"] },
];

/** Every id, first to last: what the arrow keys walk through. */
export const ORDER: string[] = SECTIONS.flatMap((s) => s.ids);

/**
 * WHERE EACH ONE LEADS — the buttons that carry one demo into the next.
 *
 * Only real hand-offs. Any reply from her sets off the Owner Hot-Lead Alert
 * (see hot-lead.ts), so those say "texts back", never "ready". A workflow that leads nowhere has no entry and shows
 * no button. The 24/7 Service Agent is left out on purpose: it is the add-on
 * and is shown last, not offered in the middle of the standard build.
 */
export interface Link {
  /** Why it happens, in plain words, above the name. */
  when: string;
  to: string;
}

export const NEXT: Record<string, Link[]> = {
  "missed-call-text-back": [{ when: "As soon as she texts back", to: "owner-hot-lead-alert" }],
  "owner-hot-lead-alert": [{ when: "When you book her in", to: "arrival-confirmation" }],
  "after-hours-auto-reply": [{ when: "Now that she’s booked", to: "arrival-confirmation" }],
  "instant-lead-response": [
    { when: "When she texts back", to: "owner-hot-lead-alert" },
    { when: "If she books a time", to: "arrival-confirmation" },
  ],
  "estimate-follow-up": [
    { when: "When she replies", to: "owner-hot-lead-alert" },
    { when: "If she never replies", to: "sixty-day-nurture" },
  ],
  "arrival-confirmation": [
    { when: "If nobody’s home", to: "missed-visit-recovery" },
    { when: "If she cancels", to: "cancellation-guard" },
  ],
  "missed-visit-recovery": [{ when: "Now that she’s rebooked", to: "arrival-confirmation" }],
  "review-request": [{ when: "When her review is posted", to: "review-response" }],
  "webchat-capture": [{ when: "When she texts back", to: "owner-hot-lead-alert" }],
  "social-dm-capture": [{ when: "Now that she’s booked", to: "arrival-confirmation" }],
};

/** Run by presenter/build.mjs. Anything listed here stops the build, so a
 *  workflow added to (or dropped from) the site can't be missed here. */
export function orderProblems(): string[] {
  const byId = new Map(WORKFLOWS.map((w) => [w.id, w]));
  const listed = new Set(ORDER);
  const out: string[] = [];
  if (listed.size !== ORDER.length) out.push("A workflow is listed twice in presenter/src/order.ts.");
  for (const section of SECTIONS) {
    for (const id of section.ids) {
      const w = byId.get(id);
      if (!w) out.push(`"${id}" is in presenter/src/order.ts but not in config/workflows.ts.`);
      else if (!DEMOS[id]) out.push(`"${id}" has no demo in config/demos.ts.`);
      else if (section.job && w.job !== section.job) out.push(`"${id}" is under ${section.title}, but the site has it under "${w.job}".`);
    }
  }
  for (const w of WORKFLOWS) {
    if ((w.group === "always" || w.group === "conditional") && !listed.has(w.id)) {
      out.push(`"${w.id}" is a ${w.group} workflow on the site but is missing from presenter/src/order.ts.`);
    }
  }
  for (const [from, links] of Object.entries(NEXT)) {
    for (const id of [from, ...links.map((l) => l.to)]) {
      if (!listed.has(id)) out.push(`NEXT in presenter/src/order.ts points at "${id}", which is not in the list.`);
    }
  }
  return [...out, ...hotLeadProblems()];
}
