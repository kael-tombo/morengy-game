"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/lib/i18n";
import { Duel } from "./Duel";
import { SCENES } from "./scenes";

/** A low synthesised thump. No recording of a real instrument exists yet. */
function thump(audio: AudioContext) {
  const now = audio.currentTime;
  const tone = audio.createOscillator();
  const volume = audio.createGain();
  tone.frequency.setValueAtTime(170, now);
  tone.frequency.exponentialRampToValueAtTime(55, now + 0.14);
  volume.gain.setValueAtTime(0.5, now);
  volume.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
  tone.connect(volume).connect(audio.destination);
  tone.start(now);
  tone.stop(now + 0.42);
}

/** The visitor holds the beat; the fighters move only when the drum sounds. */
export function Drum() {
  const { tx } = useLocale();
  const [beat, setBeat] = useState(0);
  const [sound, setSound] = useState(true);
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => () => void audio.current?.close(), []);

  const strike = () => {
    if (sound) {
      audio.current ??= new AudioContext();
      void audio.current.resume();
      thump(audio.current);
    }
    setBeat((n) => n + 1);
  };

  const { a, b, impact, speed = 320 } = SCENES[beat % SCENES.length];
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[8fr_4fr] lg:gap-14">
      <Duel
        a={a}
        b={b}
        beat={beat}
        impact={beat > 0 ? impact : undefined}
        speed={Math.min(speed, 320)}
        label={tx({
          en: "Two drawn figures who move one step each time the drum sounds",
          fr: "Deux silhouettes dessinées qui avancent d'un geste à chaque coup de tambour",
        })}
      />
      <div>
        <h3 className="text-2xl uppercase md:text-3xl">
          {tx({ en: "Hold the beat", fr: "Tenez le rythme" })}
        </h3>
        <p className="mt-3 max-w-content text-lg text-brand-ivory/85">
          {tx({
            en: "Strike the drum. The fighters only move when you do.",
            fr: "Frappez le tambour. Les combattants ne bougent qu'avec vous.",
          })}
        </p>
        <button
          type="button"
          aria-label={tx({ en: "Strike the drum", fr: "Frapper le tambour" })}
          className="mt-6 block touch-manipulation select-none"
          onPointerDown={(e) => e.button === 0 && strike()}
          onClick={(e) => e.detail === 0 && strike()}
        >
          <svg viewBox="0 0 200 150" className="h-auto w-44" aria-hidden>
            <path d="M16 44L40 130Q100 158 160 130L184 44Z" fill="#80663D" />
            <path
              d="M18 52L52 138L72 60L100 146L128 60L148 138L182 52"
              fill="none"
              stroke="#090D0B"
              strokeWidth={4}
              strokeLinejoin="round"
            />
            <g key={beat} className={beat > 0 ? "drum-skin" : undefined}>
              <ellipse cx={100} cy={44} rx={86} ry={30} fill="#E9DFCA" />
              <ellipse cx={100} cy={44} rx={86} ry={30} fill="none" stroke="#A74632" strokeWidth={6} />
            </g>
          </svg>
        </button>
        <label className="mt-4 inline-flex min-h-[44px] items-center gap-3 text-brand-ivory/85">
          <input
            type="checkbox"
            checked={sound}
            onChange={(e) => setSound(e.target.checked)}
            className="h-5 w-5 accent-brand-gold"
          />
          {tx({ en: "Sound", fr: "Son" })}
        </label>
        <p className="mt-2 text-sm text-brand-stone">
          {tx({
            en: "The sound is computer-made and the steps are a sketch. Neither is a traditional rhythm or a Moraingy lesson.",
            fr: "Le son est créé par ordinateur et les gestes sont une esquisse. Ce n'est ni un rythme traditionnel ni une leçon de moraingy.",
          })}
        </p>
      </div>
    </div>
  );
}
