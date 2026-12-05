"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { QUIZ_QUESTIONS } from "@/config/quiz";
import { TRADE_CHOICES, verticalFor } from "@/config/verticals";
import { buildQuizOutcome, typicalsFor, usd } from "@/lib/quizMath";
import { analytics } from "@/lib/analytics";
import { WHAT_WE_DO_URL } from "@/config/brand";
import BookingButton from "@/components/landing/BookingButton";
import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

/**
 * THE SCAN — the whole of /scan.
 *
 * Seven steps: pick the trade, then the six questions from the Zoom
 * playbook (§5.4), then the priced result. A rail on the left shows every
 * step and the answer given; the pane on the right asks one thing at a
 * time. Answered steps stay clickable so anything can be changed.
 *
 * NO NUMBERS ARE TYPED HERE, and that is the point. The scan prices the
 * leaks against what a business of that trade TYPICALLY sees
 * (config/verticals.ts). Their real enquiry volume and job value go in on
 * the call, where the Leak Calculator reruns the same arithmetic on their
 * figures — the scan shows the shape, the call prices it exactly. Every
 * figure on screen says so.
 *
 * ⚠️ A2P: there is no <form> and no <input> on this page — every control
 * is a <button>. The site-wide attestation depends on zero phone/consent
 * fields on any page carrying the chat widget; keep it that way.
 */
const STEP_COUNT = QUIZ_QUESTIONS.length + 1; // trade + the six

export default function ScanStepper() {
  const [step, setStep] = useState(0);
  const [trade, setTrade] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const done = step >= STEP_COUNT;
  const vertical = useMemo(() => verticalFor(trade), [trade]);
  const outcome = useMemo(
    () =>
      done
        ? buildQuizOutcome(
            QUIZ_QUESTIONS.map((q) => answers[q.id] ?? -1),
            vertical,
          )
        : null,
    [done, answers, vertical],
  );

  const answer = useCallback((id: string, index: number) => {
    const q = QUIZ_QUESTIONS.findIndex((x) => x.id === id);
    analytics.scanStep(q + 1, id, index);
    setAnswers((a) => ({ ...a, [id]: index }));
    setStep((s) => s + 1);
  }, []);

  // The finished scan, reported once — not on every re-render, and not
  // again if they go back and change an answer.
  const reported = useRef(false);
  useEffect(() => {
    if (!outcome || reported.current) return;
    reported.current = true;
    analytics.scanComplete(
      trade ?? "",
      outcome.totalLo,
      outcome.totalHi,
      outcome.leaks.length,
    );
  }, [outcome, trade]);

  const reset = () => {
    reported.current = false;
    setStep(0);
    setTrade(null);
    setAnswers({});
  };

  return (
    <section className="mx-auto w-full max-w-[1100px] px-5 py-8 sm:px-8 sm:py-12">
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
        <Rail
          step={step}
          trade={trade}
          answers={answers}
          onJump={(i) => setStep(i)}
        />

        <div className="on-panel rounded-[28px] bg-surface p-6 sm:p-9">
          {done && outcome ? (
            <Results outcome={outcome} vertical={vertical} onReset={reset} />
          ) : step === 0 ? (
            <TradeStep
              picked={trade}
              onPick={(k) => {
                analytics.scanStart(k);
                setTrade(k);
                setStep(1);
              }}
            />
          ) : (
            <QuestionStep
              index={step - 1}
              answers={answers}
              onAnswer={answer}
              onBack={() => setStep((s) => s - 1)}
            />
          )}
        </div>
      </div>
    </section>
  );
}

/* ── the rail ─────────────────────────────────────────────────────── */
function Rail({
  step,
  trade,
  answers,
  onJump,
}: {
  step: number;
  trade: string | null;
  answers: Record<string, number>;
  onJump: (i: number) => void;
}) {
  const rows = [
    {
      title: "Your trade",
      answer: trade !== null ? verticalFor(trade).label : "",
    },
    ...QUIZ_QUESTIONS.map((q) => ({
      title: q.short,
      answer:
        answers[q.id] !== undefined ? q.options[answers[q.id]].label : "",
    })),
  ];

  return (
    <ol className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:grid lg:gap-0.5 lg:overflow-visible lg:px-0">
      {rows.map((row, i) => {
        const current = step === i;
        const complete = step > i;
        return (
          <li key={row.title} className="flex-none lg:flex-auto">
            <button
              type="button"
              disabled={i > step}
              onClick={() => onJump(i)}
              aria-current={current ? "step" : undefined}
              className={cn(
                "flex w-full items-start gap-3 rounded-2xl px-3.5 py-3 text-left transition-colors disabled:cursor-default",
                current && "bg-surface shadow-[0_0_0_1px_rgb(var(--ink)/0.06)]",
                !current && complete && "hover:bg-surface/60",
              )}
            >
              <i
                className={cn(
                  "mt-px grid h-[22px] w-[22px] flex-none place-items-center rounded-full text-[11px] font-bold not-italic",
                  complete && "bg-accent text-surface",
                  current && "text-accent-text shadow-[inset_0_0_0_2px_rgb(var(--accent))]",
                  !complete && !current && "bg-ink/[.07] text-muted",
                )}
              >
                {complete ? "✓" : i + 1}
              </i>
              <span className="min-w-0">
                <span
                  className={cn(
                    "block whitespace-nowrap text-sm lg:whitespace-normal",
                    current ? "font-bold text-ink" : complete ? "font-semibold text-muted" : "font-semibold text-muted/70",
                  )}
                >
                  {row.title}
                </span>
                {row.answer && (
                  <span className="mt-0.5 hidden text-[12.5px] leading-snug text-muted lg:block">
                    {row.answer}
                  </span>
                )}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

/* ── step 1: the trade ────────────────────────────────────────────── */
function TradeStep({
  picked,
  onPick,
}: {
  picked: string | null;
  onPick: (key: string) => void;
}) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.1em] text-accent-text">
        Step 1 of {STEP_COUNT}
      </p>
      <h2 className="mt-3 text-ink text-[28px] sm:text-[36px]">
        What kind of business is this?
      </h2>
      <p className="mt-3 max-w-[52ch] text-base text-muted">
        So we can work out what you&apos;re losing based on businesses like
        yours, not a general average.
      </p>
      <div className="mt-7 flex flex-wrap gap-2">
        {TRADE_CHOICES.map((c) => (
          <button
            key={c.key || "generic"}
            type="button"
            onClick={() => onPick(c.key)}
            aria-pressed={picked === c.key}
            className={cn(
              "rounded-full px-4 py-2.5 text-[13.5px] font-semibold transition-shadow",
              picked === c.key
                ? "bg-accent text-surface"
                : "bg-surface text-ink shadow-[0_0_0_1px_rgb(var(--ink)/0.08)] hover:shadow-[0_0_0_1px_rgb(var(--accent)/0.6)]",
            )}
          >
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── steps 2–7: the six ───────────────────────────────────────────── */
function QuestionStep({
  index,
  answers,
  onAnswer,
  onBack,
}: {
  index: number;
  answers: Record<string, number>;
  onAnswer: (id: string, option: number) => void;
  onBack: () => void;
}) {
  const q = QUIZ_QUESTIONS[index];
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.1em] text-accent-text">
        Question {index + 1} of {QUIZ_QUESTIONS.length}
      </p>
      <h2 className="mt-3 max-w-[24ch] text-ink text-[24px] sm:text-[32px]">
        {q.question}
      </h2>
      <div className="mt-7 grid max-w-[640px] gap-2.5">
        {q.options.map((o, i) => (
          <button
            key={o.label}
            type="button"
            onClick={() => onAnswer(q.id, i)}
            aria-pressed={answers[q.id] === i}
            className={cn(
              "flex items-start gap-3 rounded-[18px] bg-surface px-[18px] py-4 text-left text-[15px] leading-snug transition-all",
              answers[q.id] === i
                ? "bg-accent-tint shadow-[0_0_0_2px_rgb(var(--accent))]"
                : "shadow-[0_0_0_1px_rgb(var(--ink)/0.07)] hover:-translate-y-px hover:shadow-[0_0_0_1px_rgb(var(--accent)/0.5),0_8px_20px_rgb(var(--ink)/0.07)]",
            )}
          >
            <i
              className={cn(
                "mt-px grid h-[22px] w-[22px] flex-none place-items-center rounded-full text-[11px] font-bold not-italic",
                answers[q.id] === i ? "bg-accent text-surface" : "bg-surface-2 text-muted",
              )}
            >
              {String.fromCharCode(65 + i)}
            </i>
            {o.label}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={onBack}
        className="mt-6 text-[13.5px] font-bold text-muted transition-colors hover:text-ink"
      >
        ← Back
      </button>
    </div>
  );
}

/* ── the result ───────────────────────────────────────────────────── */
function Results({
  outcome,
  vertical,
  onReset,
}: {
  outcome: ReturnType<typeof buildQuizOutcome>;
  vertical: ReturnType<typeof verticalFor>;
  onReset: () => void;
}) {
  const { leaks, cleans, totalLo, totalHi, capped, allClean } = outcome;
  const typicals = typicalsFor(vertical);

  if (allClean) {
    return (
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-accent-text">
          Your scan
        </p>
        <h2 className="mt-3 max-w-[22ch] text-ink text-[28px] sm:text-[36px]">
          By your answers, the inside of your business sounds tight.
        </h2>
        <ul className="mt-6 grid gap-2">
          {cleans.map((c) => (
            <li key={c.q.id} className="text-[15px] text-muted">
              ✓ {c.text}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[56ch] text-base text-muted">
          Nothing here needs fixing. If that&apos;s still true with your real
          numbers, you don&apos;t need to book a call. If you book one
          anyway, I&apos;ll tell you that.
        </p>
        <Restart onReset={onReset} />
      </div>
    );
  }

  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.1em] text-accent-text">
        Your scan
      </p>
      <h2 className="mt-3 max-w-[20ch] text-ink text-[30px] sm:text-[42px]">
        Roughly{" "}
        <em className="not-italic text-accent">
          {usd(totalLo)}–{usd(totalHi)} a month
        </em>
        , every month it stays like this.
      </h2>
      <p className="mt-4 max-w-[64ch] text-base leading-relaxed text-muted">
        This is based on what a typical {vertical.label.toLowerCase()} business
        gets: about {typicals.leads} leads a month at {usd(typicals.job)} a
        job. We used published industry numbers for how many leads get lost
        at each step, and only counted the jobs you would have won. That
        last part is why it&apos;s a range, not one number.
        {capped ? " We kept this number low on purpose." : ""}
      </p>

      <div className="mt-7 border-t border-ink/10">
        {leaks.map((l) => (
          <div
            key={l.q.id}
            className="flex flex-wrap items-baseline gap-x-5 gap-y-1.5 border-b border-ink/[.08] py-4"
          >
            <div className="min-w-[240px] flex-1">
              <b className="block text-[15px] font-bold text-ink">{l.restated}</b>
              <span className="text-[13.5px] leading-snug text-muted">
                {l.q.mechanism}
                {l.untracked && (
                  <em className="not-italic text-accent-text"> · counted cautiously</em>
                )}
              </span>
            </div>
            <b className="whitespace-nowrap text-[19px] font-bold tracking-[-0.03em] text-accent">
              {usd(l.lo)}–{usd(l.hi)}
            </b>
          </div>
        ))}
      </div>

      {cleans.length > 0 && (
        <ul className="mt-4 grid gap-1.5">
          {cleans.map((c) => (
            <li key={c.q.id} className="text-[13.5px] text-muted">
              ✓ {c.text}
            </li>
          ))}
        </ul>
      )}

      {/* The gap between this and the call, said plainly — it is the
          reason to book, and the SOP's promise. */}
      <div className="mt-8 border-l-2 border-accent pl-5">
        <p className="max-w-[54ch] text-[17px] font-semibold leading-snug text-ink">
          That&apos;s the number for a typical business in your industry. On
          a 15-minute call, we work out your actual number.
        </p>
        <p className="mt-2 max-w-[58ch] text-[15px] leading-relaxed text-muted">
          We use how many leads you really get, what a job is really worth
          to you, and the problems these six questions didn&apos;t cover. The
          full check looks at seventeen.
        </p>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <BookingButton />
        <Link href={WHAT_WE_DO_URL} className="pill pill--white">
          See what gets installed
        </Link>
      </div>
      <Restart onReset={onReset} />
    </div>
  );
}

function Restart({ onReset }: { onReset: () => void }) {
  return (
    <button
      type="button"
      onClick={onReset}
      className="mt-6 text-[13.5px] font-bold text-muted transition-colors hover:text-ink"
    >
      Start the scan again
    </button>
  );
}
