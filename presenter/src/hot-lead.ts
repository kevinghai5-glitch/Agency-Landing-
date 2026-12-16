import { DEMOS, type PhonePatch, type Scenario, type Step, type ThreadItem } from "@/config/demos";

/**
 * OWNER HOT-LEAD ALERT, CARRIED ON FROM THE DEMO BEFORE IT.
 *
 * The site's demo runs on the Missed Call chat. The presenter also gets here
 * from three other demos, so each has a version that opens on the chat THAT
 * demo ended with. The chats are read from config/demos.ts, so they always
 * match the demo you came from.
 *
 * ANY reply sets the alert off (Kevin, 2026-12-16). Never make it look like
 * she has to ask for a call first.
 */
const ID = "owner-hot-lead-alert";

interface Before {
  /** Her reply, where the last demo ended before she wrote one. Left out:
   *  the chat already ends on her message, so it is there from the start. */
  reply?: string;
  /** What the alert quotes: the job, in her words. */
  about: string;
  date: string;
  /** The site's clock for this demo, moved to follow on from the last one. */
  clock: Record<string, string>;
  /** The date on your phone two hours later, if that is past midnight. */
  nextDay?: string;
}

const BEFORE: Record<string, Before> = {
  "instant-lead-response": {
    reply: "Thanks! I’m home all evening.",
    about: "Shingles off after the storm.",
    date: "Tuesday, October 13",
    clock: { "6:47": "8:13", "6:48": "8:14", "7:40": "9:05", "8:48": "10:14" },
  },
  "estimate-follow-up": {
    about: "Yes — can you call me about it?",
    date: "Thursday, October 22",
    clock: { "6:47": "10:03", "6:48": "10:04", "7:40": "10:55", "8:48": "12:04" },
  },
  "webchat-capture": {
    reply: "Tomorrow morning works.",
    about: "Do you do emergency tarping?",
    date: "Tuesday, October 13",
    clock: { "6:47": "10:22", "6:48": "10:23", "7:40": "11:15", "8:48": "12:23" },
    nextDay: "Wednesday, October 14",
  },
};

function carryOn(base: Scenario, before: Before, chat: ThreadItem[]): Scenario {
  const move = (p?: PhonePatch): PhonePatch | undefined => p && { ...p, ...(p.time && { time: before.clock[p.time] }) };
  const [open, next, ...rest] = base.steps.map((step): Step => {
    const b = move(step.b);
    if (b && before.nextDay && step.b?.time === "8:48") b.date = before.nextDay;
    return { ...step, a: move(step.a), b };
  });
  // The whole chat so far is there when it opens.
  const start: Step = { ...open, a: { ...open.a, msgs: chat.length } };
  return {
    ...base,
    a: {
      ...base.a,
      date: before.date,
      thread: { ...base.a.thread!, items: before.reply ? [...chat, { from: "me", text: before.reply }] : chat },
    },
    b: {
      ...base.b,
      date: before.date,
      notes: base.b.notes?.map((n) => ({ ...n, body: n.body.replace(/“[^”]*”/, `“${before.about}”`) })),
    },
    steps: before.reply ? [start, { wait: 700, type: "a" }, { ...next, wait: 1100 }, ...rest] : [start, next, ...rest],
  };
}

const key = (from: string) => `${ID}@${from}`;

/** Adds one version of the demo for each other demo it can follow. */
export function addHotLeadDemos() {
  const site = DEMOS[ID];
  for (const [from, before] of Object.entries(BEFORE)) {
    const chat = DEMOS[from].with.a.thread!.items;
    DEMOS[key(from)] = { ...site, with: carryOn(site.with, before, chat), without: carryOn(site.without, before, chat) };
  }
}

/** Which version to play, given the demo you came from. From the list, the
 *  arrow keys or Missed Call, that is the site's own. */
export function hotLeadDemo(from?: string): string {
  return from && BEFORE[from] ? key(from) : ID;
}

/** Run by the build: the site's demos must still be shaped the way this
 *  file expects, or the chats would not line up. */
export function hotLeadProblems(): string[] {
  const out: string[] = [];
  const say = (t: string) => out.push(`${t} (presenter/src/hot-lead.ts)`);
  const words = (id: string) => JSON.stringify(DEMOS[id]?.with.a.thread?.items ?? []);
  const { with: on, without: off } = DEMOS[ID];
  const clock = BEFORE["instant-lead-response"].clock;
  for (const p of [...on.steps, ...off.steps].flatMap((s) => [s.a, s.b])) {
    if (p?.time && !clock[p.time]) say(`Owner Hot-Lead Alert now shows ${p.time}, which has no matching time`);
  }
  if (words(ID) !== words("missed-call-text-back")) say("Owner Hot-Lead Alert no longer shows the Missed Call chat");
  if (!on.b.notes?.[0].body.includes("“")) say("The hot-lead alert no longer quotes her");
  for (const [from, before] of Object.entries(BEFORE)) {
    const last = DEMOS[from]?.with.a.thread?.items.at(-1);
    if (!last || !("text" in last)) say(`"${from}" no longer ends on a chat`);
    else if (!before.reply && last.from !== "me") say(`"${from}" no longer ends with her message`);
    if (!JSON.stringify(DEMOS[from]?.with ?? "").includes(before.about.replace(/\.$/, ""))) say(`She no longer says “${before.about}” in "${from}"`);
  }
  return out;
}
