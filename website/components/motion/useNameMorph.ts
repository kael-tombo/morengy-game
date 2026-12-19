"use client";

import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { prefersReducedMotion } from "./useMotion";

type Transition = { finished: Promise<void> };
type WithTransitions = { startViewTransition?: (update: () => Promise<void>) => Transition };

const NAME = "traveller";
/** The screen is held while the next page loads, so never wait long. */
const LONGEST_WAIT = 700;

async function waitFor(target: string) {
  const until = performance.now() + LONGEST_WAIT;
  while (performance.now() < until) {
    const found = document.querySelector<HTMLElement>(target);
    if (found) return found;
    // Not requestAnimationFrame: frames stop while a transition prepares.
    await new Promise((resolve) => setTimeout(resolve, 16));
  }
  return null;
}

/**
 * Click handler for links. The [data-travels] inside the link moves to become
 * `target` on the page it opens. Anything unusual (new
 * tab, reduced motion, older browser) stays an ordinary link.
 */
export function useTravel() {
  const router = useRouter();
  return (event: MouseEvent<HTMLAnchorElement>, href: string, target: string) => {
    const origin = event.currentTarget.querySelector<HTMLElement>("[data-travels]");
    const page = document as unknown as WithTransitions;
    if (
      !origin ||
      !page.startViewTransition ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      prefersReducedMotion()
    ) {
      return;
    }
    event.preventDefault();
    origin.style.viewTransitionName = NAME;
    let arrived: HTMLElement | null = null;
    const transition = page.startViewTransition(async () => {
      router.push(href);
      arrived = await waitFor(target);
      origin.style.viewTransitionName = "";
      if (!arrived) return;
      arrived.style.viewTransitionName = NAME;
      // It was already drawn where it came from
      arrived.dataset.still = "";
    });
    void transition.finished.catch(() => {}).then(() => {
      origin.style.viewTransitionName = "";
      if (arrived) arrived.style.viewTransitionName = "";
    });
  };
}

/** A fighter's name becomes the title of their page. */
export function useNameMorph() {
  const travel = useTravel();
  return (event: MouseEvent<HTMLAnchorElement>, slug: string) =>
    travel(event, `/fighters/${slug}`, `[data-fighter="${slug}"] h1`);
}
