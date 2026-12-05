import Link from "next/link";
import { BRAND_NAME, ROOFING_URL, SCAN_URL, WHAT_WE_DO_URL, workflowUrl } from "@/config/brand";
import { ALWAYS, WORKFLOW_BY_ID, type Workflow } from "@/config/workflows";
import { ROOFING, ROOFING_FACTS, ROOFING_FAQ, ROOFING_LEAKS } from "@/config/roofing";
import { pageMetadata, tradeLd } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { SectionHead } from "@/components/ui/section-head";
import SwipeRow from "@/components/ui/swipe-row";
import FaqList from "@/components/ui/faq-list";
import BookingButton from "@/components/landing/BookingButton";
import WatchDemo from "@/components/what-we-do/WatchDemo";
import WwdClosing from "@/components/what-we-do/WwdClosing";
import { PieceIcon } from "@/components/what-we-do/icons";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  path: ROOFING_URL,
  title: `${ROOFING.seo} — ${BRAND_NAME}`,
  description: ROOFING.description,
});

/**
 * /roofing — the first trade page. Roofers are the top trade (Kevin,
 * 2026-12-05); every trade is still accepted.
 *
 *   Top        For roofers · the line · gold + white pills | the Missed
 *              Call Text‑Back demo (Apex Roofing — the demos are a
 *              roofer's already) and three plain facts
 *   Leaks      where roofing jobs slip away, and what closes each one
 *              (each fix links to its workflow page). Swipes on phones.
 *   Build      answer | book | chase, as links to the workflow pages.
 *              Swipes on phones too.
 *   Questions  what roofers ask
 *   Closing    the same as /what-we-do's
 *
 * Copy: config/roofing.ts (its rules bind this page). Linked from the
 * footer, not the nav (the nav is the three funnel pages only).
 *
 * NO COUNTS in any heading, label or button. No prices. No forms (A2P):
 * buttons and links only; nav, footer and chat widget come from the root
 * layout, untouched.
 */
const H2 = "text-[28px] sm:text-[34px] lg:text-[40px]";

const JOBS = [
  { key: "answer" as const, title: "Answer" },
  { key: "book" as const, title: "Book" },
  { key: "chase" as const, title: "Chase" },
];

export default function RoofingPage() {
  return (
    <main>
      <JsonLd
        data={tradeLd({
          path: ROOFING_URL,
          name: "AI lead follow-up for roofing companies",
          description: ROOFING.description,
          audience: "Roofing companies in Canada and the United States",
          faqs: ROOFING_FAQ,
        })}
      />

      {/* TOP */}
      <section className="mx-auto max-w-[1600px] px-5 pt-6 sm:px-8 sm:pt-12 xl:px-12">
        <div className="panel">
          <div className="grid gap-x-14 gap-y-9 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center">
            <div>
              <SectionHead
                as="h1"
                eyebrow="For roofers"
                title={
                  <>
                    You can’t answer the phone on a roof. <em>Every lead still gets a reply.</em>
                  </>
                }
              />
              <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">{ROOFING.lede}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <BookingButton />
                <Link href={SCAN_URL} className="pill pill--white">
                  Run the free scan
                </Link>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <WatchDemo id="missed-call-text-back" title="See what happens when you miss a call" pageLinks />
              <dl className="flex flex-col gap-4 rounded-[22px] bg-surface-2 p-5">
                {ROOFING_FACTS.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[12px] font-bold uppercase tracking-[0.08em] text-accent-text">{k}</dt>
                    <dd className="mt-1 text-[15px] font-medium leading-snug text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* WHERE JOBS SLIP AWAY */}
      <section className="mx-auto max-w-[1600px] px-5 pt-3 sm:px-8 xl:px-12">
        <div className="panel">
          <SectionHead
            eyebrow="Where leads get lost"
            title={
              <>
                Where roofers <em>lose jobs.</em>
              </>
            }
            lede="And what fixes each one."
            headingClassName={H2}
            className="mb-7"
          />
          <SwipeRow
            label="Where roofers lose jobs"
            gridClassName="sm:grid-cols-2 sm:gap-3 lg:grid-cols-3"
            itemClassName="w-[87%] max-w-[360px]"
          >
            {ROOFING_LEAKS.map((leak) => (
              <div key={leak.title} className="on-panel flex min-w-0 flex-1 flex-col rounded-[22px] bg-surface p-5">
                <h3 className="text-[19px] leading-snug text-ink">{leak.title}</h3>
                <p className="mt-2 text-[15px] leading-snug text-muted">{leak.body}</p>
                <p className="mt-auto pt-5 text-[12px] font-bold uppercase tracking-[0.08em] text-accent-text">
                  What fixes it
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {leak.fixes.map((id) => (
                    <li key={id} className="max-w-full">
                      <WorkflowLink w={WORKFLOW_BY_ID[id]} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </SwipeRow>
        </div>
      </section>

      {/* THE BUILD */}
      <section className="mx-auto max-w-[1600px] px-5 pt-3 sm:px-8 xl:px-12">
        <div className="panel">
          <SectionHead
            eyebrow="What gets built"
            title={
              <>
                The standard build, <em>for a roofer.</em>
              </>
            }
            lede="Shaped around your business on the call. Tap any one to see how it works."
            headingClassName={H2}
            className="mb-7"
          />
          <SwipeRow label="The standard build" gridClassName="sm:gap-3 lg:grid-cols-3" itemClassName="w-[87%] max-w-[360px]">
            {JOBS.map((job) => (
              <div key={job.key} className="min-w-0 flex-1 rounded-[22px] bg-surface-2 p-5">
                <h3 className="flex items-center gap-2.5 text-[18px] text-ink">
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-accent-tint text-accent-text">
                    <PieceIcon of={job.key} className="h-4 w-4" />
                  </span>
                  {job.title}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {ALWAYS.filter((w) => w.job === job.key).map((w) => (
                    <li key={w.id} className="max-w-full">
                      <WorkflowLink w={w} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </SwipeRow>
          <p className="mt-5 text-[15px] font-medium text-muted">
            Want AI to answer their questions and book inspections too? That’s the{" "}
            <Link
              href={workflowUrl("service-agent")}
              className="font-semibold text-ink underline decoration-ink/30 underline-offset-[3px] hover:decoration-ink"
            >
              24/7 Service Agent
            </Link>
            , an add-on we talk about on the call.{" "}
            <Link
              href={WHAT_WE_DO_URL}
              className="font-semibold text-ink underline decoration-ink/30 underline-offset-[3px] hover:decoration-ink"
            >
              See every demo →
            </Link>
          </p>
        </div>
      </section>

      {/* QUESTIONS */}
      <section className="mx-auto max-w-[1600px] px-5 pt-3 sm:px-8 xl:px-12">
        <div className="panel">
          <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <SectionHead
              eyebrow="Questions"
              title={
                <>
                  What roofers <em>ask us.</em>
                </>
              }
              headingClassName={H2}
              className="lg:sticky lg:top-10 lg:self-start"
            />
            <FaqList items={ROOFING_FAQ} />
          </div>
        </div>
      </section>

      <WwdClosing />
    </main>
  );
}

/** A workflow as a link to its own page: icon and name. Anything outside
 *  the standard build says so and gets the dashed outline it has on the
 *  board. */
function WorkflowLink({ w }: { w: Workflow }) {
  const extra = w.group === "scoped" || w.group === "future";
  return (
    <Link
      href={workflowUrl(w.id)}
      className={cn(
        "flex min-h-9 max-w-full items-center gap-2 rounded-[18px] py-1.5 pl-3 pr-3.5 text-[13.5px] font-bold leading-tight tracking-[-0.02em] text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        extra ? "border border-dashed border-ink/25 hover:bg-surface-2" : "on-panel-sm bg-surface hover:bg-surface-2",
      )}
    >
      <PieceIcon of={w.id} className="h-4 w-4 text-accent" />
      <span className="min-w-0">
        {w.name}
        {extra && <span className="font-medium text-muted"> · add-on</span>}
      </span>
    </Link>
  );
}
