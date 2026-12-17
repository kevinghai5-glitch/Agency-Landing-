"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Calendar, PhoneState } from "@/config/demos";
import Phone from "@/components/what-we-do/demo/Phone";
import "@/components/what-we-do/demo/demo.css";
import "./hero-scene.css";
import { cn } from "@/lib/utils";

/**
 * The home hero's demo: "your calendar fills up" (Kevin picked it from ten
 * mockups, 2026-12-17). The owner's phone shows Thursday in the ReclaimedHQ
 * app with an open slot at 9. A lead comes in, gets answered in 11 seconds,
 * picks the time herself, and the booking drops into the open slot.
 *
 * - THE PHONE IS THE DEMO PHONE (what-we-do/demo/Phone.tsx), not a drawing
 *   of one. The flat CSS phone that used to be here was thrown out for not
 *   looking like a real phone. Keep it that way.
 * - The cards hang off the phone's left edge and cover its bezel only, never
 *   the calendar. They stay in the site's palette; the glass keeps real
 *   phone colours. Sizes and places are in ./hero-scene.css.
 * - Phones (below sm) get their own layout: the two cards in a row, then the
 *   handset, then the button. The "Booked" card is left out there because
 *   the calendar and its notification already say it.
 * - It plays when it is on screen, holds the finished picture, and starts
 *   over every 15 seconds. Off screen it stops. Reduced motion gets the
 *   finished picture and no button.
 * - Only opacity and transform move. No blur, nothing repainted per frame.
 * - ⚠️ A2P: nothing in here is a form, and it must never be one.
 */

const DAY: Calendar = {
  app: "ReclaimedHQ",
  when: "Thursday",
  day: "October 15",
  events: [
    { from: 8, to: 9, kind: "job", title: "Gutter repair", sub: "Kerr St" },
    { from: 9, to: 10, kind: "open", title: "Open" },
    { from: 10, to: 12.5, kind: "job", title: "Henderson re-roof", sub: "22 Wedgewood Dr" },
    { from: 13, to: 14, kind: "open", title: "Open", quiet: true },
    { from: 14.5, to: 16, kind: "job", title: "Estimate", sub: "Lakeshore Rd W" },
    { from: 9, to: 10, kind: "new", title: "Sarah Mitchell", sub: "Shingles off after the storm" },
  ],
  banner: { app: "rhq", title: "New booking from your website", body: "Sarah Mitchell · Thursday, 9:00\u00a0AM" },
};

/** What has happened so far. Each one includes everything before it. */
const START = 0;
const LEAD = 1;
const ANSWERED = 2;
const PICKED = 3;
const BOOKED = 4;
const NOTIFIED = 5;
const DONE = 6;

const FILM: [ms: number, beat: number][] = [
  [450, LEAD],
  [1150, ANSWERED],
  [3000, PICKED],
  [4000, BOOKED],
  [4700, NOTIFIED],
  [8200, DONE],
];
const LOOP_MS = 15000;
/** The answer time, and how fast the card counts up to it. */
const SECONDS = 11;
const TICK_MS = 80;

function phoneAt(beat: number): PhoneState {
  return {
    screen: "calendar",
    time: beat >= PICKED ? "8:14" : "8:12",
    notes: 0,
    msgs: 0,
    compose: "",
    lines: 0,
    web: 0,
    cal: beat === NOTIFIED ? 3 : beat >= BOOKED ? 2 : beat === PICKED ? 1 : 0,
  };
}

export default function HeroScene() {
  const box = useRef<HTMLDivElement>(null);
  // Goes up by one each time the film starts. 0 = it isn't playing.
  const [run, setRun] = useState(0);
  const [beat, setBeat] = useState(START);
  const [seconds, setSeconds] = useState(SECONDS);

  // Play while it is on screen; go back to the start once it has left.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setBeat(DONE);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[entries.length - 1];
        // Half of it showing, or (a phone on its side) most of the screen.
        const enough = e.intersectionRatio >= 0.5 || e.intersectionRect.height >= window.innerHeight * 0.7;
        if (enough) {
          setRun((r) => r || 1);
        } else if (!e.isIntersecting) {
          setRun(0);
          setBeat(START);
        }
      },
      { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!run) return;
    setBeat(START);
    setSeconds(0);
    const timers = FILM.map(([ms, b]) => window.setTimeout(() => setBeat(b), ms));
    const counts = Array.from({ length: SECONDS }, (_, i) =>
      window.setTimeout(() => setSeconds(i + 1), 1150 + (i + 1) * TICK_MS),
    );
    const again = window.setTimeout(() => setRun((r) => r + 1), LOOP_MS);
    return () => [...timers, ...counts, again].forEach((t) => window.clearTimeout(t));
  }, [run]);

  return (
    <div ref={box} className="hs">
      <p className="sr-only">
        Example: a homeowner asks for help at 8:12 PM, gets a text back 11 seconds later, and picks Thursday at 9:00
        AM. The booking goes straight onto your calendar.
      </p>

      <div className="hs-stage">
        <div className="hs-phone">
          <Phone owner="you" script={{ calendar: DAY }} state={phoneAt(beat)} buzz={0} filmKey="hero" />
        </div>

        <Card className="hs-lead" on={beat >= LEAD} label="New lead · 8:12 PM">
          <b>Sarah Mitchell</b>
          <small>Shingles off after the storm</small>
        </Card>

        <div aria-hidden="true" className={cn("hs-card hs-answered", beat >= ANSWERED && "is-on")}>
          <div className="hs-answered-t">Answered in</div>
          <div className="hs-answered-n">{seconds}s</div>
        </div>

        <Card className="hs-booked" on={beat >= PICKED} label="Booked · 8:14 PM">
          <b>Thursday, 9:00 AM</b>
          <small>She picked the time herself.</small>
        </Card>

        <button type="button" className="pill pill--white hs-again" onClick={() => setRun((r) => r + 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5M4.5 4.5V9H9"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Play it again
        </button>
      </div>
    </div>
  );
}

function Card({ className, on, label, children }: { className: string; on: boolean; label: string; children: ReactNode }) {
  return (
    <div aria-hidden="true" className={cn("hs-card", className, on && "is-on")}>
      <div className="hs-card-t">
        <i />
        {label}
      </div>
      {children}
    </div>
  );
}
