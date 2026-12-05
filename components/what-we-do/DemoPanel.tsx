"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Workflow } from "@/config/workflows";
import { DEMOS, type Owner, type Side } from "@/config/demos";
import Phone from "./demo/Phone";
import { useFilm } from "./demo/film";
import "./demo/demo.css";

/**
 * THE DEMO PANEL — rendered inside the modal (DemoDialog), one per workflow.
 *
 *   HEADER   name · the set-up in plain words                 [Replay] [Close]
 *   STAGE    the customer's phone  |  With it / Without it  |  the owner's phone
 *                                     one line about each
 *
 * HOW IT WORKS: a quiet link at the end of the set-up line to the
 * workflow's own page (/what-we-do/{id}), when the demo is opened from
 * anywhere but that page (2026-12-05). It is how visitors — and search
 * engines — get from the board to the pages.
 *
 * No footer. The payoff line, the "hands off to" pills and the examples
 * line used to sit under the phones; none of it meant anything to an owner
 * watching the demo, so it went (Kevin, 2026-12-04). The "Example" tag in
 * the header went the same day for the same reason. Don't add either back
 * without being asked.
 *
 * The same moment, two ways. It opens on "With it" — the workflow doing its
 * job — and stays there. "Without it" (how it goes today) only plays if the
 * visitor asks for it. The films are in config/demos.ts.
 *
 * It is a drawn example, not live data. ⚠️ A2P —
 * nothing in here is a real field: the forms, chat box and composer inside
 * the phones are <div>s. The only controls are buttons: Close, the two
 * phone chips, With it / Without it, and Replay.
 */

type Mode = "without" | "with";

const WHO_ICON: Record<Owner, React.ReactNode> = {
  customer: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 10.800L12 3.200l9 7.600V21h-6.200v-6.200H9.200V21H3z" />
    </svg>
  ),
  you: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="4.200" />
      <path d="M4 21c0-4.400 3.600-7 8-7s8 2.600 8 7z" />
    </svg>
  ),
};

function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function DemoPanel({
  workflow,
  onClose,
  pageHref,
}: {
  workflow: Workflow;
  onClose: () => void;
  /** The workflow's own page, linked from the header. */
  pageHref?: string;
}) {
  const demo = DEMOS[workflow.id];

  // Reduced motion: no films. Show where each version ends up and let the
  // switch flip between the two last frames.
  const [still] = useState(reducedMotion);
  const [mode, setMode] = useState<Mode>("with");
  const [run, setRun] = useState(0);

  const play = useCallback((m: Mode) => {
    setMode(m);
    setRun((r) => r + 1);
  }, []);

  const scenario = demo[mode];
  const { view, setFocus } = useFilm(scenario, `${mode}:${run}`, {
    still,
    // The first film waits for the modal to finish growing out of its card.
    delay: run === 0 ? 520 : 180,
  });

  // The plain-words line — beside the phones on a wide screen, under them
  // on a narrow one (rendered twice; CSS shows one).
  const explain = (narrow: boolean) =>
    demo.explain && <p className={narrow ? "rd-explain rd-explain-n" : "rd-explain"}>{demo.explain}</p>;

  // Narrow screens: the phone gets the height that is left under the
  // header, the switch and the caption, however long those run. The
  // distance from the top of the sheet to the phone is measured (offsetTop,
  // so the opening animation's scale doesn't skew it) and handed to the CSS
  // as --above. Re-measured whenever the words above change size.
  const duoRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const duo = duoRef.current;
    if (!duo) return;
    const measure = () => {
      let el = duo.querySelector<HTMLElement>(".rd-slot");
      let y = 0;
      while (el && el.tagName !== "DIALOG") {
        y += el.offsetTop;
        el = el.offsetParent as HTMLElement | null;
      }
      if (y > 0) duo.style.setProperty("--above", `${y}px`);
    };
    const ro = new ResizeObserver(measure);
    const panel = duo.closest(".rd");
    panel?.querySelectorAll(".rd-head, .rd-mid").forEach((n) => ro.observe(n));
    measure();
    return () => ro.disconnect();
  }, []);

  const chip = (side: Side) => {
    const who = demo.people[side];
    return (
      <button
        type="button"
        className="rd-who"
        data-side={side}
        data-owner={who.owner}
        aria-pressed={view.focus === side}
        onClick={() => setFocus(side)}
      >
        <i>{WHO_ICON[who.owner]}</i>
        {who.label}
      </button>
    );
  };

  return (
    <div className="rd">
      <div className="rd-in">
        {/* HEADER */}
        <div className="rd-head">
          <div>
            <h2 id={`demo-title-${workflow.id}`}>{workflow.name}</h2>
            <p>
              {demo.sub}
              {demo.next !== false && (
                <>
                  {" "}
                  <span className="rd-next">This is what happens next.</span>
                </>
              )}
              {pageHref && (
                <>
                  {" "}
                  <Link href={pageHref} className="rd-more">
                    How it works
                  </Link>
                </>
              )}
            </p>
          </div>
          <div className="rd-head-r">
            <button type="button" className="rd-btn" onClick={() => play(mode)}>
              Replay
            </button>
            <button type="button" className="rd-btn" onClick={onClose}>
              Close
            </button>
          </div>
        </div>

        {/* STAGE */}
        <div className="rd-duo" ref={duoRef} data-mode={mode} data-focus={view.focus}>
          {chip("a")}
          {chip("b")}
          <div className="rd-slot" data-side="a">
            <Phone
              owner={demo.people.a.owner}
              script={scenario.a}
              state={view.a}
              buzz={view.buzzA}
              filmKey={`${mode}:${run}`}
            />
          </div>
          <div className="rd-slot" data-side="b">
            <Phone
              owner={demo.people.b.owner}
              script={scenario.b}
              state={view.b}
              buzz={view.buzzB}
              filmKey={`${mode}:${run}`}
            />
          </div>
          <div className="rd-mid">
            <div className="rd-seg" role="group" aria-label="Scenario">
              <button type="button" data-m="with" aria-pressed={mode === "with"} onClick={() => play("with")}>
                With it
              </button>
              <button type="button" data-m="without" aria-pressed={mode === "without"} onClick={() => play("without")}>
                Without it
              </button>
            </div>
            <div className="rd-cap" aria-live="polite">
              {scenario.captions.map((c, i) => (
                <p key={`${mode}-${i}`}>
                  <Rich text={c} />
                </p>
              ))}
            </div>
            {explain(false)}
          </div>
        </div>
        {explain(true)}

      </div>
    </div>
  );
}

/** `**bold**` → <b>; everything else verbatim. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => (part.startsWith("**") ? <b key={i}>{part.slice(2, -2)}</b> : <span key={i}>{part}</span>))}
    </>
  );
}
