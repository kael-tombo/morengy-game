// Draws the logo once and writes every file that uses it. Run from website-v3: node scripts/logo.mjs
// Two fighters meet fist to fist and make the M. The other letters come from the heading
// typeface (Sofia Sans Extra Condensed, SIL Open Font License), turned into outlines.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const fontkit = createRequire(import.meta.url)("next/dist/compiled/@next/font/dist/fontkit");
const create = fontkit.create ?? fontkit.default?.create ?? fontkit.default;
const font = create(await readFile(new URL("app/fonts/sofia-sans-extra-condensed-latin-800-normal.woff2", root)));

const round = (value) => Number(value.toFixed(2));

// One unit is 1% of the capital height. The baseline is y = 100.
const M = 98;
const head = (cx) => `M${cx - 12.5} -15a12.5 12.5 0 1 0 25 0a12.5 12.5 0 1 0 -25 0Z`;
const left = `M0 100L12 4H30L47.5 39V64L31 43L20.5 100Z${head(27)}`;
const right = `M98 100L86 4H68L50.5 39V64L67 43L77.5 100Z${head(M - 27)}`;

const scale = 100 / font.capHeight;
const commands = { moveTo: "M", lineTo: "L", quadraticCurveTo: "Q", bezierCurveTo: "C", closePath: "Z" };
const run = font.layout("ORAINGY");
let x = M + 4;
let letters = "";
run.glyphs.forEach((glyph, i) => {
  for (const { command, args } of glyph.path.commands) {
    letters += commands[command] + args.map((v, j) => round(j % 2 ? 100 - v * scale : x + v * scale)).join(" ");
  }
  x += run.positions[i].xAdvance * scale + 1.5;
});
const width = Math.ceil(x - 1.5);

const ink = { ivory: "#E9DFCA", obsidian: "#141A17", gold: "#D9A94E", earth: "#A74632", ground: "#9C3F2C" };
const open = (box, size = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}"${size}>`;
const logo = (a, b) =>
  `${open(`0 -28 ${width} 130`)}<title>MORAINGY</title><path fill="${a}" d="${left}${letters}"/><path fill="${b}" d="${right}"/></svg>\n`;
const mark = (a, b) =>
  `${open(`0 -28 ${M} 128`)}<title>MORAINGY</title><path fill="${a}" d="${left}"/><path fill="${b}" d="${right}"/></svg>\n`;
const tile = (size, fit) =>
  `${open("0 0 64 64", ` width="${size}" height="${size}"`)}<rect width="64" height="64" fill="${ink.ground}"/>` +
  `<g transform="translate(${round(32 - (M * fit) / 2)} ${round(32 - 36.2 * fit)}) scale(${fit})">` +
  `<path fill="${ink.ivory}" d="${left}"/><path fill="#EFC66F" d="${right}"/></g></svg>\n`;

await mkdir(new URL("public/brand/", root), { recursive: true });
const files = {
  "lib/logo.ts": `// Written by scripts/logo.mjs. Change the drawing there, not here.
export const logoWidth = ${width};
export const markWidth = ${M};
export const fighterLeft = ${JSON.stringify(left)};
export const fighterRight = ${JSON.stringify(right)};
export const letters = ${JSON.stringify(letters)};
`,
  "app/icon.svg": tile(64, 0.45),
  "public/brand/moraingy-on-dark.svg": logo(ink.ivory, ink.gold),
  "public/brand/moraingy-on-light.svg": logo(ink.obsidian, ink.earth),
  "public/brand/moraingy-one-colour.svg": logo("#000", "#000"),
  "public/brand/mark-on-dark.svg": mark(ink.ivory, ink.gold),
  "public/brand/mark-on-light.svg": mark(ink.obsidian, ink.earth),
  "public/brand/mark-one-colour.svg": mark("#000", "#000"),
};
await Promise.all(Object.entries(files).map(([file, text]) => writeFile(new URL(file, root), text)));
await writeFile(new URL("app/apple-icon.png", root), await sharp(Buffer.from(tile(180, 0.38))).png().toBuffer());
console.log(`logo ${width} x 130, ${Object.keys(files).length + 1} files`);
