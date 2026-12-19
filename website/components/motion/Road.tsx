"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "./useMotion";

/**
 * A list on a road. With `follow`, the road fills as far as the reader has
 * come. Never use that for real plans: it would look like progress. There,
 * set data-ahead on each item from its status.
 */
export function Road({ children, follow = false }: { children: ReactNode; follow?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !follow || prefersReducedMotion()) return;
    const stops = [...el.querySelectorAll<HTMLElement>("ol > li")];
    let request = 0;

    const update = () => {
      request = 0;
      const line = window.innerHeight * 0.62;
      const { top, height } = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (line - top) / height));
      if (fill.current) fill.current.style.transform = `scaleY(${progress})`;
      for (const stop of stops) {
        stop.dataset.ahead = String(stop.getBoundingClientRect().top + 24 > line);
      }
    };
    const schedule = () => {
      request ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(request);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [follow]);

  return (
    <div ref={root} className="road">
      <span aria-hidden className="road-line bg-brand-ivory/20" />
      {follow && <span aria-hidden ref={fill} className="road-line origin-top bg-brand-gold" />}
      <ol>{children}</ol>
    </div>
  );
}
