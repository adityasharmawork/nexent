/**
 * Theme + design-playground persistence.
 *
 * `themeInitScript` runs synchronously in <head> before first paint so the
 * correct theme / type / accent / hero-layout are applied with zero FOUC.
 * It reads localStorage (theme falls back to the OS preference) and sets the
 * matching data-attributes on <html>. The TweaksPanel and ThemeToggle write
 * the same keys + attributes, so everything stays in sync.
 */

export const STORAGE_KEYS = {
  theme: "nexent.theme",
  type: "nexent.type",
  accent: "nexent.accent",
  hero: "nexent.hero",
} as const;

export const DEFAULTS = {
  theme: "light",
  type: "grotesk",
  accent: "indigo",
  hero: "split",
} as const;

export type ThemeKey = keyof typeof STORAGE_KEYS;

/** Read a persisted preference (client-only). */
export function getPref(key: ThemeKey): string {
  if (typeof document === "undefined") return DEFAULTS[key];
  return (
    document.documentElement.getAttribute(`data-${key}`) ?? DEFAULTS[key]
  );
}

/** Set a preference: update the DOM attribute + persist it. */
export function setPref(key: ThemeKey, value: string): void {
  document.documentElement.setAttribute(`data-${key}`, value);
  try {
    localStorage.setItem(STORAGE_KEYS[key], value);
  } catch {
    /* storage may be unavailable (private mode) — non-fatal */
  }
}

export const themeInitScript = `(function(){try{var d=document.documentElement,l=localStorage;d.classList.add('js');var t=l.getItem('nexent.theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}d.setAttribute('data-theme',t);d.setAttribute('data-type',l.getItem('nexent.type')||'grotesk');d.setAttribute('data-accent',l.getItem('nexent.accent')||'indigo');d.setAttribute('data-hero',l.getItem('nexent.hero')||'split');}catch(e){}})();`;
