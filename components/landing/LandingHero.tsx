import Link from "next/link";
import { SCAN_URL } from "@/config/brand";
import BookingButton from "./BookingButton";
import HeroScene from "./HeroScene";

/**
 * Home hero — the approved mock. Headline left with one highlighted phrase
 * ("booked jobs": black text on a gold marker stroke, `.marker` in
 * globals.css — NOT gold text, and the full stop stays outside the stroke;
 * Kevin, 2026-12-04), one sentence, gold + white pills and the fine print; the calendar demo
 * (HeroScene) on the right. The "Built for" niche chips run as a ticker
 * directly under the hero (TradesTicker).
 *
 * The headline is longer than the one the mock was drawn with, so it is
 * set a step smaller — at 66px it ran to five lines and pushed the pills
 * off the first screen.
 */
export default function LandingHero() {
  return (
    <section className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-8 px-5 pb-6 pt-6 sm:gap-10 sm:pb-8 sm:pt-10 sm:px-8 xl:px-12 lg:grid-cols-[1.15fr_.85fr]">
      <div>
        <h1 className="text-ink text-[38px] sm:text-[48px] lg:text-[60px]">
          We build and deploy custom AI infrastructure that turns more of your
          leads into <em className="marker mr-0 pr-[0.04em]">booked jobs</em>.
        </h1>
        <p className="mt-6 max-w-[52ch] text-[19px] leading-[1.45] text-muted">
          Custom AI infrastructure for home exterior and emergency service
          businesses. It responds, follows up, and books — around the clock.
          We focus on what we&apos;re good at, so you can focus on what
          you&apos;re good at.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <BookingButton />
          <Link href={SCAN_URL} className="pill pill--white">
            Run the free scan
          </Link>
        </div>
        <p className="mt-4 max-w-[52ch] text-sm text-muted">
          Book a demo or watch below to see what this would look like for your
          business.
        </p>
      </div>

      <HeroScene />
    </section>
  );
}
