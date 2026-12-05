import Link from "next/link";
import { notFound } from "next/navigation";
import { BRAND_NAME, WHAT_WE_DO_URL, workflowUrl } from "@/config/brand";
import { WORKFLOWS, WORKFLOW_BY_ID, type Workflow } from "@/config/workflows";
import { WORKFLOW_PAGES } from "@/config/workflow-pages";
import { DEMOS } from "@/config/demos";
import { pageMetadata, workflowLd } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { SectionHead } from "@/components/ui/section-head";
import FaqList from "@/components/ui/faq-list";
import Rich from "@/components/ui/rich";
import WatchDemo from "@/components/what-we-do/WatchDemo";
import WwdClosing from "@/components/what-we-do/WwdClosing";
import { PieceIcon } from "@/components/what-we-do/icons";
import { cn } from "@/lib/utils";

/**
 * /what-we-do/{id} — one page per workflow, so each can be found on its own
 * ("missed call text back for roofers") and quoted by AI assistants.
 *
 *   Top        ← What we do · where it sits · its name · the opening
 *              paragraph | the demo (the board's modal) · the facts:
 *              starts when, included, left out (only if …)
 *   Compare    Without it / With it — the demo's own captions | how it
 *              works, in order
 *   Questions  what owners ask about it · the workflows it works with
 *   Closing    the same as /what-we-do's
 *
 * Copy: config/workflow-pages.ts (its rules bind this page). Names,
 * triggers and "comes off" from config/workflows.ts; captions from
 * config/demos.ts. Not in the nav: reached from the demo's "How it works"
 * link, the roofing page and the sitemap.
 *
 * NO COUNTS in any heading, label or button. No prices. No forms (A2P):
 * the demo button and the links are the only controls; nav, footer and
 * chat widget come from the root layout, untouched.
 */

type Params = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return WORKFLOWS.map((w) => ({ id: w.id }));
}

export async function generateMetadata({ params }: Params) {
  const { id } = await params;
  const page = WORKFLOW_PAGES[id];
  if (!page) return {};
  return pageMetadata({
    path: workflowUrl(id),
    title: `${page.seo} — ${BRAND_NAME}`,
    description: page.description,
  });
}

const JOB = { answer: "Answer", book: "Book", chase: "Chase" } as const;

/** The label over the name: which part of the build it is. */
function eyebrow(w: Workflow) {
  switch (w.group) {
    case "always":
      return `Standard build · ${JOB[w.job ?? "answer"]}`;
    case "conditional":
      return "On unless there’s a reason not to";
    case "scoped":
      return "Scoped on the call";
    case "future":
      return "Future additional service";
  }
}

/** The "Included" fact. */
function place(w: Workflow) {
  switch (w.group) {
    case "always":
      return "Yes. It’s part of the standard build.";
    case "conditional":
      return "Yes, unless there’s a reason to leave it out.";
    case "scoped":
      return "No, it’s an add-on. We’ll ask you about it on the call.";
    case "future":
      return "No, it’s a future add-on. We scope it and price it with you on the call.";
  }
}

const sentence = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** A sub-panel's heading: smaller than the page's h1. */
const H2 = "text-[28px] sm:text-[34px] lg:text-[40px]";

export default async function WorkflowPage({ params }: Params) {
  const { id } = await params;
  const w = WORKFLOW_BY_ID[id];
  const page = WORKFLOW_PAGES[id];
  if (!w || !page) notFound();
  const demo = DEMOS[id];
  const related = page.related.map((r) => WORKFLOW_BY_ID[r]).filter(Boolean);
  const dashed = w.group === "scoped" || w.group === "future";

  const facts: [string, string][] = [
    ["Starts when", sentence(w.trigger)],
    ["Included", place(w)],
    ...(w.offCondition ? [["Left out", sentence(w.offCondition)] as [string, string]] : []),
  ];

  return (
    <main>
      <JsonLd data={workflowLd(w, page.description, page.faq)} />

      {/* TOP */}
      <section className="mx-auto max-w-[1600px] px-5 pt-6 sm:px-8 sm:pt-12 xl:px-12">
        <div className="panel">
          <Link
            href={WHAT_WE_DO_URL}
            className="inline-flex items-center gap-1.5 rounded-full text-[14px] font-semibold text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span aria-hidden="true">←</span> What we do
          </Link>
          <div className="mt-6 grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div>
              <SectionHead as="h1" eyebrow={eyebrow(w)} title={w.name} />
              <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-muted">{page.lede}</p>
            </div>
            <div className="flex flex-col gap-3 lg:pt-8">
              <WatchDemo id={id} />
              <dl
                className={cn(
                  "flex flex-col gap-4 rounded-[22px] p-5",
                  dashed ? "border border-dashed border-ink/20" : "bg-surface-2",
                )}
              >
                {facts.map(([k, v]) => (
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

      {/* COMPARE + HOW IT RUNS */}
      <section className="mx-auto max-w-[1600px] px-5 pt-3 sm:px-8 xl:px-12">
        <div className="panel grid gap-x-14 gap-y-10 lg:grid-cols-2">
          <div>
            <SectionHead
              eyebrow="Before and after"
              title={
                <>
                  Without it, and <em>with it.</em>
                </>
              }
              headingClassName={H2}
            />
            <div className="mt-6 flex flex-col gap-3">
              <Compare label="Without it" lines={demo.without.captions} />
              <Compare label="With it" lines={demo.with.captions} lit />
            </div>
          </div>
          <div>
            <SectionHead
              eyebrow="Step by step"
              title={
                <>
                  How it <em>works.</em>
                </>
              }
              headingClassName={H2}
            />
            <ol className="mt-6 flex flex-col gap-3">
              {page.steps.map((step, i) => (
                <li key={step} className="on-panel flex items-start gap-4 rounded-[22px] bg-surface p-4 sm:p-5">
                  <span
                    aria-hidden="true"
                    className="grid h-8 w-8 flex-none place-items-center rounded-full bg-ink text-[14px] font-bold text-surface"
                  >
                    {i + 1}
                  </span>
                  <span className="pt-1 text-[15.5px] font-medium leading-snug text-ink">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* QUESTIONS + WORKS WITH */}
      <section className="mx-auto max-w-[1600px] px-5 pt-3 sm:px-8 xl:px-12">
        <div className="panel">
          <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <SectionHead
              eyebrow="Questions"
              title={
                <>
                  What owners <em>ask about it.</em>
                </>
              }
              headingClassName={H2}
            />
            <FaqList items={page.faq} />
          </div>

          {related.length > 0 && (
            <div className="mt-10 border-t border-ink/10 pt-7">
              <h2 className="text-[16px] leading-snug text-ink">Works with</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {related.map((r) => (
                  <li key={r.id} className="max-w-full">
                    <Link
                      href={workflowUrl(r.id)}
                      className="on-panel-sm flex min-h-9 max-w-full items-center gap-2 rounded-[18px] bg-surface py-1.5 pl-3 pr-3.5 text-[13.5px] font-bold leading-tight tracking-[-0.02em] text-ink transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <PieceIcon of={r.id} className="h-4 w-4 text-accent" />
                      {r.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href={WHAT_WE_DO_URL}
                    className="flex min-h-9 items-center rounded-[18px] px-3 py-1.5 text-[13.5px] font-semibold text-muted underline decoration-ink/25 underline-offset-[3px] transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    Everything we build →
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </div>
      </section>

      <WwdClosing />
    </main>
  );
}

/** One side of the story, in the demo's own two lines. "With it" is the
 *  white card; "Without it" sits back on the panel's grey. */
function Compare({ label, lines, lit = false }: { label: string; lines: string[]; lit?: boolean }) {
  return (
    <div className={cn("rounded-[22px] p-5", lit ? "on-panel bg-surface" : "bg-surface-2")}>
      <p className={cn("text-[12px] font-bold uppercase tracking-[0.08em]", lit ? "text-accent-text" : "text-muted")}>
        {label}
      </p>
      <ul className="mt-2.5 flex flex-col gap-2">
        {lines.map((line) => (
          <li key={line} className="text-[15.5px] leading-snug text-muted">
            <Rich text={line} />
          </li>
        ))}
      </ul>
    </div>
  );
}
