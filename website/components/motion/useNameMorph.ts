"use client";

import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { prefersReducedMotion } from "./useMotion";

type Transition = { finished: Promise<void> };
type WithTransitions = { startViewTransition?: (update: () => Promise<void>) => Transition };

const NAME = "fighter-name";
/** The screen is held while the next page loads, so never wait long. */
const LONGEST_WAIT = 700;

async function titleOf(slug: string) {
  const until = performance.now() + LONGEST_WAIT;
  while (performance.now() < until) {
    const title = document.querySelector<HTMLElement>(`[data-fighter="${slug}"] h1`);
    if (title) return title;
    // Not requestAnimationFrame: frames stop while a transition prepares.
    await new Promise((resolve) => setTimeout(resolve, 16));
  }
  return null;
}

/**
 * Click handler for links to a fighter. The [data-name] inside the link
 * travels to become the title of the fighter's page. Anything unusual (new
 * tab, reduced motion, older browser) stays an ordinary link.
 */
export function useNameMorph() {
  const router = useRouter();
  return (event: MouseEvent<HTMLAnchorElement>, slug: string) => {
    const name = event.currentTarget.querySelector<HTMLElement>("[data-name]");
    const page = document as unknown as WithTransitions;
    if (
      !name ||
      !page.startViewTransition ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      prefersReducedMotion()
    ) {
      return;
    }
    event.preventDefault();
    name.style.viewTransitionName = NAME;
    let title: HTMLElement | null = null;
    const transition = page.startViewTransition(async () => {
      router.push(`/fighters/${slug}`);
      title = await titleOf(slug);
      name.style.viewTransitionName = "";
      if (title) title.style.viewTransitionName = NAME;
    });
    void transition.finished.catch(() => {}).then(() => {
      name.style.viewTransitionName = "";
      if (title) title.style.viewTransitionName = "";
    });
  };
}
