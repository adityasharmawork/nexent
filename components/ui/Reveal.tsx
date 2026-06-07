"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";
import { useInView } from "@/lib/useInView";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  /** Element to render (so the revealing node IS the layout element — no extra nesting). */
  as?: ElementType;
  /** Stagger delay bucket (1–5), mapped to a transition-delay in CSS. */
  delay?: number;
  className?: string;
  id?: string;
  style?: CSSProperties;
};

/**
 * Thin client wrapper for reveal-on-scroll. The children are server-rendered
 * and passed in, so only this wrapper ships JS. CSS handles the actual
 * transition (and neutralizes it under prefers-reduced-motion).
 */
export function Reveal({ children, as, delay, className, id, style }: Props) {
  const { ref, inView } = useInView<HTMLElement>();
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag
      ref={ref}
      id={id}
      style={style}
      data-d={delay ? String(delay) : undefined}
      className={cn("reveal", inView && "in", className)}
    >
      {children}
    </Tag>
  );
}
