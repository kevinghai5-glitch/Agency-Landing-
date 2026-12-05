import type { Faq } from "@/config/faq";
import { cn } from "@/lib/utils";

/**
 * Questions and answers, folded: /faq, every workflow page and the trade
 * pages. Each is a <details>, so every answer is in the page's HTML even
 * when it's shut (search engines and AI assistants read all of it) and
 * nothing here is a form control (A2P). The first one starts open unless
 * `openFirst` is off.
 */
export default function FaqList({
  items,
  openFirst = true,
  className,
}: {
  items: Faq[];
  openFirst?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {items.map((f, i) => (
        <details key={f.q} open={openFirst && i === 0} className="group on-panel rounded-[22px] bg-surface">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-[22px] px-5 py-4 text-[17px] font-bold leading-snug tracking-[-0.02em] text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden">
            <span>{f.q}</span>
            <span
              aria-hidden="true"
              className="mt-px grid h-7 w-7 flex-none place-items-center rounded-full bg-surface-2 text-ink transition-transform duration-200 group-open:rotate-45"
            >
              <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M6 1.5v9M1.5 6h9" />
              </svg>
            </span>
          </summary>
          <p className="max-w-[68ch] px-5 pb-5 text-[15.5px] leading-[1.6] text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
