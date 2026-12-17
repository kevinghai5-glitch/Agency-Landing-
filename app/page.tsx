import { BRAND_NAME } from "@/config/brand";
import { pageMetadata } from "@/lib/seo";
import LandingHero from "@/components/landing/LandingHero";
import TradesTicker from "@/components/landing/TradesTicker";
import WatchPanel from "@/components/landing/WatchPanel";
import NewStandard from "@/components/landing/NewStandard";
import CallAndSystem from "@/components/landing/CallAndSystem";
import LandingFinalCta from "@/components/landing/LandingFinalCta";

export const metadata = pageMetadata({
  path: "/",
  title: `${BRAND_NAME} — AI Lead Follow-Up for Roofers and Home Services`,
  description:
    "Custom AI that answers, books and follows up every lead for roofers and home service businesses in Canada and the US: missed-call text-back, instant replies and quote follow-up.",
});

/**
 * / — the home page, built from the approved mock (V3 final):
 *
 *   1. Hero — headline, one sentence, gold + white pills, the calendar demo
 *      (it plays by itself); then the "Built for" niche chips as a news-bar ticker.
 *   2. The video, immediately: the hero points at it ("Watch below.") and
 *      it carries no heading of its own.
 *   3. Where this is going — the new-standard card: manual vs. system,
 *      crew photo on the manual side.
 *   4. The call · The system — two halves: the timeline and the compact
 *      workflows card with "See the whole system →".
 *   5. Close — one line, one gold pill, on the bottom aurora.
 *
 *
 * No forms of any kind on this page (the hero's phone is a picture).
 * Copy rules carry over: no invented dollar figures, no pricing, no
 * "guaranteed", no hype vocabulary.
 */
export default function Page() {
  return (
    <main>
      <LandingHero />
      <TradesTicker />
      <WatchPanel />
      <NewStandard />
      <CallAndSystem />
      <LandingFinalCta />
    </main>
  );
}
