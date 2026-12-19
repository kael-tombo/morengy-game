"use client";

import { useState } from "react";
import type { Copy } from "@/content/copy";
import { STEPS } from "@/content/music";
import { decodeRhythm, encodeRhythm, fromSketch, hands, tempos, toSketch, type Hand, type OwnRhythm } from "@/lib/rhythm-code";
import { player, useFailed, useOwnPlaying, useOwnStep } from "@/lib/rhythm-player";
import { ShareLink, useHashValue } from "./share";

type Props = { path: string; titles: string[]; failed: string; text: Copy["rhythmMaker"]; share: Copy["share"] };

export function RhythmMaker(props: Props) {
  const code = useHashValue("r");
  return <Maker key={code} start={decodeRhythm(code) ?? fromSketch(0)} {...props} />;
}

function Maker({ start, path, titles, failed, text, share }: Props & { start: OwnRhythm }) {
  const [own, setOwn] = useState(start);
  const playing = useOwnPlaying();
  const now = useOwnStep();
  const broken = useFailed();
  const change = (next: OwnRhythm) => {
    setOwn(next);
    if (playing) player.own(toSketch(next));
  };
  const turn = (hand: Hand, step: number) =>
    change({
      ...own,
      // Silent, full, light, and silent again.
      patterns: { ...own.patterns, [hand]: own.patterns[hand].map((beat, i) => (i === step ? [2, 0, 1][beat]! : beat)) },
    });

  return (
    <div className="grooves">
      <div className="grooves-top">
        <button
          type="button"
          className="button"
          onClick={() => {
            if (playing) return player.stop();
            player.own(toSketch(own));
            void player.play();
          }}
        >
          {playing ? text.stop : text.play}
        </button>
        <label className="slider">
          <span>{text.tempo}</span>
          <b>{own.tempo}</b>
          <input
            type="range"
            min={tempos[0]}
            max={tempos[1]}
            value={own.tempo}
            onChange={(event) => change({ ...own, tempo: Number(event.target.value) })}
          />
        </label>
        <div className="chips" role="group" aria-label={text.from}>
          {titles.map((title, base) => (
            <button key={title} type="button" aria-pressed={base === own.base} onClick={() => change(fromSketch(base))}>
              {title}
            </button>
          ))}
        </div>
      </div>
      <div className="grooves-grid">
        {hands.map((hand) => (
          <div key={hand} role="group" aria-label={text.hands[hand]}>
            <span aria-hidden="true">{text.hands[hand]}</span>
            {own.patterns[hand].map((beat, step) => (
              <button
                key={step}
                type="button"
                data-beat={beat}
                data-now={step === now}
                data-main={step % 3 === 0}
                aria-label={`${text.hands[hand]}, ${text.beat} ${step + 1}: ${text.force[beat]}`}
                onClick={() => turn(hand, step)}
              >
                <i />
              </button>
            ))}
          </div>
        ))}
      </div>
      <p className="quiet">{text.help}</p>
      <p role="status">{broken && failed}</p>
      <div className="grooves-foot">
        <button
          type="button"
          className="text-link"
          onClick={() => change({ ...own, patterns: { drum: rest, slap: rest, hands: rest, shaker: rest } })}
        >
          {text.clear}
        </button>
        <ShareLink path={`${path}#r=${encodeRhythm(own)}`} labels={share} />
      </div>
    </div>
  );
}

const rest = Array.from({ length: STEPS }, () => 0);
