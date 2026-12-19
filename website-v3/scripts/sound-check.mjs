// Renders every rhythm in a real browser audio engine, faster than real time, and
// measures it. It can show silence, clipping or a wrong tempo, not whether it is good music.
// Usage: node scripts/sound-check.mjs [folder for .wav files]
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { stripTypeScriptTypes } from "node:module";
import path from "node:path";
import { chromium } from "@playwright/test";

const read = async (file) =>
  stripTypeScriptTypes(await readFile(new URL(`../${file}`, import.meta.url), "utf8"))
    .replace(/^import .*$/gm, "")
    .replace(/^export /gm, "");
const code = `${await read("content/music.ts")}\n${await read("lib/rhythm.ts")}`;

const browser = await chromium.launch();
const page = await browser.newPage();
const results = await page.evaluate(`(async () => {
  ${code}
  const rate = 32000;
  const render = async (sketch, only) => {
    const seconds = stepSeconds(sketch) * STEPS * TURNS;
    const context = new OfflineAudioContext(2, Math.ceil((seconds + 0.5) * rate), rate);
    const kit = createKit(context, context.destination);
    const active = Object.fromEntries(layers.map((layer) => [layer, !only || only === layer]));
    for (let tick = 0; tick < STEPS * TURNS; tick++) playStep(kit, sketch, tick, tick * stepSeconds(sketch), active);
    const buffer = await context.startRendering();
    const data = buffer.getChannelData(0);
    let peak = 0, sum = 0;
    for (const sample of data) { peak = Math.max(peak, Math.abs(sample)); sum += sample * sample; }
    return { data, seconds, peak, rms: Math.sqrt(sum / data.length) };
  };
  const out = [];
  for (const sketch of sketches) {
    const full = await render(sketch);
    const row = { id: sketch.id, seconds: +full.seconds.toFixed(1), peak: +full.peak.toFixed(2), rms: +full.rms.toFixed(3) };
    for (const layer of layers) row[layer] = +(await render(sketch, layer)).rms.toFixed(3);
    let binary = "";
    const pcm = new Uint8Array(Int16Array.from(full.data, (s) => Math.max(-1, Math.min(1, s)) * 32767).buffer);
    for (let i = 0; i < pcm.length; i += 8192) binary += String.fromCharCode(...pcm.subarray(i, i + 8192));
    out.push({ row, pcm: btoa(binary), rate });
  }
  return out;
})()`);
await browser.close();

console.table(results.map((result) => result.row));
const folder = process.argv[2];
if (folder) {
  await mkdir(folder, { recursive: true });
  for (const { row, pcm, rate } of results) {
    const body = Buffer.from(pcm, "base64");
    const head = Buffer.alloc(44);
    head.write("RIFF", 0); head.writeUInt32LE(36 + body.length, 4); head.write("WAVEfmt ", 8);
    head.writeUInt32LE(16, 16); head.writeUInt16LE(1, 20); head.writeUInt16LE(1, 22);
    head.writeUInt32LE(rate, 24); head.writeUInt32LE(rate * 2, 28); head.writeUInt16LE(2, 32);
    head.writeUInt16LE(16, 34); head.write("data", 36); head.writeUInt32LE(body.length, 40);
    await writeFile(path.join(folder, `${row.id}.wav`), Buffer.concat([head, body]));
  }
}
const bad = results.filter(({ row }) => row.peak > 1 || row.peak < 0.2 || Object.values(row).slice(4).some((rms) => rms < 0.002));
if (bad.length) {
  console.error(`Too loud or silent: ${bad.map(({ row }) => row.id).join(", ")}`);
  process.exitCode = 1;
}
