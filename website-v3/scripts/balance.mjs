// Lets the computer fight itself and prints who wins. Draft numbers only: it judges
// the presets under the browser sketch of the rules, not the Unity game.
// Usage: npm run balance -- [bouts per pair]
import path from "node:path";
import { runnerImport } from "vite";

const root = path.resolve(import.meta.dirname, "..");
const load = async (file) =>
  (await runnerImport(path.join(root, file), { configFile: false, logLevel: "error", resolve: { alias: { "@": root } } })).module;
const { newBout, newMind, step, think } = await load("lib/spar.ts");
const { characters } = await load("content/fighters.ts");

const BOUTS = Number(process.argv[2] ?? 400);
const dt = 1 / 60;
// Fixed seed, so two runs can be compared.
let seed = 7;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const names = characters.map((c) => c.name.en);
let [seconds, bouts, timeouts] = [0, 0, 0];
console.log(`Wins of the fighter on the left, in percent of ${BOUTS} bouts\n`);
console.log(`| | ${names.join(" | ")} | All |\n|---|${"---|".repeat(names.length + 1)}`);
characters.forEach((a, i) => {
  let all = 0;
  const row = characters.map((b, j) => {
    if (i === j) return "";
    let wins = 0;
    for (let n = 0; n < BOUTS; n++) {
      // Swap corners so neither side of the ring matters.
      const left = n % 2 === 0;
      const bout = left ? newBout(a, b) : newBout(b, a);
      const minds = [newMind(), newMind()];
      while (bout.winner === null) {
        const inputs = [0, 1].map((side) => think(minds[side], bout, side, dt, random, "fight"));
        step(bout, inputs, dt, random);
      }
      wins += bout.winner === "draw" ? 0.5 : (bout.winner === 0) === left ? 1 : 0;
      seconds += bout.time;
      bouts++;
      if (bout.fighters.every((f) => f.health > 0)) timeouts++;
    }
    all += wins / BOUTS;
    return Math.round((wins / BOUTS) * 100);
  });
  console.log(`| ${names[i]} | ${row.join(" | ")} | ${Math.round((all / (names.length - 1)) * 100)} |`);
});
console.log(`\nAverage bout: ${(seconds / bouts).toFixed(0)} s. Decided by the clock: ${((timeouts / bouts) * 100).toFixed(1)}%.`);
