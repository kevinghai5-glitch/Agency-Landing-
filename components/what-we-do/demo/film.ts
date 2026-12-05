"use client";

import { useCallback, useEffect, useState } from "react";
import type { PhonePatch, PhoneState, Scenario, Side, Step, ThreadItem } from "@/config/demos";

/**
 * THE FILM — plays one version of a demo (config/demos.ts).
 *
 * A scenario is a list of timed steps; a step only names what changes. The
 * picture at any moment is every step so far folded over a blank phone, so
 * the end can always be reached without playing (reduced motion gets the
 * last frame, never the animation).
 *
 * Every timer is set up front from one clock rather than chained, so a
 * throttled background tab drifts by a tick instead of stalling.
 */

export interface View {
  a: PhoneState;
  b: PhoneState;
  focus: Side;
  /** Each goes up by one when that phone should buzz. */
  buzzA: number;
  buzzB: number;
}

const BLANK: PhoneState = { screen: "lock", time: "", notes: 0, msgs: 0, compose: "", lines: 0, web: 0, cal: 0 };

function patch(p: PhoneState, d?: PhonePatch): PhoneState {
  if (!d) return p;
  const { call, ...rest } = d;
  const next: PhoneState = { ...p, ...rest };
  if (call) next.call = { mode: "outgoing", name: "", sub: "", ...p.call, ...call };
  return next;
}

/** A `type` step sends the next message in the thread; a time stamp just before it comes along. */
function typedIndex(items: ThreadItem[], from: number) {
  let i = from;
  while (i < items.length && "stamp" in items[i]) i++;
  return i;
}

function apply(v: View, step: Step, scenario: Scenario, live: boolean): View {
  const next: View = { ...v, a: patch(v.a, step.a), b: patch(v.b, step.b), focus: step.focus ?? v.focus };
  if (live) {
    // Played: the buzz happens, and the typing is run by its own timers.
    if (step.buzz === "a") next.buzzA += 1;
    if (step.buzz === "b") next.buzzB += 1;
  } else if (step.type) {
    // Folded: the message is simply there.
    const items = scenario[step.type].thread?.items ?? [];
    const sent = Math.min(items.length, typedIndex(items, next[step.type].msgs) + 1);
    next[step.type] = { ...next[step.type], msgs: sent, compose: "" };
  }
  return next;
}

function fold(scenario: Scenario, upTo: number): View {
  let v: View = { a: BLANK, b: BLANK, focus: "a", buzzA: 0, buzzB: 0 };
  for (let i = 0; i <= upTo && i < scenario.steps.length; i++) v = apply(v, scenario.steps[i], scenario, false);
  return v;
}

export function useFilm(
  scenario: Scenario,
  /** Changes whenever the film should start again (the version, a replay). */
  filmKey: string,
  opts: {
    /** Show the last frame and play nothing. */
    still: boolean;
    /** Wait this long before the first thing happens. */
    delay: number;
  },
) {
  const first = () => fold(scenario, opts.still ? scenario.steps.length - 1 : 0);
  const [st, setSt] = useState(() => ({ key: filmKey, view: first() }));

  // A new film: start from its first frame in this same render, so a phone
  // never shows one version's content with the other version's progress.
  let view = st.view;
  if (st.key !== filmKey) {
    const fresh = { key: filmKey, view: first() };
    setSt(fresh);
    view = fresh.view;
  }

  const { still, delay } = opts;
  useEffect(() => {
    if (still) return;
    const timers: number[] = [];
    // A timer only ever touches the film it was set for.
    const change = (ms: number, fn: (v: View) => View) =>
      timers.push(window.setTimeout(() => setSt((s) => (s.key === filmKey ? { key: s.key, view: fn(s.view) } : s)), ms));
    const on = (side: Side, d: Partial<PhoneState>) => (v: View) => ({ ...v, [side]: { ...v[side], ...d } });

    let t = delay;
    let sim = fold(scenario, 0);
    scenario.steps.slice(1).forEach((step) => {
      t += step.wait;
      change(t, (v) => apply(v, step, scenario, true));
      if (step.type) {
        const side = step.type;
        const items = scenario[side].thread?.items ?? [];
        const idx = typedIndex(items, patch(sim[side], step[side]).msgs);
        const item = items[idx];
        const text = item && "text" in item ? item.text : "";
        const dur = Math.max(600, Math.min(1500, text.length * 40));
        change(t, on(side, { msgs: idx }));
        for (let k = 1; k <= text.length; k++) {
          change(t + (k * dur) / text.length, on(side, { compose: text.slice(0, k) }));
        }
        change(t + dur + 300, on(side, { compose: "", msgs: idx + 1 }));
        t += dur + 300;
      }
      sim = apply(sim, step, scenario, false);
    });
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [scenario, filmKey, still, delay]);

  const setFocus = useCallback(
    (focus: Side) => setSt((s) => (s.key === filmKey ? { key: s.key, view: { ...s.view, focus } } : s)),
    [filmKey],
  );

  return { view, setFocus };
}
