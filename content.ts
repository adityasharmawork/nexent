/**
 * All site copy, typed and in one place.
 * Sections import from here (server-side) and pass only what they need into
 * client islands. Editing copy never means touching component code.
 */

export type HeadlineWord = { text: string; accent?: boolean; br?: boolean };

export const nav = {
  links: [
    { label: "Work", href: "#proof" },
    { label: "Process", href: "#process" },
    { label: "Approach", href: "#approach" },
    { label: "Contact", href: "#contact" },
  ],
  cta: "Book a discovery call",
} as const;

export const hero = {
  eyebrow: "Premium product studio",
  headline: [
    { text: "From" },
    { text: "idea" },
    { text: "to" },
    { text: "a" },
    { text: "live, polished", accent: true, br: true },
    { text: "product.", accent: true },
  ] as HeadlineWord[],
  lede:
    "Nexent Labs designs, builds, deploys, and runs your product end to end. You bring the vision and the market — we own everything technical, so you never write code, manage developers, or learn a tool.",
  primary: "Book a discovery call",
  secondary: "See it built, live",
  windowUrl: "app.yourproduct.com",
  windowChip: "Deployed · live in production",
} as const;

export const honestStrip = {
  label: "The kind of teams we build for",
  items: [
    "Seed-stage founders",
    "SaaS startups",
    "Marketplaces",
    "Local businesses",
    "E-commerce brands",
    "Bookings & services",
    "Creators & studios",
    "Schools & clinics",
  ],
} as const;

export type Stage = {
  id: string;
  title: string;
  desc: string;
};

export const proof = {
  eyebrow: "The proof",
  heading: "Watch an idea become a product you can ship.",
  sub: "Every project moves through the same five stages — and we own all of them. Click a stage, or let it play.",
  stages: [
    { id: "idea", title: "Idea", desc: "A vision and a market. We pressure-test scope." },
    { id: "design", title: "Design", desc: "Branding, flows, and a high-fidelity interface." },
    { id: "build", title: "Build", desc: "Production architecture and clean engineering." },
    { id: "launch", title: "Launch", desc: "Deployed, monitored, and live for real users." },
    { id: "grow", title: "Grow", desc: "We scale and maintain it as you grow." },
  ] as Stage[],
} as const;

export type Concept = {
  tag: string;
  audience: string;
  url: string;
  title: string;
  desc: string;
  chips: string[];
  mock: "store" | "dash";
};

export const conceptWork = {
  eyebrow: "Selected work",
  heading: "Two concept builds, held to production standard.",
  sub: "We're selective and our client work is still under wraps — so here are two concepts, clearly marked as concept, designed and specced to the exact bar we hold for the real thing.",
  items: [
    {
      tag: "Concept",
      audience: "Business going online",
      url: "bakehouse.app",
      title: "Bakehouse",
      desc: "An order-ahead storefront for a local bakery — pickup slots, payments, and a brand that feels premium.",
      chips: ["Online ordering", "Pickup scheduling", "Payments", "Brand identity"],
      mock: "store",
    },
    {
      tag: "Concept",
      audience: "Founder MVP · SaaS",
      url: "beacon.io",
      title: "Beacon",
      desc: "A product-analytics dashboard for SaaS founders — auth, billing, and live metrics, deployed from day one.",
      chips: ["Auth & billing", "Live dashboards", "Integrations", "Production-ready"],
      mock: "dash",
    },
  ] as Concept[],
} as const;

export type ListCard = {
  tag: string;
  title: string;
  desc?: string;
  items: string[];
  muted?: boolean;
};

export const whatWeBuild = {
  eyebrow: "What we build · who we build for",
  heading: "Two ways an idea becomes real.",
  sub: "If you have an idea or a business, we handle the entire technical side to bring it to life — designed, built, deployed, and running.",
  cards: [
    {
      tag: "For founders",
      title: "End-to-end MVPs & SaaS",
      desc: "From first design to a deployed, working product ready for real users. You own the vision and the market; we own the build.",
      items: [
        "Product design & branding",
        "Architecture & engineering",
        "Deployment, scaling & upkeep",
      ],
    },
    {
      tag: "For businesses",
      title: "Complete online platforms",
      desc: "A genuine online presence for offline businesses — bakeries, schools, shops — that want to digitize what they do, done properly.",
      items: [
        "Brand, storefront & content",
        "Bookings, payments & accounts",
        "Hosting, security & maintenance",
      ],
    },
  ] as ListCard[],
} as const;

export const ownership = {
  eyebrow: "Done for you, end to end",
  heading: "You stay in your zone. We own the rest.",
  sub: "The clearest division of labor in the business: you bring what only you can, and never touch the technical side again.",
  cards: [
    {
      tag: "You bring",
      title: "Vision & market",
      muted: true,
      items: [
        "The idea and where it wins",
        "Deep customer understanding",
        "Marketing & go-to-market",
      ],
    },
    {
      tag: "We own",
      title: "Everything technical",
      items: [
        "Design, branding & UX",
        "Product architecture & build",
        "Deployment, scaling & maintenance",
      ],
    },
  ] as ListCard[],
} as const;

export const aiEra = {
  eyebrow: "Why us, in the AI era",
  // `em` marks the italic/accent word inside the heading.
  heading: { pre: "Generating code got easy. Shipping a product people trust did ", em: "not", post: "." },
  cols: [
    {
      n: "/ 01",
      title: "Taste",
      desc: "The thousand small decisions that make a product feel considered — and impossible to fake.",
    },
    {
      n: "/ 02",
      title: "Reliability",
      desc: "Tested, monitored, and built to hold up in production — not just a convincing demo.",
    },
    {
      n: "/ 03",
      title: "Production-readiness",
      desc: "Deployed, secured, and ready for real users from day one. AI accelerates us; judgment is the edge.",
    },
  ],
} as const;

export const principles = {
  eyebrow: "How we work",
  heading: "What working with us is like.",
  sub: "No portfolio of logos yet — so here's the standard every build is held to, and the way we protect it.",
  items: [
    {
      n: "/ 01",
      title: "One team, end to end",
      desc: "Design, engineering, and deployment under one roof. No handoffs, no finger-pointing, no managing freelancers.",
    },
    {
      n: "/ 02",
      title: "Production-grade by default",
      desc: "Typed, tested, monitored, and secure. We ship products built to run — not demos built to impress.",
    },
    {
      n: "/ 03",
      title: "Taste in the details",
      desc: "Spacing, motion, copy, edge cases — the small decisions that separate a real product from a template.",
    },
    {
      n: "/ 04",
      title: "Informed, never burdened",
      desc: "Clear updates and a product you can watch take shape. You stay close to the vision, far from the code.",
    },
  ],
  selectivity: {
    num: "3",
    title: "partners per quarter",
    desc: "We take on a small number of builds at a time so each gets a founding team's full attention.",
    note: "Selectivity is how we protect the quality. If we take your project, it gets our complete focus.",
  },
} as const;

export const contact = {
  eyebrow: "Let's build",
  heading: "Have an idea worth building right?",
  sub: "Tell us the vision. We'll come back with exactly how we'd design, build, and launch it — then own every bit of the technical work.",
  callPrompt: "Prefer to talk it through?",
  callCta: "Book a discovery call",
  or: "or send the details",
  form: {
    nameLabel: "Your name",
    namePlaceholder: "Jordan Rivera",
    emailLabel: "Email",
    emailPlaceholder: "you@company.com",
    companyLabel: "Company / project",
    companyPlaceholder: "Optional",
    typeLabel: "What is it?",
    typeOptions: [
      "An MVP / new product",
      "A SaaS product",
      "Taking a business online",
      "Not sure yet",
    ],
    messageLabel: "Tell us about it",
    messagePlaceholder: "What are you building, who's it for, and where do you want to be in six months?",
    submit: "Send project details",
    sending: "Sending…",
    note: "No obligation · We reply within 2 business days",
    successTitle: "Thanks — it's with us.",
    successBody: "We'll read every word and come back within 2 business days.",
    errorMsg: "Something went wrong sending that. Email us directly and we'll pick it up.",
  },
} as const;

export const footer = {
  tagline:
    "A premium product studio. Idea to live, polished product — done for you, end to end.",
  columns: [
    {
      title: "Studio",
      links: [
        { label: "Work", href: "#proof" },
        { label: "Process", href: "#process" },
        { label: "Approach", href: "#approach" },
        { label: "How we work", href: "#voices" },
      ],
    },
    {
      title: "Build with us",
      links: [
        { label: "Book a discovery call", href: "#contact" },
        { label: "For founders", href: "#what" },
        { label: "For businesses", href: "#what" },
      ],
    },
  ],
  signoff: "Built, not templated.",
} as const;

export const tweaks = {
  type: [
    { val: "grotesk", label: "Grotesk" },
    { val: "editorial", label: "Editorial" },
    { val: "technical", label: "Technical" },
  ],
  accent: [
    { val: "indigo", label: "Indigo", swatch: "oklch(0.55 0.18 264)" },
    { val: "amber", label: "Amber", swatch: "oklch(0.66 0.15 62)" },
    { val: "emerald", label: "Emerald", swatch: "oklch(0.58 0.13 162)" },
    { val: "mono", label: "Mono", swatch: "var(--ink)" },
  ],
  hero: [
    { val: "split", label: "Split" },
    { val: "centered", label: "Centered" },
    { val: "editorial", label: "Editorial" },
    { val: "minimal", label: "Minimal" },
  ],
} as const;
