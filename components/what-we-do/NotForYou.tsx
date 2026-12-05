import { SectionHead } from "@/components/ui/section-head";
import SwipeRow from "@/components/ui/swipe-row";

/**
 * Who this isn't for — straight from the offer doc's "Not a fit" list.
 *
 * It earns its place twice over: saying who you turn away is worth more
 * than another feature card, and it keeps demos off the calendar that were
 * never going to close. Both reasons are the doc's, not inventions.
 *
 * Deliberately NOT a scare block and NOT a sales line in disguise — it
 * says the two things plainly and gets out of the way. No pricing, no
 * figures, no "most companies" claims.
 */
export default function NotForYou() {
  return (
    <section className="mx-auto max-w-[1600px] px-5 pt-16 sm:px-8 xl:px-12">
      <div className="panel">
        <SectionHead
          eyebrow="Before you book"
          title={
            <>
              Two businesses we <em>turn away.</em>
            </>
          }
          className="mb-6 max-w-[60ch]"
        />
        {/* Side by side from md; on phones, swiped rather than stacked. */}
        <SwipeRow label="Who this isn't for" gridClassName="sm:gap-3 md:grid-cols-2">
          <Reason title="You don't have enquiries coming in yet">
            This system works on the leads you already get — it answers them
            faster and chases them longer. It doesn't find you new ones. If
            the phone isn't ringing at all, we're the wrong call, and we'll
            tell you that rather than take the money.
          </Reason>
          <Reason title="You already answer everything, fast">
            If someone picks up every call inside a few minutes, replies to
            every form the same hour and chases every quiet quote, there's
            nothing here for us to recover. That's rare — but if it's you,
            you don't need us.
          </Reason>
        </SwipeRow>
      </div>
    </section>
  );
}

function Reason({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="on-panel min-w-0 flex-1 rounded-[22px] bg-surface px-[18px] py-5">
      <h3 className="text-[17px] font-bold leading-snug tracking-[-0.02em] text-ink">
        {title}
      </h3>
      <p className="mt-2 text-[14px] leading-[1.5] text-muted">{children}</p>
    </div>
  );
}
