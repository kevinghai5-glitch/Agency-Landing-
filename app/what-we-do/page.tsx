import { BRAND_NAME, WHAT_WE_DO_URL } from "@/config/brand";
import { pageMetadata, servicesLd } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import WwdHero from "@/components/what-we-do/WwdHero";
import Board from "@/components/what-we-do/Board";
import NotForYou from "@/components/what-we-do/NotForYou";
import WwdClosing from "@/components/what-we-do/WwdClosing";

// No counts in the title or description either: the page must never read
// as a closed menu of N things.
export const metadata = pageMetadata({
  path: WHAT_WE_DO_URL,
  title: `What We Build: Lead Response, Booking and Follow-Up — ${BRAND_NAME}`,
  description:
    "Every lead answered, booked and followed up: instant replies to website forms, missed-call text-back, booking reminders, quote follow-up and review requests, built around your business. Tap any one to watch a demo.",
});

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
      <JsonLd data={servicesLd()} />
      <WwdHero />
      <Board />
      <NotForYou />
      <WwdClosing />
    </main>
  );
}
