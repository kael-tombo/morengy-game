"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { combatLoop } from "@/data/game";
import { Duel } from "./Duel";
import type { Actor } from "./poses";
import { useInView, useReducedMotion } from "./useMotion";

/** One scene per step of the combat loop, in the same order. */
const SCENES: { a: Actor; b: Actor; impact?: number; speed?: number }[] = [
  { a: { pose: "observe", x: 235, breath: 1 }, b: { pose: "observe", x: 565, breath: 1 } },
  { a: { pose: "step", x: 300, breath: 0.95 }, b: { pose: "guard", x: 535, breath: 1 } },
  { a: { pose: "punch", x: 352, breath: 0.72 }, b: { pose: "block", x: 516, breath: 0.88 }, impact: 478, speed: 200 },
  { a: { pose: "block", x: 330, breath: 0.6 }, b: { pose: "punch", x: 494, breath: 0.6 }, impact: 368, speed: 200 },
  { a: { pose: "punch", x: 378, breath: 0.42 }, b: { pose: "hit", x: 506, breath: 0.45 }, impact: 506, speed: 200 },
  { a: { pose: "breathe", x: 260, breath: 0.7 }, b: { pose: "breathe", x: 555, breath: 0.55 }, speed: 700 },
];

const STEP_MS = 2300;

/** The six decisions of a bout, acted out. Steps can also be picked by hand. */
export function Exchange() {
  const { tx } = useLocale();
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root);
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [beat, setBeat] = useState(0);
  const [paused, setPaused] = useState(false);
  const playing = inView && !paused && !reduced;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      setStep((s) => (s + 1) % SCENES.length);
      setBeat((n) => n + 1);
    }, STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, beat]);

  const choose = (index: number) => {
    setPaused(true);
    setStep(index);
    setBeat((n) => n + 1);
  };

  const scene = SCENES[step];
  return (
    <div ref={root}>
      <div className="relative mx-auto max-w-4xl">
        <Duel
          {...scene}
          beat={beat}
          breathLabels={[tx({ en: "Breath", fr: "Souffle" }), tx({ en: "Breath", fr: "Souffle" })]}
          label={tx({
            en: "Two drawn figures acting out the six steps listed below",
            fr: "Deux silhouettes dessinées jouent les six étapes décrites ci-dessous",
          })}
        />
      </div>
      <ol className="mt-6 grid grid-cols-3 gap-x-3 lg:grid-cols-6 lg:gap-x-5">
        {combatLoop.map(({ step: name, detail }, i) => (
          <li key={name.en}>
            <button
              type="button"
              onClick={() => choose(i)}
              aria-current={i === step ? "step" : undefined}
              className="group relative flex h-full min-h-[56px] w-full flex-col items-start border-t border-brand-ivory/25 py-4 text-left"
            >
              <span
                aria-hidden
                className={`absolute inset-x-0 -top-px h-[3px] origin-left bg-brand-gold transition-transform duration-300 ease-emphasized ${
                  i === step ? "scale-x-100" : "scale-x-0"
                }`}
              />
              <span
                className={`block font-display text-lg uppercase transition-colors duration-150 sm:text-2xl ${
                  i === step ? "text-brand-gold" : "text-brand-ivory group-hover:text-brand-gold"
                }`}
              >
                {tx(name)}
              </span>
              <span className="mt-1 hidden text-brand-ivory/80 lg:block">{tx(detail)}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="flex min-h-[48px] items-center justify-between gap-4">
        <p className="text-lg text-brand-ivory/85 lg:invisible">{tx(combatLoop[step].detail)}</p>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-brand-stone hover:text-brand-ivory"
          >
            {paused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
            {paused ? tx({ en: "Play", fr: "Lecture" }) : tx({ en: "Pause", fr: "Pause" })}
          </button>
        )}
      </div>
    </div>
  );
}
