"use client";

import { useCallback, useState } from "react";
import { WORKFLOW_BY_ID } from "@/config/workflows";
import { DEMOS } from "@/config/demos";
import { analytics } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import DemoDialog from "./DemoDialog";
import { PieceIcon } from "./icons";

/**
 * One workflow's demo, opened from a page that isn't the board — a
 * workflow's own page, or a trade page. A card you tap (icon, "Watch it
 * run", the set-up in plain words, a play mark) that opens the SAME modal
 * the board uses, growing out of this card. It carries the board's id
 * (#card-{id}), so put at most one per workflow on a page.
 *
 * `pageLinks` adds the modal's "How it works" link to the workflow's page —
 * on for trade pages, off on the workflow's own page.
 *
 * A2P: a <button>, nothing else. The phones inside the modal are drawn.
 */
export default function WatchDemo({
  id,
  title = "Watch it run",
  pageLinks = false,
  className,
}: {
  id: string;
  title?: string;
  pageLinks?: boolean;
  className?: string;
}) {
  const workflow = WORKFLOW_BY_ID[id];
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <DemoDialog workflow={open ? workflow : null} originId={id} onClose={close} pageLinks={pageLinks} />
      <button
        type="button"
        id={`card-${id}`}
        aria-haspopup="dialog"
        onClick={() => {
          analytics.demoOpen(id, "page");
          setOpen(true);
        }}
        className={cn(
          "group on-panel flex w-full items-center gap-4 rounded-[22px] bg-surface p-4 text-left transition-transform duration-150 ease-out active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:p-5",
          className,
        )}
      >
        <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-accent-tint text-accent-text">
          <PieceIcon of={id} className="h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[17px] font-bold leading-snug tracking-[-0.02em] text-ink">{title}</span>
          <span className="mt-0.5 block text-[14px] font-medium leading-snug text-muted">{DEMOS[id].sub}</span>
        </span>
        <span
          aria-hidden="true"
          className="grid h-10 w-10 flex-none place-items-center rounded-full bg-ink text-surface transition-transform duration-150 group-hover:scale-105"
        >
          <svg viewBox="0 0 12 12" className="h-3.5 w-3.5 translate-x-[0.5px]">
            <path d="M3.6 2.3 9.6 6l-6 3.7z" fill="currentColor" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
    </>
  );
}
