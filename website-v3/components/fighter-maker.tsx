"use client";

import Link from "next/link";
import { useState } from "react";
import type { Copy } from "@/content/copy";
import { bodyState, drawBody, poses, type Pose } from "@/lib/body";
import {
  BUDGET, clamp, cloths, decodeFighter, encodeFighter, limits, skillNames, spent, specOf, starter, weightRange, type Own,
} from "@/lib/fighter-code";
import { FighterFigure } from "./fighter-figure";
import { ShareLink, useHashValue } from "./share";

type MakerLab = Pick<Copy["lab"], "pose" | "poses" | "height" | "weight" | "reach" | "stance" | "orthodox" | "southpaw" | "stats">;
type Props = { ring: string; path: string; ringPath: string; text: Copy["maker"]; lab: MakerLab; share: Copy["share"] };

export function FighterMaker(props: Props) {
  const code = useHashValue("me");
  return <Maker key={code} start={decodeFighter(code) ?? starter} {...props} />;
}

function Maker({ start, ring, path, ringPath, text, lab, share }: Props & { start: Own }) {
  const [own, setOwn] = useState(start);
  const [pose, setPose] = useState<Pose>("measure");
  const figure = drawBody(bodyState(specOf(own).body, pose));
  const left = BUDGET - spent(own.skills);
  const code = encodeFighter(own);
  const change = (part: Partial<Own>) => {
    const next = { ...own, ...part };
    setOwn({ ...next, weight: clamp(next.weight, weightRange(next.height)) });
  };
  // The value is a plain <b>: an <output> would take the label, and leave the slider without a name.
  const slider = (
    label: string, value: number, unit: string, [min, max]: readonly [number, number], set: (value: number) => void,
  ) => (
    <label key={label} className="slider">
      <span>{label}</span>
      <b>
        {value}
        {unit}
      </b>
      <input type="range" min={min} max={max} value={value} onChange={(event) => set(Number(event.target.value))} />
    </label>
  );

  return (
    <div className="maker">
      <div className="maker-stage">
        <svg
          viewBox="-130 -208 260 232"
          role="img"
          aria-label={`${text.drawing}: ${own.height} cm, ${own.weight} kg, ${lab.reach} ${own.reach} cm.`}
        >
          <path className="lab-ring" d={ring} />
          <FighterFigure figure={figure} cloth={own.cloth} />
        </svg>
        <div className="chips" role="group" aria-label={lab.pose}>
          {poses.map((item) => (
            <button key={item} type="button" aria-pressed={item === pose} onClick={() => setPose(item)}>
              {lab.poses[item]}
            </button>
          ))}
        </div>
      </div>
      <div className="maker-controls">
        <fieldset>
          <legend>{text.body}</legend>
          {slider(lab.height, own.height, " cm", limits.height, (height) => change({ height }))}
          {slider(lab.weight, own.weight, " kg", weightRange(own.height), (weight) => change({ weight }))}
          {slider(lab.reach, own.reach, " cm", limits.reach, (reach) => change({ reach }))}
          <div className="chips" role="group" aria-label={lab.stance}>
            {[false, true].map((southpaw) => (
              <button key={String(southpaw)} type="button" aria-pressed={own.southpaw === southpaw} onClick={() => change({ southpaw })}>
                {southpaw ? lab.southpaw : lab.orthodox}
              </button>
            ))}
          </div>
          <div className="chips" role="group" aria-label={text.cloth}>
            {cloths.map((cloth) => (
              <button key={cloth} type="button" aria-pressed={own.cloth === cloth} onClick={() => change({ cloth })}>
                {text.cloths[cloth]}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>{text.skills}</legend>
          <p>
            {text.left}: <strong>{left}</strong>
          </p>
          {skillNames.map((name) =>
            slider(lab.stats[name], own.skills[name], "", limits.skill, (value) =>
              // The slider stops when the points run out.
              change({ skills: { ...own.skills, [name]: Math.min(value, own.skills[name] + left) } }),
            ),
          )}
        </fieldset>
        <p>
          <Link className="button" href={`${ringPath}#me=${code}`}>
            {text.fight}
          </Link>
        </p>
        <ShareLink path={`${path}#me=${code}`} labels={share} />
        <button type="button" className="text-link" onClick={() => setOwn(starter)}>
          {text.reset}
        </button>
      </div>
    </div>
  );
}
