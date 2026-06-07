"use client";

import { useEffect, useRef, useState } from "react";

type Options = {
  /** Stop observing after the first intersection. Default: true. */
  once?: boolean;
  rootMargin?: string;
  threshold?: number | number[];
};

/**
 * Lightweight IntersectionObserver hook. Returns a ref to attach and an
 * `inView` flag. Used for reveal-on-scroll, lazy-mounting, and pausing the
 * proof stepper when offscreen — far cheaper than driving everything through
 * a motion library. Falls back to visible when IO is unavailable (SSR/old).
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(
  options: Options = {},
) {
  const { once = true, rootMargin = "0px 0px -8% 0px", threshold = 0 } = options;
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      // Safety fallback for environments without IO — reveal immediately.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin, threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [once, rootMargin, threshold]);

  return { ref, inView } as const;
}
