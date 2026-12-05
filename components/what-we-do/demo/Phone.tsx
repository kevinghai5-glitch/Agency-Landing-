"use client";

import { useEffect, useRef, type ReactNode } from "react";
import clsx from "clsx";
import type { AppKind, Calendar, Owner, PhoneScript, PhoneState, Thread, Web } from "@/config/demos";

/**
 * ONE PHONE. Every screen it can show is in the DOM at once (call, lock
 * screen, message thread, a web page, a voice note); `state.screen` decides
 * which one is visible and the counts in `state` decide how much of each
 * has happened yet. Styles and the sizing trick are in ./demo.css.
 *
 * It is a picture, so it is aria-hidden: the two captions beside it say
 * what happens. ⚠️ A2P: the composer, the website form and the chat box in
 * here are <div>s. Never an <input>, <textarea> or <form>.
 */

const BUZZ: Keyframe[] = [
  { transform: "none" },
  { transform: "translateX(-1.6px) rotate(-0.4deg)", offset: 0.14 },
  { transform: "translateX(1.6px) rotate(0.4deg)", offset: 0.28 },
  { transform: "translateX(-1.6px) rotate(-0.4deg)", offset: 0.42 },
  { transform: "translateX(1.6px) rotate(0.4deg)", offset: 0.56 },
  { transform: "translateX(-1.6px) rotate(-0.4deg)", offset: 0.7 },
  { transform: "translateX(1.6px) rotate(0.4deg)", offset: 0.84 },
  { transform: "none" },
];

/* The bars of the voice-note waveform, as heights in phone units. */
const WAVE = [14, 26, 40, 22, 34, 50, 30, 18, 38, 46, 24, 12, 30, 44, 52, 36, 20, 28, 42, 32, 16, 24, 48, 38, 26, 14, 34, 44, 22, 30, 18, 12];

const I = {
  signal: (
    <svg viewBox="0 0 18 12" aria-hidden="true">
      <rect x="0" y="8" width="3" height="4" rx=".8" />
      <rect x="5" y="5.5" width="3" height="6.5" rx=".8" />
      <rect x="10" y="3" width="3" height="9" rx=".8" />
      <rect x="15" y="0" width="3" height="12" rx=".8" />
    </svg>
  ),
  wifi: (
    <svg viewBox="0 0 16 12" aria-hidden="true">
      <path d="M1.6 4.6a9.2 9.2 0 0 1 12.8 0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M4 7.1a5.8 5.8 0 0 1 8 0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="8" cy="10" r="1.3" />
    </svg>
  ),
  batt: (
    <svg viewBox="0 0 27 12" aria-hidden="true">
      <rect x=".5" y=".5" width="22" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".4" />
      <rect x="2" y="2" width="19" height="8" rx="1.9" />
      <path d="M24.2 4v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2z" opacity=".45" />
    </svg>
  ),
  call: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  ),
  end: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08c-.18-.17-.29-.42-.29-.7 0-.28.11-.53.29-.71C3.34 8.78 7.46 7 12 7s8.66 1.78 11.71 4.67c.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.11-.7-.28-.79-.74-1.69-1.36-2.67-1.85-.33-.16-.56-.5-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z" />
    </svg>
  ),
  bubble: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 4c-4.97 0-9 3.25-9 7.25 0 2.29 1.32 4.33 3.38 5.66-.13.96-.56 2.02-1.38 2.84 1.8-.14 3.3-.75 4.38-1.57.83.21 1.71.32 2.62.32 4.97 0 9-3.25 9-7.25S16.97 4 12 4z"
      />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.2 6.5A1.5 1.5 0 0 1 4.7 5h14.6a1.5 1.5 0 0 1 1.5 1.5v.3L12 12.6 3.2 6.800v-.3zm0 2.500V17.500A1.500 1.500 0 0 0 4.700 19h14.600a1.500 1.500 0 0 0 1.500-1.500V9l-8.250 5.450a1 1 0 0 1-1.100 0L3.200 9z" />
    </svg>
  ),
  weather: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.5 18.500a4.500 4.500 0 0 1-.6-8.960A5.500 5.500 0 0 1 17.600 10.600a4 4 0 0 1-.6 7.900H7.500z" />
    </svg>
  ),
  reminders: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="5.500" cy="6.500" r="2" fill="#0a84ff" />
      <circle cx="5.500" cy="12" r="2" fill="#ff453a" />
      <circle cx="5.500" cy="17.500" r="2" fill="#ff9f0a" />
      <path d="M10 6.500h10M10 12h10M10 17.500h10" stroke="#8a8a8e" strokeWidth="1.700" strokeLinecap="round" />
    </svg>
  ),
  back: (
    <svg viewBox="0 0 12 20" aria-hidden="true">
      <path d="M10 2L2 10l8 8" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  video: (
    <svg viewBox="0 0 26 16" aria-hidden="true">
      <rect x="1" y="1" width="15" height="14" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16.5 6.2l7-3.7v11l-7-3.700" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  ),
  plus: (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  ),
  up: (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 13V3.6M3.8 7.6L8 3.4l4.2 4.2" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  torch: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M8 2h8v3.2l-2 3V20a1.2 1.2 0 0 1-1.2 1.2h-1.6A1.2 1.2 0 0 1 10 20V8.200l-2-3V2zm4 8.200a1.200 1.200 0 1 0 0 2.400 1.200 1.200 0 0 0 0-2.400z"
      />
    </svg>
  ),
  cam: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M9 4.500L7.600 6.500H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-2.600L15 4.500H9zm3 4.700a3.800 3.800 0 1 1 0 7.600 3.800 3.800 0 0 1 0-7.600z"
      />
    </svg>
  ),
  mute: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 14.200a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5.200a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5.500a6.500 6.500 0 0 0 5.750 6.450V20h1.500v-2.350a6.500 6.500 0 0 0 5.750-6.450H17z"
      />
      <path d="M4.500 4l15 16" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" />
    </svg>
  ),
  keys: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <circle cx="6" cy="4.500" r="1.800" />
      <circle cx="12" cy="4.500" r="1.800" />
      <circle cx="18" cy="4.500" r="1.800" />
      <circle cx="6" cy="10" r="1.800" />
      <circle cx="12" cy="10" r="1.800" />
      <circle cx="18" cy="10" r="1.800" />
      <circle cx="6" cy="15.500" r="1.800" />
      <circle cx="12" cy="15.500" r="1.800" />
      <circle cx="18" cy="15.500" r="1.800" />
      <circle cx="12" cy="21" r="1.800" />
    </svg>
  ),
  speaker: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4z" />
      <path d="M16 8.500a5 5 0 0 1 0 7M18.600 6a8.600 8.600 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" />
    </svg>
  ),
  alarm: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="13" r="7.200" fill="none" stroke="currentColor" strokeWidth="1.700" />
      <path d="M12 9v4.200l2.600 1.600M5 4.500L2.800 6.700M19 4.500l2.200 2.200" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" />
    </svg>
  ),
  padlock: (
    <svg viewBox="0 0 10 13" aria-hidden="true">
      <path d="M2.200 5V3.600a2.800 2.800 0 0 1 5.600 0V5h.4A1.300 1.300 0 0 1 9.500 6.300v4.900a1.300 1.300 0 0 1-1.300 1.300H1.800A1.300 1.300 0 0 1 .5 11.200V6.300A1.300 1.300 0 0 1 1.800 5h.4zm1.300 0h3V3.600a1.500 1.500 0 0 0-3 0V5z" />
    </svg>
  ),
  menu: (
    <svg viewBox="0 0 20 14" aria-hidden="true">
      <path d="M1 1.500h18M1 7h18M1 12.500h18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  roof: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 10.800L12 3.200l9 7.600V21h-6.200v-6.200H9.200V21H3z" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.600l2.900 5.900 6.500.95-4.700 4.580 1.110 6.470L12 17.450 6.190 20.500l1.110-6.470L2.600 9.450l6.500-.95L12 2.600z" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.600l4.600 4.600L19 7.400" fill="none" stroke="currentColor" strokeWidth="2.800" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  cross: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.500 6.500l11 11M17.500 6.500l-11 11" fill="none" stroke="currentColor" strokeWidth="2.800" strokeLinecap="round" />
    </svg>
  ),
};

const APP_ICON: Record<AppKind, ReactNode> = {
  messages: I.bubble,
  phone: I.call,
  // The mark is decorative here, and tiny: a plain <img> on purpose.
  // eslint-disable-next-line @next/next/no-img-element
  rhq: <img src="/img/mark.png" alt="" />,
  mail: I.mail,
  weather: I.weather,
  reminders: I.reminders,
  social: I.bubble,
};

const AVATAR = ["#7b8794", "#b26a4b", "#4f7fb5", "#6c8f5e"];

export default function Phone({
  owner,
  script,
  state,
  buzz,
  filmKey,
}: {
  owner: Owner;
  script: PhoneScript;
  state: PhoneState;
  /** Goes up by one each time the phone should buzz. */
  buzz: number;
  /** Changes when a different film starts: the screen cuts, the handset stays. */
  filmKey: string;
}) {
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!buzz) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    body.current?.animate(BUZZ, { duration: 460, easing: "linear" });
  }, [buzz]);

  const notes = script.notes ?? [];
  const date = state.date ?? script.date ?? "";

  return (
    <div
      className="rd-phone"
      data-owner={owner}
      data-screen={state.screen}
      data-call={state.call?.mode}
      data-ringing={state.ringing ? "" : undefined}
      aria-hidden="true"
    >
      <div className="rd-pb" ref={body}>
        <div className="rd-ps">
         <div className="rd-view" key={filmKey}>
          <div className="rd-sb">
            <span>{state.time}</span>
            <span className="r">
              {I.signal}
              {I.wifi}
              {I.batt}
            </span>
          </div>
          <div className="rd-isl" />

          {/* CALL */}
          <div className="rd-scr rd-call">
            <div className="rd-cl-name">{state.call?.name}</div>
            <div className="rd-cl-sub">{state.call?.sub}</div>
            {script.lines && (
              <div className="rd-cl-lines">
                {script.lines.map((l, i) => (
                  <div key={i} className={clsx("rd-cl-line", l.them && "them", i === state.lines - 1 && "is-on")}>
                    <small>{l.who}</small>
                    <span>{l.text}</span>
                  </div>
                ))}
              </div>
            )}
            <div className="rd-cl-in">
              <div className="rd-cl-opts">
                <span>
                  {I.alarm}
                  Remind Me
                </span>
                <span>
                  {I.bubble}
                  Message
                </span>
              </div>
              <div className="rd-cl-row">
                <span className="rd-cl-btn dec">
                  <i>{I.end}</i>
                  Decline
                </span>
                <span className="rd-cl-btn acc">
                  <i>{I.call}</i>
                  Accept
                </span>
              </div>
            </div>
            <div className="rd-cl-on">
              <div className="rd-cl-grid">
                <span>
                  <i>{I.mute}</i>
                  mute
                </span>
                <span>
                  <i>{I.keys}</i>
                  keypad
                </span>
                <span>
                  <i>{I.speaker}</i>
                  speaker
                </span>
              </div>
              <div className="rd-cl-row">
                <span className="rd-cl-btn end">
                  <i>{I.end}</i>
                </span>
              </div>
            </div>
          </div>

          {/* LOCK SCREEN */}
          <div className="rd-scr rd-lock">
            <div className="rd-lk-date" key={`d-${date}`}>
              {date}
            </div>
            <div className="rd-lk-time" key={`t-${state.time}`}>
              {state.time}
            </div>
            <div className="rd-lk-notes">
              {/* newest on top, as a real lock screen stacks them */}
              {notes
                .map((n, i) => (
                  <div key={i} className={clsx("rd-note", i < state.notes && "is-on")}>
                    <span className={clsx("rd-ic", n.app)}>{APP_ICON[n.app]}</span>
                    <div>
                      <div className="rd-hd">
                        <b>{n.title}</b>
                        <time>{state.ago?.[i] ?? "now"}</time>
                      </div>
                      <p>{n.body}</p>
                    </div>
                  </div>
                ))
                .reverse()}
            </div>
            <div className="rd-lk-btns">
              <i>{I.torch}</i>
              <i>{I.cam}</i>
            </div>
          </div>

          {script.thread && <ThreadScreen thread={script.thread} shown={state.msgs} compose={state.compose} />}
          {script.web && <WebScreen web={script.web} stage={state.web} />}
          {script.calendar && <CalendarScreen cal={script.calendar} step={state.cal} />}

          {/* VOICE NOTE */}
          {script.voice && (
            <div className="rd-scr rd-voice">
              <div className="rd-vc-top">New voice note</div>
              <div className="rd-vc-title">{script.voice.title}</div>
              <div className="rd-vc-timer">{state.timer ?? "0:00"}</div>
              <div className="rd-vc-wave">
                {WAVE.map((h, i) => (
                  <i
                    key={i}
                    className={i < Math.round((WAVE.length * state.lines) / script.voice!.lines.length) ? "on" : undefined}
                    style={{ height: `calc(var(--u) * ${h})` }}
                  />
                ))}
              </div>
              <div className="rd-vc-lines">
                {script.voice.lines.map((l, i) => (
                  <div key={i} className={clsx("rd-vc-line", i < state.lines && "is-on")}>
                    {l}
                  </div>
                ))}
              </div>
              <div className="rd-vc-stop">
                <i />
              </div>
            </div>
          )}

          <div className="rd-hb" />
         </div>
        </div>
      </div>
    </div>
  );
}

/** The owner's day in the ReclaimedHQ app: what is booked, the gaps, and
 *  (at step 2) the booking the agent just made. 8 AM to 4 PM. */
const CAL_FROM = 8;
const CAL_HOURS = 8;
function hourLabel(h: number) {
  const n = h > 12 ? h - 12 : h;
  return `${n} ${h >= 12 ? "PM" : "AM"}`;
}
function CalendarScreen({ cal, step }: { cal: Calendar; step: number }) {
  return (
    <div className="rd-scr rd-cal" data-step={step}>
      <div className="rd-cal-head">
        <div className="rd-cal-app">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/mark.png" alt="" />
          Calendar
        </div>
        <div className="rd-cal-when">{cal.when}</div>
        <div className="rd-cal-day">{cal.day}</div>
      </div>
      <div className="rd-cal-grid">
        {Array.from({ length: CAL_HOURS + 1 }, (_, i) => (
          <div key={i} className="rd-cal-h" style={{ top: `calc(var(--hh) * ${i})` }}>
            {i < CAL_HOURS && <span>{hourLabel(CAL_FROM + i)}</span>}
          </div>
        ))}
        {cal.events.map((e, i) => (
          <div
            key={i}
            className={clsx("rd-ev", e.kind, e.kind === "new" && step >= 2 && "is-on")}
            style={{
              top: `calc(var(--hh) * ${e.from - CAL_FROM} + var(--u) * 1.5)`,
              height: `calc(var(--hh) * ${e.to - e.from} - var(--u) * 3)`,
            }}
          >
            <b>{e.title}</b>
            {e.sub && <span>{e.sub}</span>}
            {e.tag && <i>{e.tag}</i>}
          </div>
        ))}
      </div>
    </div>
  );
}

function ThreadScreen({ thread, shown, compose }: { thread: Thread; shown: number; compose: string }) {
  const dm = thread.kind === "dm";
  let firstStamp = true;
  return (
    <div className="rd-scr rd-thread" data-kind={dm ? "dm" : "sms"}>
      <div className="rd-th-nav">
        <span className="rd-th-back">{I.back}</span>
        <span className="rd-th-av">{thread.initials}</span>
        <div className="rd-th-name">
          {thread.name}
          {dm ? <small>{thread.handle}</small> : <span>›</span>}
        </div>
        <span className="rd-th-cam">{I.video}</span>
      </div>
      <div className="rd-th-body">
        {thread.items.map((it, i) => {
          const on = i < shown && "is-on";
          if ("stamp" in it) {
            const lead = firstStamp && !dm;
            firstStamp = false;
            return (
              <div key={i} className={clsx("rd-th-stamp", on)}>
                {lead && (
                  <>
                    <b>Text Message · SMS</b>
                    <br />
                  </>
                )}
                {it.stamp}
              </div>
            );
          }
          const dir = it.from === "me" ? "out" : "in";
          if ("photo" in it) {
            return (
              <div key={i} className={clsx("rd-msg photo", dir, on)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.photo} alt="" loading="lazy" />
              </div>
            );
          }
          return (
            <div key={i} className={clsx("rd-msg", dir, on)}>
              {it.text}
            </div>
          );
        })}
      </div>
      {/* A drawn composer. A <div>, on purpose: see the A2P note above. */}
      <div className="rd-th-comp">
        <span className="rd-th-plus">{I.plus}</span>
        <div className={clsx("rd-th-field", compose && "on")}>
          <span className="txt" data-ph={dm ? "Message…" : "Text Message · SMS"}>
            {compose}
          </span>
          <span className="rd-th-send">{I.up}</span>
        </div>
      </div>
    </div>
  );
}

function WebScreen({ web, stage }: { web: Web; stage: number }) {
  return (
    <div className="rd-scr rd-web" data-stage={stage}>
      <div className="rd-wb-page">
        {web.kind !== "reviews" && !(web.kind === "form" && web.plain) && (
          <div className="rd-site-head">
            <span className="rd-site-brand">
              <i>{I.roof}</i>
              Apex Roofing
            </span>
            <span className="rd-site-menu">{I.menu}</span>
          </div>
        )}

        {web.kind === "form" && (
          <div className="rd-form">
            <div className="rd-form-in">
              <div className="rd-form-t">{web.title}</div>
              {web.sub && <div className="rd-form-s">{web.sub}</div>}
              {web.stars && (
                <div className="rd-form-stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span key={i} style={{ transitionDelay: `${i * 90}ms` }}>
                      {I.star}
                    </span>
                  ))}
                </div>
              )}
              {web.fields.map((f, i) => (
                // A drawn field. A <div>, on purpose.
                <div className="rd-fld" key={f.label}>
                  <div className="rd-fl">{f.label}</div>
                  <div className="rd-fv">
                    <span style={{ transitionDelay: `${(web.stars ? 500 : 0) + i * 220}ms` }}>{f.value}</span>
                  </div>
                </div>
              ))}
              <div className={clsx("rd-fbtn", web.quiet && "quiet")}>{web.action}</div>
            </div>
            <div className={clsx("rd-form-done", web.quiet && "quiet")}>
              <i>{web.quiet ? I.cross : I.check}</i>
              <b>{web.done}</b>
              {web.doneSub && <span>{web.doneSub}</span>}
            </div>
          </div>
        )}

        {web.kind === "site" && (
          <>
            <div className="rd-site-hero">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/demo-site.jpg" alt="" loading="lazy" />
              <b>{web.headline}</b>
            </div>
            <div className="rd-site-info">
              {web.blurb}
              <br />
              <span className="rd-site-hours">{web.hours}</span>
              {!web.chat && <div className="rd-site-call">{web.call}</div>}
            </div>
            {web.chat && (
              <div className="rd-chat">
                <div className="rd-chat-head">
                  <i />
                  Chat with Apex Roofing
                </div>
                <div className="rd-chat-body">
                  {web.chat.map((c, i) => (
                    <div key={i} className={clsx("rd-cb", c.from, i < stage && "is-on")}>
                      {c.text}
                    </div>
                  ))}
                </div>
                <div className="rd-chat-comp">Type a message…</div>
              </div>
            )}
          </>
        )}

        {web.kind === "reviews" && (
          <div className="rd-rev">
            <div className="rd-rev-name">{web.name}</div>
            <div className="rd-rev-kind">{web.line}</div>
            <div className="rd-rev-tabs">
              <span>Overview</span>
              <span className="on">Reviews</span>
              <span>Photos</span>
            </div>
            {web.reviews.map((r, i) => (
              <div className="rd-rv" key={r.name}>
                <div className="rd-rv-top">
                  <i style={{ background: AVATAR[i % AVATAR.length] }}>{r.name.charAt(0)}</i>
                  <div>
                    <b>{r.name}</b>
                    <span>{r.when}</span>
                  </div>
                </div>
                <div className="rd-rv-stars">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <span key={s} className={s < r.stars ? "on" : undefined}>
                      {I.star}
                    </span>
                  ))}
                </div>
                <div className="rd-rv-text">{r.text}</div>
                {r.reply && (
                  <div className={clsx("rd-rv-reply", stage >= 1 && "is-on")}>
                    <b>Response from the owner</b>
                    <span>{r.reply}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="rd-wb-bar">
        <div className="rd-wb-url">
          {I.padlock}
          <span>{web.url}</span>
        </div>
      </div>
    </div>
  );
}
