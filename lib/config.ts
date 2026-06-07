/**
 * Single source of truth for the swappable contact endpoints.
 *
 * - `calUrl`     — the "Book a discovery call" scheduling link (Cal.com).
 * - `formEndpoint` — where the project-inquiry form POSTs (Formspree / Web3Forms
 *                  / your own route). Leave empty to fall back to a mailto: draft.
 * - `email`      — the studio contact address (also the mailto fallback target).
 *
 * TODO(owner): replace the placeholders below with the real URLs.
 */
export const siteConfig = {
  name: "Nexent Labs",
  domain: "nexentlabs.com",
  url: "https://nexentlabs.com",
  email: "hello@nexentlabs.com",
  tagline:
    "A premium product studio. Idea to live, polished product — done for you, end to end.",

  // ── swap these ───────────────────────────────────────────────
  calUrl: "https://cal.com/nexentlabs/discovery",
  formEndpoint: "", // e.g. "https://formspree.io/f/xxxxxxxx" — empty ⇒ mailto fallback
} as const;

/** Whether the inquiry form should POST to a real endpoint vs. open a mailto draft. */
export const hasFormEndpoint = siteConfig.formEndpoint.trim().length > 0;
