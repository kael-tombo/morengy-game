"use client";

import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { prefersReducedMotion } from "./useMotion";

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Rows that stay in a filtered list slide to their new place. */
export function useSlidingRows(list: RefObject<HTMLUListElement>, order: string) {
  const before = useRef(new Map<string, number>());

  useBrowserLayoutEffect(() => {
    const rows = [...(list.current?.children ?? [])] as HTMLElement[];
    const now = new Map(rows.map((row) => [row.dataset.row ?? "", row.offsetTop]));
    if (!prefersReducedMotion()) {
      for (const row of rows) {
        const was = before.current.get(row.dataset.row ?? "");
        const distance = was === undefined ? 0 : was - row.offsetTop;
        if (!distance) continue;
        // Long journeys are shortened: the eye only needs the direction.
        const from = Math.max(-240, Math.min(240, distance));
        row.animate([{ transform: `translateY(${from}px)` }, { transform: "none" }], {
          duration: 420,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        });
      }
    }
    before.current = now;
  }, [list, order]);
}
