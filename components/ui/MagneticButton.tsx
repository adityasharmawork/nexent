"use client";

import { useCallback, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { ArrowUpRight } from "./icons";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  size?: "md" | "lg";
  /** Diagonal arrow that nudges on hover. */
  arrow?: boolean;
  /** Cursor-tracking magnetic pull (mouse only). */
  magnetic?: boolean;
  external?: boolean;
  className?: string;
  onClick?: () => void;
  "aria-label"?: string;
};

/**
 * The primary CTA element. Always renders an anchor (every CTA is a link:
 * a Cal.com booking, an in-page anchor, or a mailto). The magnetic pull is a
 * compositor-only transform written inside rAF — no React re-render per move.
 */
export function MagneticButton({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  magnetic = false,
  external = false,
  className,
  onClick,
  ...rest
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const rect = useRef<DOMRect | null>(null);
  const raf = useRef<number | null>(null);
  const reduced = useReducedMotion();

  const onEnter = useCallback(() => {
    rect.current = ref.current?.getBoundingClientRect() ?? null;
  }, []);

  const onMove = useCallback(
    (e: React.PointerEvent<HTMLAnchorElement>) => {
      if (reduced || e.pointerType !== "mouse") return;
      const r = rect.current ?? ref.current?.getBoundingClientRect();
      if (!r) return;
      rect.current = r;
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        if (ref.current) {
          ref.current.style.transform = `translate(${x * 0.22}px, ${y * 0.22 - 2}px)`;
        }
      });
    },
    [reduced],
  );

  const onLeave = useCallback(() => {
    if (raf.current) cancelAnimationFrame(raf.current);
    if (ref.current) ref.current.style.transform = "";
  }, []);

  const handlers = magnetic
    ? { onPointerEnter: onEnter, onPointerMove: onMove, onPointerLeave: onLeave }
    : {};

  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn(
        "btn",
        variant === "primary" ? "btn-primary" : "btn-ghost",
        size === "lg" && "btn-lg",
        className,
      )}
      {...handlers}
      {...rest}
    >
      {children}
      {arrow && <ArrowUpRight className="arrow" aria-hidden="true" />}
    </a>
  );
}
