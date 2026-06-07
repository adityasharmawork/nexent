"use client";

import { getPref, setPref } from "@/lib/theme";
import { Moon, Sun } from "@/components/ui/icons";

/**
 * Light/dark toggle. The current theme already lives on <html data-theme>
 * (set pre-paint by the init script), so we read/flip the attribute directly —
 * no React state, and CSS swaps the moon/sun icon. Zero hydration surface.
 */
export function ThemeToggle() {
  const toggle = () => {
    setPref("theme", getPref("theme") === "dark" ? "light" : "dark");
  };
  return (
    <button className="theme-toggle" onClick={toggle} aria-label="Toggle light or dark theme">
      <Moon className="moon" aria-hidden="true" />
      <Sun className="sun" aria-hidden="true" />
    </button>
  );
}
