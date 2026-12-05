import { BRAND_NAME, FAQ_URL } from "@/config/brand";
import { FAQ } from "@/config/faq";
import { faqLd, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { SectionHead } from "@/components/ui/section-head";
import WwdClosing from "@/components/what-we-do/WwdClosing";
import FaqList from "@/components/ui/faq-list";

export const metadata = pageMetadata({
  path: FAQ_URL,
  title: `FAQ: AI Lead Follow-Up for Home Service Businesses — ${BRAND_NAME}`,
  description:
    "Straight answers for roofers and home service owners: what ReclaimedHQ does, how it works with the software you already use, how long setup takes and why we don't post a price.",
});

/**
 * /faq — Kevin's answers to what owners ask before they book (config/faq.ts,
 * his words, 2026-12-05). Linked from the footer, not the nav.
 *
 * Every answer is in the page's HTML even when it is folded shut (a
 * <details> element), so search engines and AI assistants read all of it;
 * the same questions go out as FAQPage structured data. Folded so the page
 * isn't a wall on a phone; the first one starts open.
 *
 * Heading and list sit side by side from lg (the heading stays put while
 * the list scrolls), stacked below that. The closing block is the same as
 * /what-we-do's.
 *
 * No forms (A2P): <details> is a disclosure, not a form control. Nav,
 * footer and chat widget come from the root layout, untouched.
 */
export default function FaqPage() {
  return (
    <main>
      <JsonLd data={faqLd()} />
      <section className="mx-auto max-w-[1600px] px-5 pt-6 sm:px-8 sm:pt-12 xl:px-12">
        <div className="panel">
          <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <SectionHead
              as="h1"
              eyebrow="FAQ"
              title={
                <>
                  Questions owners ask <em>before they book.</em>
                </>
              }
              lede="Straight answers to what roofers and home service owners ask us most."
              className="lg:sticky lg:top-10 lg:self-start"
            />
            <FaqList items={FAQ} />
          </div>
        </div>
      </section>
      <WwdClosing />
    </main>
  );
}
