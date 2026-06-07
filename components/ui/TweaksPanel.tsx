"use client";

import { useEffect, useState } from "react";
import { tweaks } from "@/content";
import { getPref, setPref } from "@/lib/theme";
import { cn } from "@/lib/cn";
import { Sliders } from "./icons";

type Dim = "type" | "accent" | "hero";

/**
 * The signature "design tweaks" playground. Swaps typography / accent / hero
 * layout live by flipping the same data-attributes the init script seeds, and
 * persists each choice. A small flex that doubles as proof we sweat the details.
 */
export function TweaksPanel() {
  const [open, setOpen] = useState(false);
  const [vals, setVals] = useState<Record<Dim, string>>({
    type: "grotesk",
    accent: "indigo",
    hero: "split",
  });

  // Sync the displayed selection with what the init script applied pre-paint.
  // (Render defaults first to keep hydration stable, then correct on mount.)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVals({ type: getPref("type"), accent: getPref("accent"), hero: getPref("hero") });
  }, []);

  const update = (dim: Dim, val: string) => {
    setPref(dim, val);
    setVals((v) => ({ ...v, [dim]: val }));
  };

  return (
    <>
      <button
        className={cn("tweak-toggle", open && "hide")}
        aria-label="Open design tweaks"
        onClick={() => setOpen(true)}
      >
        <Sliders aria-hidden="true" />
      </button>

      <aside className={cn("tweaks", open && "open")} aria-label="Design tweaks" aria-hidden={!open}>
        <h6>
          Tweaks
          <button onClick={() => setOpen(false)} aria-label="Close design tweaks">
            ✕
          </button>
        </h6>

        <div className="tweak-row">
          <span className="lab">Typography</span>
          <div className="seg">
            {tweaks.type.map((o) => (
              <button
                key={o.val}
                className={cn(vals.type === o.val && "on")}
                onClick={() => update("type", o.val)}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <div className="tweak-row">
          <span className="lab">Accent</span>
          <div className="swatches">
            {tweaks.accent.map((o) => (
              <button
                key={o.val}
                className={cn("swatch", vals.accent === o.val && "on")}
                style={{ background: o.swatch }}
                aria-label={o.label}
                onClick={() => update("accent", o.val)}
              />
            ))}
          </div>
        </div>

        <div className="tweak-row">
          <span className="lab">Hero layout</span>
          <div className="seg">
            {tweaks.hero.map((o) => (
              <button
                key={o.val}
                className={cn(vals.hero === o.val && "on")}
                onClick={() => update("hero", o.val)}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
