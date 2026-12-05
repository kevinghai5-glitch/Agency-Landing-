"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { PieceIcon } from "./icons";
import { cn } from "@/lib/utils";

/**
 * /what-we-do hero — the headline and one line on the left, and three
 * tiles on the right that light up in turn (the option Kevin picked from
 * five on 2026-12-04). No CTAs: the page's job is to show what gets
 * installed, and the closing block carries the ask.
 *
 * THE TILES are the three jobs the board underneath is sorted into —
 * answers, books, chases — and they tell ONE story in that order. Every
 * three seconds the next one lights and plays its tiny scene: the text gets
 * answered, then the open slot gets booked, then the follow-ups land. A
 * tile that has had its turn keeps what happened (dimmed); a tile whose
 * turn has not come shows the "before" (an open slot, no follow-ups yet).
 * When the loop starts over at Answers, everything clears. They are an
 * illustration, not content: the whole block is
 * aria-hidden, and nothing in it is a control. The gold words in the
 * headline do NOT follow the tiles — they did for a moment and Kevin had it
 * taken out (2026-12-04): the headline stays still. "land more paid
 * clients" is marked differently on purpose (Kevin, 2026-12-04): black
 * text with a gold highlighter stroke behind it (`.marker` in globals.css,
 * shared with the home hero's "booked jobs"), NOT gold text — it is the
 * result, so it never dims with the cycle.
 *
 *   wide (xl+)   text and tiles side by side
 *   below that   tiles under the text, three across
 *   phones       one tile at a time in the same spot, with a small
 *                Answers · Books · Chases strip to say there are three
 *
 * Reduced motion: nothing cycles. All three tiles stay lit (on a phone the
 * tiles stack).
 *
 * INSIDE A TILE it is real phone UI, drawn the way the demos draw it
 * (demo.css): a text thread with grey and green bubbles, a calendar day
 * with blue jobs and a green new booking, lock-screen notifications from
 * Messages — in the phone's own typeface. NO gold in there: an earlier pass
 * painted the bubbles, the booking and the ticks gold and Kevin threw it
 * out ("make the ui actually look real", 2026-12-04). The brand palette
 * stays on the outside, exactly as it does around the demo phones.
 *
 * RULES the scenes keep (same as config/demos.ts): the stand-ins are the
 * demos' fictional ones (Apex Roofing, Sarah Mitchell); no figures and no
 * claimed results; the text the business sends is the fixed first message,
 * never an answer in its own words. Everything that moves is opacity,
 * transform or a colour fade — no blur, nothing repainted per frame (the
 * keyframes are `wwd-pop` / `wwd-out` in globals.css).
 *
 * The headline starts where the home page's starts (its h1 sits 85px below
 * the section top on desktop and 24px on phones), so the two pages open on
 * the same line.
 */

const JOBS = [
  { key: "answer", label: "Answers" },
  { key: "book", label: "Books" },
  { key: "chase", label: "Chases" },
] as const;

/** How long each tile stays lit. */
const BEAT_MS = 3000;

/** The phone's own typeface, the same stack the demo phones use. */
const PHONE_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

/** The owner's morning, as in the demos' calendar. The 9:00 slot is the one that gets booked. */
const DAY = [
  { time: "8 AM", title: "Gutter repair", sub: "Kerr St", slot: false },
  { time: "9 AM", title: "Sarah Mitchell", sub: "14 Bronte Rd", slot: true },
  { time: "10 AM", title: "Henderson re-roof", sub: "22 Wedgewood Dr", slot: false },
];
/** The three nudges, each a fixed first message: the estimate, the long quiet, the review. */
const NUDGES = [
  "Any questions on the estimate we sent?",
  "No pressure on the quote. We’re here if you have questions.",
  "Would you leave us a quick review?",
];

const GREY = "text-[#8e8e93]";
const BUBBLE = "max-w-[92%] rounded-[16px] px-3 py-[7px] text-[12.5px] leading-[1.28] tracking-[-0.01em]";
const EVENT = "flex h-[38px] min-w-0 flex-col justify-center rounded-[7px] px-2.5 leading-[1.2]";
const JOB_EVENT = "bg-[#e9f0fd] text-[#1d3f7a] shadow-[inset_3px_0_0_#3b7ddd] dark:bg-[#1c2a44] dark:text-[#b4cdf7]";
const NEW_EVENT = "bg-[#e4f6e9] text-[#0f4d27] shadow-[inset_3px_0_0_#34c759] dark:bg-[#16321f] dark:text-[#9ae6b0]";

export default function WwdHero() {
  // Which job is lit. null = all of them, and nothing cycles (reduced motion).
  const [stage, setStage] = useState<number | null>(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage(null);
      return;
    }
    const t = window.setInterval(() => setStage((s) => ((s ?? 0) + 1) % JOBS.length), BEAT_MS);
    return () => window.clearInterval(t);
  }, []);

  const lit = (i: number) => stage === null || stage === i;
  const cycling = stage !== null;
  /** Tile i's turn has not come yet on this pass through the loop. */
  const pending = (i: number) => stage !== null && stage < i;
  /**
   * A piece of tile i's scene. The three tiles tell one story in order, so
   * a piece is hidden until its tile's turn, plays in `delay` ms after the
   * tile lights, then STAYS while the later tiles take their turn. When the
   * loop starts over at Answers everything that came after it fades out
   * again. (Kevin, 2026-12-04: no tile may keep its scene while another
   * drops its own, and a new pass must start clean.)
   */
  const play = (i: number, delay: number, className: string, from?: string) => {
    const playing = stage === i;
    return {
      className: cn(playing && "wwd-pop", pending(i) && "opacity-0 transition-opacity duration-300", className),
      style: (playing ? { animationDelay: `${delay}ms`, ...(from ? { "--pop-from": from } : {}) } : undefined) as
        | CSSProperties
        | undefined,
    };
  };

  return (
    <section className="mx-auto max-w-[1600px] px-5 pb-10 pt-6 sm:px-8 sm:pb-14 sm:pt-[85px] xl:px-12">
      <div className="grid items-center gap-x-12 gap-y-9 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div className="min-w-0">
          <h1 className="max-w-[34ch] text-[30px] leading-[1.1] text-ink sm:text-[40px] xl:max-w-none xl:text-[42px] 2xl:text-[48px]">
            Our custom AI Infrastructure <em className="not-italic text-accent">answers, books, and chases</em> every lead
            that comes in, so you can <em className="marker">land more paid clients</em> and focus on running your
            business.
          </h1>
          <p className="mt-6 max-w-[72ch] text-[19px] leading-[1.45] text-muted [text-wrap:balance] sm:text-[21px] xl:max-w-[46ch] xl:text-[20px]">
            We custom build these systems around your business, without forcing anything in.
          </p>
        </div>

        <div aria-hidden="true" className="w-full min-w-0 max-w-[720px] xl:max-w-[660px] xl:justify-self-end">
          {/* Phones show one tile at a time, so this says there are three. */}
          {cycling && (
            <div className="mb-3 inline-flex rounded-full bg-surface-2 p-1 sm:hidden">
              {JOBS.map((job, i) => (
                <span
                  key={job.key}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-bold tracking-[-0.02em] transition-colors duration-300",
                    stage === i ? "bg-ink text-surface" : "text-muted",
                  )}
                >
                  <PieceIcon of={job.key} className="h-3.5 w-3.5" />
                  {job.label}
                </span>
              ))}
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-3">
            {/* A text thread on the customer's phone: the business's text
                is the grey one, her reply the green one (an SMS). */}
            <Tile on={lit(0)} job="answer" title="Answers" stacked={cycling}>
              <p className={cn("text-center text-[10px] font-medium leading-none", GREY)}>Today 6:47 PM</p>
              <p
                {...play(0, 250, cn(BUBBLE, "origin-bottom-left self-start rounded-bl-[5px] bg-[#e9e9eb] text-black dark:bg-[#3a3a3c] dark:text-white"))}
              >
                Sorry we missed you — this is Apex Roofing. What’s going on?
              </p>
              <p {...play(0, 1200, cn(BUBBLE, "origin-bottom-right self-end rounded-br-[5px] bg-[#34c759] text-white"))}>
                Shingles came off in the storm last night.
              </p>
            </Tile>

            {/* The owner's calendar: the open 9:00 slot gets a booking. */}
            <Tile on={lit(1)} job="book" title="Books" stacked={cycling}>
              <p className="flex items-baseline justify-between text-[10.5px] font-semibold leading-none">
                <span className="text-[#e0433a]">Tomorrow</span>
                <span className={cn("font-medium", GREY)}>Thu, Oct 15</span>
              </p>
              {DAY.map((ev) => {
                // The 9:00 slot: "Open" until this tile's turn, then the
                // booking lands on it and stays until the loop starts over.
                const booking = ev.slot && stage === 1;
                const text = (
                  <>
                    <span className="truncate text-[12px] font-semibold">{ev.title}</span>
                    <span className="truncate text-[10.5px] opacity-80">{ev.sub}</span>
                  </>
                );
                return (
                  <div key={ev.time} className="grid grid-cols-[34px_minmax(0,1fr)] items-start gap-1.5">
                    <span className={cn("whitespace-nowrap pt-[5px] text-right text-[10px] font-medium leading-none", GREY)}>{ev.time}</span>
                    {ev.slot ? (
                      <div className="grid min-w-0">
                        <div
                          className={cn(
                            EVENT,
                            "border border-dashed border-[#c7c7cc] text-[12px] font-medium [grid-area:1/1] dark:border-[#48484a]",
                            GREY,
                            booking ? "wwd-out" : pending(1) ? "transition-opacity duration-300" : "opacity-0",
                          )}
                          style={booking ? { animationDelay: "900ms" } : undefined}
                        >
                          Open
                        </div>
                        <div {...play(1, 900, cn(EVENT, NEW_EVENT, "origin-left [grid-area:1/1]"), "scale(0.92)")}>{text}</div>
                      </div>
                    ) : (
                      <div className={cn(EVENT, JOB_EVENT)}>{text}</div>
                    )}
                  </div>
                );
              })}
            </Tile>

            {/* The customer's lock screen: the follow-ups land one by one. */}
            <Tile on={lit(2)} job="chase" title="Chases" stacked={cycling}>
              {NUDGES.map((text, x) => (
                <div
                  key={text}
                  {...play(
                    2,
                    250 + x * 650,
                    "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 rounded-[13px] bg-[#f2f2f7] p-1.5 pr-2 dark:bg-[#2c2c2e]",
                    "translateY(-8px) scale(0.95)",
                  )}
                >
                  <span className="grid h-[26px] w-[26px] flex-none place-items-center rounded-[7px] bg-[linear-gradient(#63f37b,#0bbd2c)] text-white">
                    <svg viewBox="0 0 24 24" className="h-4 w-4">
                      <path
                        fill="currentColor"
                        d="M12 4c-4.97 0-9 3.25-9 7.25 0 2.29 1.32 4.33 3.38 5.66-.13.96-.56 2.02-1.38 2.84 1.8-.14 3.3-.75 4.38-1.57.83.21 1.71.32 2.62.32 4.97 0 9-3.25 9-7.25S16.97 4 12 4z"
                      />
                    </svg>
                  </span>
                  <span className="min-w-0 text-[11.5px] leading-[1.25]">
                    <span className="block font-semibold text-black dark:text-white">Apex Roofing</span>
                    <span className="line-clamp-2 text-[#3c3c43] dark:text-[#ebebf5]/75">{text}</span>
                  </span>
                </div>
              ))}
            </Tile>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * One job's tile. Lit: a white card, full size. Not lit: sunk back and
 * faded. `stacked` (while cycling): on a phone all three tiles share one
 * grid cell and the unlit ones are invisible, so only the lit one shows.
 * The header is the site's own type; everything under it is the phone's.
 */
function Tile({
  on,
  job,
  title,
  stacked,
  children,
}: {
  on: boolean;
  job: (typeof JOBS)[number]["key"];
  title: string;
  stacked: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex min-h-[236px] flex-col rounded-[22px] p-4 transition-[opacity,transform,background-color] duration-500",
        stacked && "col-start-1 row-start-1 sm:col-start-auto sm:row-start-auto",
        on ? "on-panel scale-100 bg-surface opacity-100" : "scale-[0.96] bg-surface/50 opacity-0 sm:opacity-55",
      )}
    >
      <div className="flex items-center gap-2.5">
        <span
          className={cn(
            "grid h-9 w-9 flex-none place-items-center rounded-full transition-colors duration-500",
            on ? "bg-ink text-surface" : "bg-surface-2 text-muted",
          )}
        >
          <PieceIcon of={job} className="h-[18px] w-[18px]" />
        </span>
        <span className="text-[19px] font-semibold tracking-[-0.03em] text-ink">{title}</span>
      </div>
      <div className="mt-4 flex flex-1 flex-col justify-center gap-2" style={{ fontFamily: PHONE_FONT }}>
        {children}
      </div>
    </div>
  );
}
