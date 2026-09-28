import {
  QUIZ_QUESTIONS,
  CAP_LO_SHARE,
  CAP_HI_SHARE,
  CLOSE_RATE,
  type QuizQuestion,
} from "@/config/quiz";
import type { Vertical } from "@/config/verticals";

/**
 * Quiz math — pure and transparent, no magic number:
 *
 *   typical volume       = the middle of the trade's enquiry band
 *   typical job value    = the geometric middle of its job-value band
 *   enquiries lost       = typical volume × leak rate            (lo…hi)
 *   jobs lost            = enquiries lost × CLOSE_RATE
 *   dollars              = jobs lost × typical job value
 *   total                = sum of the leak ranges
 *
 * THE CLOSE RATE IS NOT OPTIONAL. A lost enquiry is not a lost job — only
 * the share they would have won is money. Without it every figure is ~3×
 * too big, the believability cap clamps every answer to the same ceiling,
 * and the six questions stop changing the total, which is the one thing
 * the scan exists to do.
 *
 * ONLY THE RATE VARIES. Multiplying all three bands at once (low volume ×
 * low rate × low job against high × high × high) compounds into a spread
 * so wide it reads as invented — the honest range is "this many enquiries,
 * this much a job, and somewhere between X% and Y% of them slip."
 *
 * Every figure is a RANGE built from the conservative constants in
 * config/quiz.ts and config/verticals.ts, then capped for believability:
 * booked revenue for the trade is estimated as enquiries × CLOSE_RATE ×
 * job value, and if the total's low end exceeds CAP_LO_SHARE of it (or
 * the high end exceeds CAP_HI_SHARE), every range compresses
 * proportionally and the render adds "conservatively" framing. A single
 * precise figure is never produced anywhere in this file.
 */

export interface QuizLeak {
  q: QuizQuestion;
  /** Index of the option they chose. */
  optionIndex: number;
  /** Effective severity used for math (untracked counts as 2). */
  severity: 1 | 2 | 3;
  untracked: boolean;
  /** Hedged monthly dollar range, already rounded to clean numbers. */
  lo: number;
  hi: number;
  restated: string;
  beforeLine: string;
}

export interface QuizClean {
  q: QuizQuestion;
  text: string;
}

export interface QuizOutcome {
  /** Dollar-bearing leaks, worst first (by high end, then low end). */
  leaks: QuizLeak[];
  cleans: QuizClean[];
  totalLo: number;
  totalHi: number;
  /** True when the believability cap compressed the ranges. */
  capped: boolean;
  allClean: boolean;
}

/** Round to clean, obviously-approximate numbers. */
function roundClean(n: number): number {
  if (n >= 10_000) return Math.round(n / 500) * 500;
  if (n >= 2_000) return Math.round(n / 100) * 100;
  if (n >= 200) return Math.round(n / 50) * 50;
  return Math.round(n / 10) * 10;
}

/** The one volume and the one job value the scan quotes, from the bands. */
export function typicalsFor(vertical: Vertical) {
  const leads = Math.round((vertical.leadsLo + vertical.leadsHi) / 2);
  const job = Math.round(Math.sqrt(vertical.jobLo * vertical.jobHi) / 50) * 50;
  return { leads, job };
}

export function buildQuizOutcome(
  answers: number[],
  vertical: Vertical,
): QuizOutcome {
  const { leads, job } = typicalsFor(vertical);
  const rawLeaks: Array<Omit<QuizLeak, "lo" | "hi"> & {
    rawLo: number;
    rawHi: number;
  }> = [];
  const cleans: QuizClean[] = [];

  QUIZ_QUESTIONS.forEach((q, i) => {
    const optionIndex = answers[i];
    const opt = q.options[optionIndex];
    if (!opt) return; // unanswered — defensive; UI enforces completion

    if (opt.severity === 0) {
      cleans.push({ q, text: q.clean });
      return;
    }

    const severity = opt.severity as 1 | 2 | 3;
    const [rateLo, rateHi] = q.rates[severity];

    const jobsLo = leads * rateLo * CLOSE_RATE;
    const jobsHi = leads * rateHi * CLOSE_RATE;

    const restated = opt.untracked
      ? (q.restateUntracked ?? q.restate[severity] ?? "")
      : (q.restate[severity] ?? "");

    const beforeLine = opt.untracked
      ? (q.beforeUntracked ?? q.beforeBad)
      : severity === 1
        ? q.beforeMild
        : q.beforeBad;

    rawLeaks.push({
      q,
      optionIndex,
      severity,
      untracked: Boolean(opt.untracked),
      restated,
      beforeLine,
      rawLo: jobsLo * job,
      rawHi: jobsHi * job,
    });
  });

  let totalLo = rawLeaks.reduce((n, l) => n + l.rawLo, 0);
  let totalHi = rawLeaks.reduce((n, l) => n + l.rawHi, 0);

  // Believability cap: compress everything proportionally, never per-leak,
  // so the per-leak ranges still visibly sum to the total.
  const booked = leads * CLOSE_RATE * job;
  const capLo = booked * CAP_LO_SHARE;
  const capHi = booked * CAP_HI_SHARE;
  let factor = 1;
  if (totalLo > capLo) factor = Math.min(factor, capLo / totalLo);
  if (totalHi > capHi) factor = Math.min(factor, capHi / totalHi);
  const capped = factor < 1;

  const leaks: QuizLeak[] = rawLeaks
    .map((l) => ({
      q: l.q,
      optionIndex: l.optionIndex,
      severity: l.severity,
      untracked: l.untracked,
      restated: l.restated,
      beforeLine: l.beforeLine,
      lo: roundClean(l.rawLo * factor),
      hi: roundClean(l.rawHi * factor),
    }))
    .sort((a, b) => b.hi - a.hi || b.lo - a.lo);

  totalLo = roundClean(totalLo * factor);
  totalHi = roundClean(totalHi * factor);

  return {
    leaks,
    cleans,
    totalLo,
    totalHi,
    capped,
    allClean: rawLeaks.length === 0,
  };
}

export function usd(n: number): string {
  return "$" + n.toLocaleString("en-US");
}
