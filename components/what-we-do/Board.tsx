"use client";

import { useCallback, useState } from "react";
import {
  ALWAYS,
  CONDITIONAL,
  FUTURE,
  INFRASTRUCTURE,
  SCOPED,
  WORKFLOW_BY_ID,
  type Workflow,
} from "@/config/workflows";
import { SectionHead } from "@/components/ui/section-head";
import SwipeRow from "@/components/ui/swipe-row";
import WorkflowCard from "./WorkflowCard";
import DemoDialog from "./DemoDialog";
import { PieceIcon } from "./icons";
import { analytics } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * WHAT GETS BUILT — one panel, two rows of three cards (the layout Kevin
 * picked from eight on 2026-12-04):
 *
 *   the three jobs   answer | book | chase, side by side. Each is a white
 *                    card: an icon and the job's name, then its workflows
 *                    as rows — icon, name, the one line that says what it
 *                    does, and a play mark. Tap a row, watch it.
 *   the groups       under them, in the same three columns: what is built
 *                    every time (plain facts, nothing to tap), what is on
 *                    unless there's a reason not to, and the 24/7 Service
 *                    Agent ("Scoped on the call", the one we ask about
 *                    every time).
 *   future services  a full-width strip under those.
 *
 * The Service Agent and the future services are NOT in the standard build,
 * so both get a dashed outline ("not in the box yet"). They were tried
 * stacked in the third column (2026-12-05): that made the column twice the
 * height of its neighbours and left those two cards half empty, hence the
 * strip.
 *
 * Every piece has an icon (./icons.tsx) and the job rows print their
 * one-liners. An earlier version stripped both down to bare names; Kevin
 * found that flat and asked for this, so don't strip them back.
 *
 * NO counts beside the headings and no "always"/"fifteen" anywhere: the
 * section has to read as a starting point shaped on the call, not a closed
 * menu. The Service Agent and the future services each stay in their own
 * labelled card — scoped on the call and never bundled in with the rest,
 * or with each other (the Service Agent is not a "future" service).
 *
 * A name opens its demo in ONE modal (DemoDialog) that grows out of the
 * thing you tapped and shrinks back into it — the page never moves.
 *
 * ON PHONES both rows of cards swipe sideways (components/ui/swipe-row,
 * the same as the home page) rather than stacking; the future-services
 * strip is one card, so it just sits under them. From sm up it is the
 * grid again.
 *
 * The pipeline map that used to sit under this panel was removed on
 * purpose (too much clutter). Don't bring a diagram back without being
 * asked.
 */
export default function Board() {
  const [openId, setOpenId] = useState<string | null>(null);
  // The card that opened the modal — the modal grows out of it and shrinks
  // back into it.
  const [originId, setOriginId] = useState<string | null>(null);

  const openFromCard = useCallback((id: string) => {
    analytics.demoOpen(id, "card");
    setOriginId(id);
    setOpenId(id);
  }, []);
  const close = useCallback(() => setOpenId(null), []);

  const chip = (w: Workflow) => (
    <li key={w.id} className="max-w-full">
      <WorkflowCard workflow={w} variant="chip" onOpen={() => openFromCard(w.id)} />
    </li>
  );

  return (
    <>
      <DemoDialog
        workflow={openId ? WORKFLOW_BY_ID[openId] ?? null : null}
        originId={originId}
        onClose={close}
        pageLinks
      />
      <section id="installed" className="mx-auto max-w-[1600px] px-5 pt-2 sm:px-8 xl:px-12">
        <div className="panel">
          <SectionHead
            eyebrow="What gets built"
            title={<>A starting point. <em>Not a package.</em></>}
            lede="Tap any one to watch it run."
            className="mb-7"
          />

          {/* The jobs, the way the offer doc explains the system:
              answer → book → chase. Side by side from lg up so the whole
              core reads at a glance. On phones they are one row you swipe
              through (SwipeRow, the same as the home page's) instead of a
              stack (Kevin, 2026-12-05: "makes the page hella long"). */}
          <SwipeRow label="Answer, book and chase" gridClassName="sm:gap-3 lg:grid-cols-3" itemClassName={WIDE}>
            {JOBS.map((job) => (
              <div key={job.key} className="on-panel min-w-0 flex-1 rounded-[22px] bg-surface p-2">
                <div className="flex items-center gap-2.5 px-3 pb-1.5 pt-2.5">
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-accent-tint text-accent-text">
                    <PieceIcon of={job.key} className="h-4 w-4" />
                  </span>
                  <h3 className="text-[20px] text-ink">{job.title}</h3>
                </div>
                <ul>
                  {ALWAYS.filter((w) => w.job === job.key).map((w) => (
                    <li key={w.id}>
                      <WorkflowCard workflow={w} onOpen={() => openFromCard(w.id)} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </SwipeRow>

          {/* The same three columns again; on phones, a second swipe row. */}
          <SwipeRow label="What else is in the build" gridClassName="sm:gap-3 lg:grid-cols-3" className="mt-3" itemClassName={WIDE}>
            {/* The foundation. Built on every job, never comes off, and
                there is no moment to show — so these are plain facts, not
                buttons, and they carry no play mark. The Booking Page
                shows its note in place of its line: "we connect yours" is
                the thing an owner needs to hear about it. */}
            <Group title="Built every time">
              <ul className="mt-3 space-y-3">
                {INFRASTRUCTURE.map((piece) => (
                  <li key={piece.name} className="flex gap-3">
                    <PieceIcon of={piece.name} className="mt-0.5 text-accent" />
                    <span className="min-w-0">
                      <span className="block text-[15px] font-bold leading-snug tracking-[-0.02em] text-ink">
                        {piece.name}
                      </span>
                      <span className="block text-[13.5px] leading-snug text-muted">
                        {piece.note ?? piece.line}
                      </span>
                      {piece.note && <span className="sr-only"> {piece.line}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </Group>

            {/* NOT opt-in. The offer doc has these ON by default, coming
                off only for a stated reason. The label has to say that or
                the page undersells the build. */}
            <Group title="On unless there's a reason not to">
              <ul aria-label="On unless there's a reason not to" className="mt-3 flex flex-wrap gap-2">
                {CONDITIONAL.map(chip)}
              </ul>
            </Group>

            {/* NOT in the standard build, so a dashed outline. The 24/7
                Service Agent on its own (never "Conversation AI"): the
                standard build sends the first text and stops; this is what
                answers the reply. The line under it says so, naming the
                two workflows it follows on from. */}
            <Group title="Scoped on the call" note="We’ll ask you about this one on the call." dashed>
              <ul aria-label="Scoped on the call" className="mt-3">
                {SCOPED.map((w) => (
                  <li key={w.id} className="on-panel-sm rounded-[18px] bg-surface p-1">
                    <WorkflowCard workflow={w} onOpen={() => openFromCard(w.id)} />
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[13.5px] font-medium leading-snug text-muted">
                Picks up where {WORKFLOW_BY_ID["instant-lead-response"].name} and{" "}
                {WORKFLOW_BY_ID["missed-call-text-back"].name} stop.
              </p>
            </Group>
          </SwipeRow>

          {/* The future services, in a strip of their own under the three
              cards, with the one sentence this section keeps: scoped and
              priced per business, never bundled. After them, the open
              door: the one thing here with no demo behind it, so it is not
              a button and has no play mark. */}
          <Group title="Future additional services" note="Scoped and priced on the call." dashed wide>
            <ul aria-label="Future additional services" className="mt-3 flex flex-wrap gap-2 lg:mt-0 lg:flex-1">
              {FUTURE.map(chip)}
            </ul>
            <p className="mt-3 inline-flex flex-wrap items-baseline gap-x-2 gap-y-0.5 rounded-[18px] border border-accent/25 bg-accent-tint px-3.5 py-2 text-[13.5px] font-medium leading-tight lg:mt-0 lg:flex-none">
              <span className="font-bold tracking-[-0.02em] text-ink">Not on this page?</span>
              <span className="text-muted">Bring it to the call.</span>
            </p>
          </Group>
        </div>
      </section>
    </>
  );
}

/** A board card's width on phones: wider than the home page's swipe cards
 *  (their text is longer), with the next card still peeking in. */
const WIDE = "w-[87%] max-w-[360px]";

/** The three jobs the always-installed workflows do, in order. */
const JOBS = [
  { key: "answer" as const, title: "1 · Answer" },
  { key: "book" as const, title: "2 · Book" },
  { key: "chase" as const, title: "3 · Chase" },
];

/**
 * One of the cards under the jobs: a label and the things that belong
 * to it. A tinted fill for what is in the build; `dashed` (an outline, no
 * fill) for the services that are not in it yet. There is deliberately NO
 * count beside the label: a number here turns the page back into a closed
 * catalogue, which is the one thing this section must not be.
 */
function Group({
  title,
  note,
  dashed = false,
  wide = false,
  children,
}: {
  title: string;
  note?: string;
  dashed?: boolean;
  /** The full-width strip: label on the left, its things beside it. */
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "min-w-0 flex-1 rounded-[22px] p-5",
        dashed ? "border border-dashed border-ink/20" : "bg-surface-2",
        wide && "mt-3 lg:flex lg:items-center lg:gap-x-8",
      )}
    >
      <h3 className={cn("text-[16px] leading-snug text-ink", wide && "lg:flex-none")}>
        {title}
        {note && (
          <span className="mt-0.5 block text-[13px] font-medium tracking-normal text-muted">{note}</span>
        )}
      </h3>
      {children}
    </div>
  );
}
