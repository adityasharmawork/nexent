"use client";

import type { ReactNode } from "react";
import { proof } from "@/content";
import { cn } from "@/lib/cn";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useProofStepper } from "@/lib/useProofStepper";

/** Matches the CSS `var(--dwell, 4200ms)` default so the JS clock and the
    progress-bar fill animation stay in lockstep. */
const DWELL = 4200;

export function ProofStepper({ scenes }: { scenes: ReactNode[] }) {
  const reduced = useReducedMotion();
  // once:false → the stepper auto-plays only while it's actually on screen.
  const { ref, inView } = useInView<HTMLDivElement>({
    once: false,
    rootMargin: "-15% 0px -15% 0px",
  });
  const { active, select } = useProofStepper(proof.stages.length, {
    dwell: DWELL,
    playing: inView,
    reduced,
  });

  return (
    <div className="stage" ref={ref}>
      <div className="stepper" aria-label="Build stages">
        {proof.stages.map((s, i) => {
          const isActive = active === i;
          return (
            <button
              key={s.id}
              type="button"
              aria-pressed={isActive}
              className={cn("step", isActive && "active", isActive && !reduced && "run")}
              onClick={() => select(i)}
            >
              <span className="idx">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="st-t">{s.title}</span>
                <span className="st-d">{s.desc}</span>
              </span>
              <span className="prog">
                {/* pause the fill while scrolled away so it never gets ahead of the clock */}
                <i style={{ animationPlayState: inView ? undefined : "paused" }} />
              </span>
            </button>
          );
        })}
      </div>

      <div className="screen">
        {proof.stages.map((s, i) => (
          <div
            key={s.id}
            className={cn("scene", active === i && "show")}
            aria-hidden={active !== i}
          >
            <span className="scene-label">
              {String(i + 1).padStart(2, "0")} · {s.title}
            </span>
            {scenes[i]}
          </div>
        ))}
      </div>
    </div>
  );
}
