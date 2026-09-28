/**
 * /what-we-do hero — the headline and one line, nothing else. No CTAs:
 * the page's job is to show what gets installed, and the closing block
 * carries the ask.
 *
 * It starts where the home page's headline starts. The home hero is a
 * two-column grid centred against its 560px scene, which puts its h1 85px
 * below the section top on desktop and 24px on phones; with no scene here,
 * those offsets are set directly so the two pages open on the same line.
 */
export default function WwdHero() {
  return (
    <section className="mx-auto max-w-[1600px] px-5 pb-10 pt-6 sm:px-8 sm:pb-14 sm:pt-[85px] xl:px-12">
      <div>
        <h1 className="max-w-[20ch] text-ink text-[40px] sm:text-[52px] lg:text-[66px]">
          A full-time AI system that answers{" "}
          <em className="not-italic text-accent">every enquiry</em> you already
          get — around the clock.
        </h1>
        <p className="mt-6 max-w-[44ch] text-[19px] leading-[1.45] text-muted">
          Installed into your business. Built for home exterior and emergency
          service businesses — if a missed call costs you a job, this applies.
        </p>
      </div>
    </section>
  );
}
