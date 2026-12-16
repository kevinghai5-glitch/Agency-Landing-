import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { createRoot } from "react-dom/client";
import DemoPanel from "@/components/what-we-do/DemoPanel";
import { PieceIcon } from "@/components/what-we-do/icons";
import { WORKFLOW_BY_ID } from "@/config/workflows";
import { addHotLeadDemos, hotLeadDemo } from "./hot-lead";
import { NEXT, ORDER, SECTIONS } from "./order";
import "./presenter.css";

/**
 * THE PRESENTER — one workflow at a time, for screen-sharing on sales calls.
 *
 * The stage is the site's own DemoPanel, untouched: same phones, same
 * switch, same words. This file only adds the list on the left, the arrow
 * keys and the buttons that lead from one demo to the next; presenter.css
 * only changes size and placement.
 *
 * Built into presenter/reclaimedhq-demo.html by `npm run build:presenter`.
 */
const noop = () => {};

function Presenter() {
  // `from`: the demo whose button brought you here, if one did.
  const [{ id, from }, setAt] = useState<{ id: string; from?: string }>({ id: ORDER[0] });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      // Whatever was clicked last would otherwise pick up a focus ring.
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      setAt((now) => ({ id: ORDER[Math.min(ORDER.length - 1, Math.max(0, ORDER.indexOf(now.id) + step))] }));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="ps">
      <nav className="ps-rail" aria-label="Workflows">
        <div className="ps-brand">
          <span className="brand-mark" aria-hidden="true" />
          ReclaimedHQ
        </div>
        {SECTIONS.map((section) => (
          <section key={section.title}>
            <h2 className={section.job ? "ps-job" : "ps-rule"}>
              {section.job && (
                <i>
                  <PieceIcon of={section.job} />
                </i>
              )}
              {section.title}
            </h2>
            <ul>
              {section.ids.map((to) => (
                <li key={to}>
                  <button type="button" aria-current={to === id ? "true" : undefined} onClick={() => setAt({ id: to })}>
                    {WORKFLOW_BY_ID[to].name}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>
      <Stage key={`${id}<${from}`} id={id} from={from} go={(to) => setAt({ id: to, from: id })} />
    </div>
  );
}

/** The demo, plus the buttons to whatever it leads to. Those sit between the
 *  phones, above Replay, so they are placed inside the panel's own layout. */
function Stage({ id, from, go }: { id: string; from?: string; go: (id: string) => void }) {
  const stage = useRef<HTMLElement>(null);
  const [spot, setSpot] = useState<Element | null>(null);
  useLayoutEffect(() => setSpot(stage.current?.querySelector(".rd-head-r") ?? null), []);
  const links = NEXT[id];
  // The panel looks its film up by id, so a version of a demo is an id too.
  const film = id === "owner-hot-lead-alert" ? hotLeadDemo(from) : id;

  return (
    <main className="ps-stage" ref={stage}>
      <DemoPanel workflow={{ ...WORKFLOW_BY_ID[id], id: film }} onClose={noop} />
      {spot &&
        links &&
        createPortal(
          <div className="ps-next">
            {links.map((link) => (
              <button key={link.to} type="button" onClick={() => go(link.to)}>
                <span>
                  <small>{link.when}</small>
                  {WORKFLOW_BY_ID[link.to].name}
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            ))}
          </div>,
          spot,
        )}
    </main>
  );
}

addHotLeadDemos();
createRoot(document.getElementById("root")!).render(<Presenter />);
