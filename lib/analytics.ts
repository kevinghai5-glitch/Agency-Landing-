/**
 * The six events worth measuring on this site.
 *
 * GA4 gives page views, sources and devices for free. It cannot see any of
 * the things that actually matter here, because the scan runs entirely in
 * the browser with no form submit and no route change, and the one
 * conversion — booking a demo — happens on GoHighLevel's domain after the
 * visitor has left.
 *
 *   scan_start      a trade was picked: how many visitors begin
 *   scan_step       each question answered: WHERE the drop-off is
 *   scan_complete   finished, with the trade and the total bucket
 *   booking_click   the conversion. Mark this a key event in GA4.
 *   demo_open       which of the fifteen workflows people open
 *   chat_open       the GoHighLevel widget was opened
 *
 * Nothing identifying is ever sent — no names, no emails, no phone
 * numbers (the site collects none), and money goes out as a BUCKET, not a
 * figure, so no visitor's estimate is reconstructable from the reports.
 *
 * Every call is a no-op until NEXT_PUBLIC_GA_ID is set, so local dev and
 * preview builds stay out of the numbers.
 */
import { sendGAEvent } from "@next/third-parties/google";

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() || "";

type Params = Record<string, string | number | boolean | undefined>;

function track(name: string, params: Params = {}) {
  if (!GA_ID || typeof window === "undefined") return;
  try {
    sendGAEvent("event", name, params);
  } catch {
    /* analytics must never break the page */
  }
}

/** Monthly dollar ranges go to GA as a band, never as the figure itself. */
export function bucket(n: number): string {
  if (n < 2_000) return "under_2k";
  if (n < 5_000) return "2k_5k";
  if (n < 10_000) return "5k_10k";
  if (n < 25_000) return "10k_25k";
  if (n < 50_000) return "25k_50k";
  return "50k_plus";
}

export const analytics = {
  scanStart: (trade: string) => track("scan_start", { trade: trade || "other" }),

  /** question: 1–6, answer: the option's index, so drop-off is readable. */
  scanStep: (question: number, questionId: string, answerIndex: number) =>
    track("scan_step", { question, question_id: questionId, answer_index: answerIndex }),

  scanComplete: (trade: string, totalLo: number, totalHi: number, leakCount: number) =>
    track("scan_complete", {
      trade: trade || "other",
      total_bucket: bucket(totalLo),
      leaks: leakCount,
      all_clean: leakCount === 0,
    }),

  /** THE conversion. `from` says which page sent them. */
  bookingClick: (from: string) => track("booking_click", { from }),

  demoOpen: (workflowId: string, via: "card" | "map" | "handoff") =>
    track("demo_open", { workflow: workflowId, via }),

  chatOpen: () => track("chat_open"),
};

/**
 * GA4's client id, read from the _ga cookie (`GA1.1.<id>.<ts>` → the last
 * two parts). Appended to the booking link so a booking in GoHighLevel can
 * be matched back to the website visit that produced it — GA alone stops
 * at the click and never learns whether the call was booked.
 */
export function gaClientId(): string | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(/_ga=GA\d\.\d\.(\d+\.\d+)/);
  return m ? m[1] : null;
}
