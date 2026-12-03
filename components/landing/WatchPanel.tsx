import Vsl from "./Vsl";

/**
 * The video, straight under the hero, in a beige panel and nothing else —
 * no heading, no copy beside it. The hero's "Watch below." is the only
 * pointer it gets.
 */
export default function WatchPanel() {
  return (
    <section className="mx-auto max-w-[1600px] px-5 pt-2 sm:px-8 xl:px-12">
      <div className="panel">
        <div className="mx-auto max-w-[1000px]">
          <Vsl />
        </div>
      </div>
    </section>
  );
}
