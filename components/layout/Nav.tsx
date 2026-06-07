"use client";

import { useEffect, useState } from "react";
import { nav } from "@/content";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/cn";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ThemeToggle } from "./ThemeToggle";
import { Menu, Close } from "@/components/ui/icons";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav className={cn("nav", scrolled && "scrolled")}>
        <a className="brand" href="#top" aria-label="Nexent Labs home">
          <span className="mark" aria-hidden="true" />
          {siteConfig.name}
        </a>

        <div className="nav-links">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </div>

        <div className="nav-right">
          <ThemeToggle />
          <span className="nav-cta">
            <MagneticButton href={siteConfig.calUrl} external magnetic>
              {nav.cta}
            </MagneticButton>
          </span>
          <button
            className="menu-btn"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <Menu aria-hidden="true" />
          </button>
        </div>
      </nav>

      <div className={cn("mobile-menu", open && "open")} aria-hidden={!open} inert={!open}>
        <button className="mm-close" aria-label="Close menu" onClick={() => setOpen(false)}>
          <Close aria-hidden="true" />
        </button>
        {nav.links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <MagneticButton
          href={siteConfig.calUrl}
          external
          size="lg"
          arrow
          onClick={() => setOpen(false)}
        >
          {nav.cta}
        </MagneticButton>
      </div>
    </>
  );
}
