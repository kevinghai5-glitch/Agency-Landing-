import type { Metadata } from "next";
import { BRAND_NAME } from "@/config/brand";
import WwdHero from "@/components/what-we-do/WwdHero";
import Board from "@/components/what-we-do/Board";
import NotForYou from "@/components/what-we-do/NotForYou";
import WwdClosing from "@/components/what-we-do/WwdClosing";

export const metadata: Metadata = {
  title: `What we do — ${BRAND_NAME}`,
  description:
    "The AI system we install into home exterior and emergency service businesses to answer every enquiry they already get — around the clock.",
};

/**
 * /what-we-do — the approved mock:
 *
 *   Hero       h1 + one line on the left; on the right three tiles
 *              (answers, books, chases) that light up in turn, each
 *              playing a tiny scene. The headline itself stays still.
 *              No CTAs. (WwdHero.tsx)
 *   Built      one panel (Board.tsx): answer | book | chase side by side
 *              (icon, name and one line each — tap one to watch it), then
 *              the same columns again: what is built every time, what is
 *              on unless there's a reason not to, and the 24/7 Service
 *              Agent scoped on the call; then the future additional
 *              services in a strip. A name opens its demo in a modal
 *              (WorkflowCard → DemoDialog).
 *   Not for    the two businesses we turn away (NotForYou)
 *   Closing    the stake and the two doors, on the bottom aurora
 *
 * NO COUNTS anywhere on this page. The offer is tailored on the call, so
 * "ten", "five" and "fifteen" must not come back in any heading or label.
 *
 * RULES: no pricing or dollar figures; no testimonials, logos, case
 * studies, counters, stock or AI imagery; no forms of any kind — the A2P
 * attestation depends on zero phone/consent fields site-wide (the demo's
 * "form" is drawn with static divs); no live GoHighLevel connection.
 * Nav, footer and chat widget come from the root layout, untouched.
 */
export default function WhatWeDoPage() {
  return (
    <main>
      <WwdHero />
      <Board />
      <NotForYou />
      <WwdClosing />
    </main>
  );
}
