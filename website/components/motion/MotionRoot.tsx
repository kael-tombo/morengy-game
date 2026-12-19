"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { prefersReducedMotion } from "./useMotion";

/**
 * Section headings and [data-reveal] blocks settle into place the first time
 * they are scrolled to. Only elements below the first screen are ever hidden,
 * and only by this script, so nothing is lost without it.
 */
export function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const waiting = [
      ...document.querySelectorAll<HTMLElement>("main .section h2:not(.sr-only), main [data-reveal]"),
    ].filter((el) => el.getBoundingClientRect().top > window.innerHeight);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Also release anything jumped past with End or an anchor link
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
          (entry.target as HTMLElement).dataset.motion = "shown";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    for (const el of waiting) {
      el.dataset.motion = "waiting";
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      for (const el of waiting) delete el.dataset.motion;
    };
  }, [pathname]);

  return null;
}
