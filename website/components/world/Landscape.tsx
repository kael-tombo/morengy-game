import type { CSSProperties, ReactNode } from "react";

export const LIGHTS = ["dawn", "midday", "dusk", "night"] as const;
export type Light = (typeof LIGHTS)[number];

const PALETTE: Record<Light, Record<string, string>> = {
  dawn: { sky: "#8C6A55", glow: "#D9A77A", sun: "#F6E8C9", far: "#6E594C", sea: "#8A7A6A", mid: "#343A31", ground: "#7F3D2C", near: "#151B18" },
  midday: { sky: "#D8CCB0", glow: "#E9DFCA", sun: "#FFFFFF", far: "#93A085", sea: "#5F8577", mid: "#2F674D", ground: "#B5573D", near: "#1B332A" },
  dusk: { sky: "#A74632", glow: "#DB8C4C", sun: "#F4CE84", far: "#70332A", sea: "#8A4433", mid: "#3A1E1A", ground: "#5E281E", near: "#170F0D" },
  night: { sky: "#1C2E36", glow: "#30505A", sun: "#E9DFCA", far: "#223A3F", sea: "#274A50", mid: "#0F1B1C", ground: "#4D2C23", near: "#070B0A" },
};

const SUN: Record<Light, [number, number]> = {
  dawn: [170, 168],
  midday: [455, 58],
  dusk: [610, 172],
  night: [560, 62],
};

const fill = (token: string): CSSProperties => ({ fill: `var(--${token})` });
const line = (token: string): CSSProperties => ({ stroke: `var(--${token})`, fill: "none" });

type Spot = [x: number, y: number, size: number];
const at = ([x, y, size]: Spot, shape: ReactNode) => (
  <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${size})`}>
    {shape}
  </g>
);

/* Plants and buildings, drawn standing on 0,0 and about 100 units tall. */
const palm = (
  <g style={line("mid")} strokeLinecap="round">
    <path d="M0 0Q4 -50 14 -92" strokeWidth={6} />
    <path
      d="M14 -92Q-8 -112 -28 -92M14 -92Q-4 -90 -20 -68M14 -92Q36 -114 56 -92M14 -92Q36 -90 48 -66M14 -92Q12 -116 -4 -124M14 -92Q22 -114 38 -122"
      strokeWidth={7}
    />
  </g>
);
const baobab = (
  <g>
    <path d="M-15 0Q-10 -50 -12 -92L12 -92Q10 -50 15 0Z" style={fill("mid")} />
    <path
      d="M-8 -88L-34 -110M-4 -90L-14 -120M4 -90L14 -120M8 -88L34 -110"
      style={line("mid")}
      strokeWidth={5}
      strokeLinecap="round"
    />
    <path d="M-48 -110Q-34 -124 -20 -114Q-12 -130 2 -120Q16 -130 22 -114Q36 -124 48 -110Q24 -102 0 -108Q-24 -102 -48 -110Z" style={fill("mid")} />
  </g>
);
const spiny = (
  <g style={line("mid")} strokeLinecap="round">
    <path d="M0 0Q-22 -40 -30 -96M0 0Q-8 -50 -8 -116M0 0Q8 -50 16 -108M0 0Q24 -36 38 -84" strokeWidth={6} />
    <path
      d="M-24 -62l-10 -4M-28 -80l10 -5M-8 -70l-9 -5M-8 -92l10 -5M9 -60l9 -5M14 -86l-9 -5M26 -52l10 -3M33 -70l-9 -5"
      strokeWidth={3}
    />
  </g>
);
const tree = (
  <g>
    <path d="M-4 0L-3 -50L4 -50L5 0Z" style={fill("mid")} />
    <path d="M-38 -50Q-44 -76 -20 -82Q-10 -104 12 -92Q38 -92 36 -66Q46 -48 22 -44Q0 -34 -20 -44Q-34 -40 -38 -50Z" style={fill("mid")} />
  </g>
);
const travellersTree = (
  <g style={line("mid")} strokeLinecap="round">
    <path d="M0 0L0 -50" strokeWidth={8} />
    <path d="M0 -48L-48 -74M0 -48L-38 -98M0 -48L-20 -114M0 -48L0 -120M0 -48L20 -114M0 -48L38 -98M0 -48L48 -74" strokeWidth={8} />
  </g>
);
const house = (
  <g>
    <path d="M-24 0L-24 -44L0 -82L24 -44L24 0Z" style={fill("mid")} />
    <path d="M-12 -14h8v-14h-8ZM4 -14h8v-14h-8Z" style={fill("sun")} />
  </g>
);
const crane = (
  <g style={line("mid")} strokeWidth={6} strokeLinejoin="round">
    <path d="M-14 0L-6 -96L10 -96L18 0M-10 -46L14 -46M-40 -78L74 -116M-6 -96L10 -128L74 -116M66 -113L66 -70" />
  </g>
);
const sail = (
  <g>
    <path d="M-34 0Q0 14 36 0L28 10Q0 20 -26 10Z" style={fill("mid")} />
    <path d="M-2 -2L-2 -86Q36 -44 30 -8Z" style={fill("sun")} />
  </g>
);
const stall = (
  <g>
    <path d="M-30 -42L-22 -62L22 -62L30 -42Z" style={fill("mid")} />
    <path d="M-26 -42V0M26 -42V0" style={line("mid")} strokeWidth={5} />
  </g>
);

/* Backdrops, between the sky and the ground. The horizon is at y = 200. */
const sea = <path d="M0 200H800V262H0Z" style={fill("sea")} />;
const hills = <path d="M0 206Q110 138 230 186Q340 128 470 178Q600 120 800 190V262H0Z" style={fill("far")} />;
const plain = <path d="M0 202Q200 190 420 200T800 196V262H0Z" style={fill("far")} />;
const cape = <path d="M0 202V152Q90 140 160 176Q210 190 260 202Z" style={fill("far")} />;
const peaks = (
  <path d="M0 202L70 130L120 162L210 62L276 138L330 104L430 202Z" style={fill("far")} />
);
const terraces = (
  <g>
    <path d="M0 262V150Q160 92 330 130Q520 86 800 160V262Z" style={fill("far")} />
    <path
      d="M0 176Q170 124 340 156Q540 116 800 184M0 200Q180 152 350 180Q550 146 800 208M0 224Q180 182 360 206Q560 176 800 232"
      style={line("sea")}
      strokeWidth={5}
    />
  </g>
);
const cityHill = <path d="M0 220Q150 190 250 142Q400 78 560 136Q660 184 800 210V262H0Z" style={fill("far")} />;

interface Place {
  back: ReactNode[];
  things: ReactNode[];
}

/** One drawing per arena proposal, built only from what its text describes. */
const PLACES: Record<string, Place> = {
  "antsiranana-harbor": { back: [sea, cape], things: [at([560, 262, 1.15], crane), at([690, 262, 0.95], crane), at([360, 222, 0.6], sail)] },
  "nosy-be-island": { back: [sea, cape], things: [at([90, 268, 1.4], palm), at([170, 266, 1], palm), at([690, 268, 1.25], palm), at([470, 222, 0.6], sail)] },
  "sambirano-valley": { back: [hills], things: [at([90, 264, 1.1], tree), at([190, 262, 0.8], tree), at([620, 262, 0.9], tree), at([715, 266, 1.25], tree)] },
  "sambava-coast": { back: [sea], things: [at([110, 268, 1.2], palm), at([640, 264, 1], palm), at([720, 270, 1.45], palm)] },
  "mahajanga-port": { back: [sea], things: [at([240, 226, 0.75], sail), at([400, 216, 0.5], sail), at([80, 268, 1.2], palm), at([730, 268, 1.2], palm)] },
  "menabe-baobabs": { back: [plain], things: [at([90, 266, 1.55], baobab), at([240, 258, 1.05], baobab), at([590, 260, 1.2], baobab), at([710, 268, 1.75], baobab)] },
  "morondava-coast": { back: [sea], things: [at([520, 224, 0.75], sail), at([100, 268, 1.35], palm), at([190, 264, 0.95], palm)] },
  "toliara-coast": { back: [sea], things: [at([200, 224, 0.7], sail), at([420, 214, 0.45], sail), at([690, 266, 0.8], spiny), at([750, 268, 1], spiny)] },
  "androy-spiny-forest": { back: [plain], things: [at([70, 268, 1.35], spiny), at([170, 262, 1], spiny), at([270, 258, 0.75], spiny), at([560, 258, 0.8], spiny), at([650, 264, 1.15], spiny), at([745, 270, 1.5], spiny)] },
  "taolagnaro-anosy": { back: [sea, peaks], things: [at([700, 268, 1.25], palm), at([620, 224, 0.5], sail)] },
  "toamasina-east": { back: [sea], things: [at([110, 266, 1.05], stall), at([200, 264, 0.9], stall), at([620, 266, 1], stall), at([40, 268, 1.25], palm), at([720, 268, 1.35], palm)] },
  "manakara-coast": { back: [sea, cape], things: [at([100, 268, 1.15], travellersTree), at([660, 266, 0.95], travellersTree), at([745, 268, 1.25], palm)] },
  "fianarantsoa-highlands": { back: [terraces], things: [at([120, 250, 0.75], house), at([175, 254, 0.9], house), at([660, 252, 0.8], house), at([730, 264, 0.9], tree)] },
  "antananarivo-championship": {
    back: [cityHill],
    things: [
      ...[[290, 150], [335, 134], [380, 122], [425, 120], [470, 126], [515, 140], [250, 178], [560, 162], [312, 182], [365, 166], [420, 164], [480, 170], [535, 190]].map(
        ([x, y], i) => at([x, y, 0.42 + (i % 3) * 0.06], house),
      ),
    ],
  },
};

/** Backs of the front row: the visitor stands in the crowd. */
const FRONT_ROW = Array.from({ length: 13 }, (_, i) => ({ x: 10 + i * 65, y: 356 + (i % 3) * 7, r: 17 + (i % 2) * 3 }));

const layer = (i: number, children: ReactNode) => (
  <g className="scene-layer" style={{ "--i": i } as CSSProperties}>
    {children}
  </g>
);

/** A flat, poster-like drawing of a proposed arena in a given light. */
export function Landscape({
  slug,
  light,
  enter = false,
  className = "",
}: {
  slug: string;
  light: Light;
  /** Play the entrance each time the place changes. */
  enter?: boolean;
  className?: string;
}) {
  const place = PLACES[slug];
  if (!place) return null;
  const colours = Object.fromEntries(Object.entries(PALETTE[light]).map(([k, v]) => [`--${k}`, v]));
  const [sunX, sunY] = SUN[light];
  return (
    <svg viewBox="0 0 800 380" aria-hidden className={`scene block h-auto w-full ${className}`} style={colours as CSSProperties}>
      <rect width={800} height={270} style={fill("sky")} />
      <rect y={128} width={800} height={142} style={fill("glow")} />
      <circle r={34} className="scene-sun" style={{ ...fill("sun"), transform: `translate(${sunX}px, ${sunY}px)` }} />
      <g key={slug} className={enter ? "scene-enter" : undefined}>
        {layer(0, place.back.map((shape, i) => <g key={i}>{shape}</g>))}
        {layer(1, place.things)}
        {layer(
          2,
          <>
            <rect y={258} width={800} height={160} style={fill("ground")} />
            <ellipse cx={400} cy={302} rx={215} ry={26} style={line("sun")} strokeWidth={3} />
          </>,
        )}
        {layer(
          3,
          FRONT_ROW.map(({ x, y, r }) => (
            <g key={x} style={fill("near")}>
              <circle cx={x} cy={y - 26} r={r} />
              <path d={`M${x - 36} ${y + 90}Q${x - 34} ${y - 8} ${x} ${y - 8}T${x + 36} ${y + 90}Z`} />
            </g>
          )),
        )}
      </g>
    </svg>
  );
}
