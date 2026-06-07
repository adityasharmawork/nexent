"use client";

import { Fragment } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { HeadlineWord } from "@/content";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Word-by-word hero headline reveal. Each word's inner span rises from below
 * its clipping mask with a staggered delay. Under reduced motion it renders
 * statically. This is the one place motion earns its bundle cost.
 */
export function HeroReveal({ words }: { words: HeadlineWord[] }) {
  const reduced = useReducedMotion();

  return (
    <h1 className="balance">
      {words.map((w, i) => (
        <Fragment key={i}>
          {w.br && <br />}
          <span className={cn("hl-word", w.accent && "accent")}>
            {reduced ? (
              <span>{w.text}</span>
            ) : (
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.1 + i * 0.065, ease: EASE }}
              >
                {w.text}
              </motion.span>
            )}
          </span>{" "}
        </Fragment>
      ))}
    </h1>
  );
}
