"use client";

import { usePathname } from "next/navigation";
import { BOOKING_URL } from "@/config/brand";
import { analytics, gaClientId } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * ⚠️ These class names are written out IN FULL on purpose. `.pill--gold`
 * and friends live in a Tailwind `@layer components` block, and Tailwind
 * keeps such a rule only when it finds the literal string in the source.
 * A computed `\`pill--${variant}\`` is invisible to that scan, so the gold
 * rule got dropped from the stylesheet the moment the last hard-coded
 * "pill pill--gold" was deleted elsewhere — every gold button silently
 * lost its background. Keep the literals.
 */
const VARIANT = {
  gold: "pill--gold",
  white: "pill--white",
  ink: "pill--ink",
} as const;

/**
 * "Book a demo →" — the site's ONE conversion action, a gold pill.
 * Same GoHighLevel calendar everywhere. Server component: nothing to
 * pre-fill, plain link. `variant="white"` is the quiet secondary pill.
 */
export default function BookingButton({
  label = "Book a demo →",
  className = "",
  variant = "gold",
}: {
  label?: string;
  className?: string;
  variant?: "gold" | "white" | "ink";
}) {
  const pathname = usePathname();

  if (!BOOKING_URL) {
    // Env not set yet (local dev). Honest and obvious rather than a dead
    // button — the same placeholder pattern used sitewide.
    return (
      <div className={cn("rounded-[20px] bg-surface px-6 py-4 text-center", className)}>
        <p className="text-muted text-sm">
          Booking button renders here. Set{" "}
          <code className="text-ink">NEXT_PUBLIC_BOOKING_URL</code> to the
          GoHighLevel calendar link to enable it.
        </p>
      </div>
    );
  }

  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      // The ONE conversion on the site, and it leaves for GoHighLevel —
      // so it has to be recorded on the way out. The GA client id rides
      // along as a query param, which is what lets a booking in GHL be
      // matched back to the visit that produced it.
      onClick={(e) => {
        analytics.bookingClick(pathname);
        const cid = gaClientId();
        if (cid) {
          try {
            const url = new URL(BOOKING_URL);
            url.searchParams.set("ga_cid", cid);
            e.currentTarget.href = url.toString();
          } catch {
            /* a malformed BOOKING_URL just goes through untouched */
          }
        }
      }}
      className={cn("pill", VARIANT[variant], className)}
    >
      {label}
    </a>
  );
}
