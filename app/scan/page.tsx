import { BRAND_NAME, SCAN_URL } from "@/config/brand";
import { pageMetadata } from "@/lib/seo";
import ScanStepper from "@/components/scan/ScanStepper";

export const metadata = pageMetadata({
  path: SCAN_URL,
  title: `Free Lead Scan for Home Service Businesses — ${BRAND_NAME}`,
  description:
    "Six questions about what happens after someone contacts your business, priced against what your trade typically loses. No signup, nothing sent anywhere.",
});

/**
 * /scan — the free scan. Six questions from the Zoom playbook (§5.4) and
 * a priced result, and nothing else on the page.
 *
 * WHAT IT IS NOT, since it used to be: there is no website field and no
 * business-name field. The instant website scan (speed, reviews, booking
 * link, tap-to-call) is gone from the funnel — those four measured values
 * are read out on the call from Kevin's dashboard instead, where a number
 * can be checked before it is said.
 *
 * INDUSTRY TYPICALS, ON PURPOSE. Nothing is typed in: the visitor picks a
 * trade and answers six questions, and the page prices the leaks against
 * what that trade typically sees (config/verticals.ts). Their own enquiry
 * volume and job value go in on the call, where the Leak Calculator reruns
 * the same arithmetic on their figures. The result copy says so plainly —
 * that gap IS the reason to book.
 *
 * COPY RULES — banned on this page:
 *   • Lead-gen language: "get more leads", "generate leads", "grow your
 *     traffic", "get found online".
 *   • Precise invented dollar figures. Ranges only, always hedged
 *     ("roughly", "at roofing-typical job values"), always derived from
 *     config/verticals.ts, never a specific number presented as THEIRS.
 *   • Service pricing / offer copy, hype vocabulary ("skyrocket",
 *     "secret"), and the word "guaranteed" — pricing lives on the call.
 *   • Any promise of an emailed or delivered report: the result renders on
 *     screen, immediately, and that IS the free artifact.
 *
 * ⚠️ A2P: zero forms and zero inputs here — every control is a button.
 * The site-wide attestation depends on no phone or consent field existing
 * on any page carrying the chat widget.
 */
export default function Page() {
  return (
    <main>
      <ScanStepper />
    </main>
  );
}
