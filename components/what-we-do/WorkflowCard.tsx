"use client";

import type { Workflow } from "@/config/workflows";
import { cn } from "@/lib/utils";
import { PieceIcon } from "./icons";

/**
 * One workflow, as a thing to tap. Two shapes:
 *
 *   row   a line inside one of the three job columns (answer, book, chase):
 *         its icon, its name, the one line that says what it does, and a
 *         play mark. The line is printed here again (Kevin, 2026-12-04:
 *         names alone read as a list of labels) — it had been screen-reader
 *         only for a while.
 *   chip  a small pill in the two quieter cards underneath: icon, name and
 *         a play mark. No line — it stays in the button for screen readers.
 *         The name may wrap; the chip must never be wider than its card.
 *
 * Both are real <button>s that open the demo modal, and both carry the id
 * the modal grows out of and shrinks back into (DemoDialog looks for
 * #card-{id}).
 */
export default function WorkflowCard({
  workflow,
  variant = "row",
  onOpen,
}: {
  workflow: Workflow;
  variant?: "row" | "chip";
  onOpen: () => void;
}) {
  const chip = variant === "chip";
  return (
    <button
      type="button"
      id={`card-${workflow.id}`}
      onClick={onOpen}
      aria-haspopup="dialog"
      className={cn(
        "group flex text-left font-bold tracking-[-0.02em] text-ink transition-[background-color,transform] duration-150 ease-out active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        chip
          ? "on-panel-sm min-h-9 max-w-full items-center gap-2 rounded-[18px] bg-surface py-1.5 pl-3 pr-1.5 text-[13.5px] leading-tight focus-visible:ring-offset-2 focus-visible:ring-offset-surface-2"
          : "w-full items-start gap-3 rounded-[14px] px-3 py-3 text-[15px] leading-snug hover:bg-surface-2 focus-visible:ring-inset",
      )}
    >
      <PieceIcon of={workflow.id} className={cn("text-accent", chip ? "h-4 w-4" : "mt-0.5")} />
      {chip ? (
        <span className="min-w-0">
          {workflow.name}
          <span className="sr-only">. {workflow.line}</span>
        </span>
      ) : (
        <span className="min-w-0 flex-1">
          <span className="block">{workflow.name}</span>
          <span className="mt-0.5 block text-[13.5px] font-medium leading-snug tracking-normal text-muted">
            {workflow.line}
          </span>
        </span>
      )}
      <span
        aria-hidden="true"
        className={cn(
          "grid flex-none place-items-center rounded-full bg-surface-2 text-ink transition-colors group-hover:bg-accent group-hover:text-surface",
          chip ? "h-6 w-6" : "h-7 w-7",
        )}
      >
        <svg viewBox="0 0 12 12" className={cn("translate-x-[0.5px]", chip ? "h-2.5 w-2.5" : "h-3 w-3")}>
          <path d="M3.6 2.3 9.6 6l-6 3.7z" fill="currentColor" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
}
