import type { Metadata, Viewport } from "next";
import {
  Schibsted_Grotesk,
  Hanken_Grotesk,
  JetBrains_Mono,
  Newsreader,
  Space_Grotesk,
  Inter_Tight,
  Space_Mono,
} from "next/font/google";
import "./globals.css";
import { themeInitScript } from "@/lib/theme";
import { siteConfig } from "@/lib/config";

/* Default "Grotesk" pairing — preloaded (above the fold). Variable fonts ⇒ no weight. */
const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

/* Playground alternates — bundled but not preloaded (only used when switched). */
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-newsreader", display: "swap", preload: false });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap", preload: false });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap", preload: false });
const spaceMono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-space-mono", display: "swap", preload: false });

const fontVars = [
  schibsted,
  hanken,
  jetbrains,
  newsreader,
  spaceGrotesk,
  interTight,
  spaceMono,
]
  .map((f) => f.variable)
  .join(" ");

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Nexent Labs — Idea to live product, done for you",
    template: "%s · Nexent Labs",
  },
  description:
    "A premium product studio. We design, build, deploy, and run your product end to end — so you never write code, manage developers, or learn a tool.",
  applicationName: siteConfig.name,
  keywords: [
    "product studio",
    "MVP development",
    "SaaS development",
    "end-to-end product",
    "premium agency",
    "done-for-you software",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Nexent Labs — Idea to live product, done for you",
    description:
      "A premium product studio. We design, build, deploy, and run your product end to end — so you never touch code.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexent Labs — Idea to live product, done for you",
    description:
      "A premium product studio. We design, build, deploy, and run your product end to end — so you never touch code.",
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0f15" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fontVars} antialiased`} suppressHydrationWarning>
      <head>
        {/* Pre-paint: applies theme / type / accent / hero layout with zero FOUC. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* Fallback: if JS never runs, make motion/scroll-revealed content visible. */}
        <noscript>
          <style>{`.hl-word>span{transform:none!important}.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
