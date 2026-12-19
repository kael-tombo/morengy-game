"use client";

import { layers, sketches, STEPS, type Layer } from "@/content/music";
import { beatsOf } from "@/lib/rhythm";
import { player, usePlayer, usePlaying } from "@/lib/rhythm-player";

type Props = {
  ring: string;
  titles: string[];
  labels: {
    play: string;
    stop: string;
    sketches: string;
    layers: string;
    layer: Record<Layer, string>;
    volume: string;
    ringAlt: string;
    failed: string;
  };
};

const point = (step: number, radius: number) => {
  const angle = ((step / STEPS) * 360 - 90) * (Math.PI / 180);
  return [200 + radius * Math.cos(angle), 200 + radius * Math.sin(angle)].map((value) => value.toFixed(1));
};

/** The rhythm drawn as the ring: one turn is twelve quick beats, one circle is one instrument. */
export function RhythmRing({ ring, titles, labels }: Props) {
  const { playing: sounding, own, failed, sketch, active, volume, tick: heard } = usePlayer();
  // While a visitor's own rhythm is playing, this ring rests and offers its sketch instead.
  const playing = sounding && !own;
  const tick = playing ? heard : -1;
  const beats = beatsOf(sketches[sketch]!, tick < 0 ? 0 : Math.floor(tick / STEPS));
  const now = tick < 0 ? -1 : tick % STEPS;
  return (
    <div className="rhythm" data-playing={playing}>
      <div className="rhythm-ring">
        <svg viewBox="0 0 400 400" role="img" aria-label={labels.ringAlt}>
          <path className="rhythm-edge" d={ring} />
          {layers.map((layer, i) => {
            const radius = 166 - i * 25;
            return (
              <g key={layer} data-off={!active[layer]}>
                <circle className="rhythm-track" cx="200" cy="200" r={radius} />
                {beats[layer].map((on, step) => {
                  const [cx, cy] = point(step, radius);
                  return (
                    <circle
                      key={step}
                      className="rhythm-beat"
                      data-on={on}
                      data-now={step === now}
                      cx={cx}
                      cy={cy}
                      r={on ? (step % 3 ? 6.5 : 8.5) : 2}
                    />
                  );
                })}
              </g>
            );
          })}
        </svg>
        <button type="button" className="rhythm-play" onClick={() => {
            if (playing) return player.stop();
            player.choose(sketch);
            void player.play();
          }}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={playing ? "M6 5h12v14H6Z" : "M7 3.5 20 12 7 20.5Z"} />
          </svg>
          <span>{playing ? labels.stop : labels.play}</span>
        </button>
      </div>
      <div className="rhythm-controls">
        <fieldset>
          <legend>{labels.sketches}</legend>
          <div className="rhythm-sketches">
            {sketches.map((item, index) => (
              <button key={item.id} type="button" aria-pressed={index === sketch} onClick={() => player.choose(index)}>
                <strong>{titles[index]}</strong>
                <span>{item.region}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>{labels.layers}</legend>
          <div className="chips">
            {layers.map((layer) => (
              <button key={layer} type="button" aria-pressed={active[layer]} onClick={() => player.toggle(layer)}>
                {labels.layer[layer]}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="rhythm-volume">
          {labels.volume}
          <input
            type="range"
            min="0"
            max="100"
            step="5"
            value={volume}
            onChange={(event) => player.setVolume(Number(event.target.value))}
          />
        </label>
        <p role="status">{failed && labels.failed}</p>
      </div>
    </div>
  );
}

/** Sound must always be one press away from silence, wherever the visitor has gone. */
export function RhythmDock({ label }: { label: string }) {
  const playing = usePlaying();
  if (!playing) return null;
  return (
    <button type="button" className="rhythm-dock" onClick={player.stop}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 5h12v14H6Z" />
      </svg>
      {label}
    </button>
  );
}
