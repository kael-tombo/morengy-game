"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { brand } from "@/lib/brand";
import { ButtonLink } from "@/components/ui/Button";
import { ConceptLabel } from "@/components/ui/StatusBadge";

/**
 * Cinematic home hero.
 * Visual is original concept artwork, explicitly labeled — never
 * presented as gameplay footage.
 */
export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const reveal = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      aria-label={`${brand.name} — ${brand.subtitle}`}
      className="relative flex min-h-svh items-center overflow-hidden bg-moraingy-deep"
    >
      {/* Concept art background */}
      <div className="absolute inset-0" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/concept/coastal-combat.webp"
          alt=""
          className={`h-full w-full object-cover ${
            reduceMotion ? "" : "animate-slow-pan motion-reduce:animate-none"
          }`}
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="grain absolute inset-0 opacity-60" />
      </div>

      <div className="container-page relative py-28">
        <div className="max-w-3xl">
          <motion.p {...reveal(0.1)} className="eyebrow mb-5">
            A Malagasy Fighting Game in Development
          </motion.p>

          <motion.h1
            {...reveal(0.25)}
            className="text-5xl leading-none text-moraingy-ivory md:text-7xl lg:text-8xl"
          >
            <span className="block">{brand.name}</span>
            <span className="mt-3 block font-display text-xl font-medium tracking-[0.14em] text-moraingy-gold md:text-3xl">
              {brand.subtitle}
            </span>
          </motion.h1>

          <motion.p
            {...reveal(0.4)}
            className="mt-7 max-w-xl text-lg leading-relaxed text-moraingy-ivory/85 md:text-xl"
          >
            {brand.slogan} Discover a fighting game born from Madagascar&apos;s
            martial heritage. Experience its traditions, meet its fighters and
            preserve the stories of generations through an unforgettable
            journey across the island.
          </motion.p>

          <motion.div
            {...reveal(0.55)}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <ButtonLink href="/game" size="lg">
              Discover the Game
            </ButtonLink>
            <ButtonLink href="/fighters" variant="secondary" size="lg">
              Explore the Fighters
            </ButtonLink>
          </motion.div>

          <motion.p
            {...reveal(0.7)}
            className="mt-8 flex items-center gap-3 text-sm text-moraingy-stone"
          >
            <ConceptLabel />
            <span>
              Original concept artwork — the game is in development, no gameplay
              footage exists yet.
            </span>
          </motion.p>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#mission"
        aria-label="Scroll to the mission section"
        {...reveal(0.9)}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-moraingy-ivory/60 transition-colors hover:text-moraingy-gold md:block"
      >
        <ChevronDown
          size={28}
          aria-hidden
          className={reduceMotion ? "" : "animate-bounce"}
        />
      </motion.a>
    </section>
  );
}
