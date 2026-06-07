"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Options = {
  /** Dwell time per stage before auto-advancing (ms). */
  dwell?: number;
  /** Auto-advance only while the stepper is on screen. */
  playing?: boolean;
  /** Disable auto-advance entirely (reduced motion ⇒ click-only). */
  reduced?: boolean;
};

/**
 * State machine for the proof stepper: auto-advances through `count` stages,
 * pauses when offscreen, and lets the user jump to any stage (which also
 * restarts the clock). A single timer is kept in a ref and cleared on every
 * change + unmount, so there's never a runaway interval.
 */
export function useProofStepper(count: number, options: Options = {}) {
  const { dwell = 4200, playing = true, reduced = false } = options;
  const [active, setActive] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    if (!playing || reduced) return;
    timer.current = setTimeout(() => {
      setActive((a) => (a + 1) % count);
    }, dwell);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
    // `active` is a dep so each advance reschedules the next; a manual select
    // changes `active` too, which resets the clock for free.
  }, [active, playing, reduced, dwell, count]);

  const select = useCallback((index: number) => setActive(index), []);

  return { active, select } as const;
}
