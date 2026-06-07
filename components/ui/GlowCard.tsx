"use client";

import { useCallback, useRef, type CSSProperties, type ReactNode } from "react";
import { useInView } from "@/lib/useInView";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
};

/**
 * A `.bigcard` that reveals on scroll and renders a soft accent glow that
 * follows the cursor. The glow position is a CSS variable updated inside rAF,
 * so pointer movement never triggers a React render.
 */
export function GlowCard({ children, delay, className, style }: Props) {
  const { ref, inView } = useInView<HTMLElement>();
  const raf = useRef<number | null>(null);

  const onMove = useCallback((e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    });
  }, []);

  return (
    <article
      ref={ref}
      onPointerMove={onMove}
      style={style}
      data-d={delay ? String(delay) : undefined}
      className={cn("bigcard reveal", inView && "in", className)}
    >
      {children}
    </article>
  );
}
