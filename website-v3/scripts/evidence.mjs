// Captures review screenshots and simple load figures from a running build.
// Usage: node scripts/evidence.mjs [baseUrl]
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const base = process.argv[2] ?? "http://localhost:3200";
const only = process.argv[3]; // "shots" or "speed"; both when omitted
const out = new URL("../docs/evidence/", import.meta.url);
await mkdir(out, { recursive: true });
const browser = await chromium.launch();

const shots = [
  ["home", "/", 1440], ["home", "/", 768], ["home", "/", 390],
  ["game", "/game", 1440], ["fighters", "/fighters", 1440], ["fighters", "/fighters", 390],
  ["fighter", "/fighters/nosy-be-champion", 1440], ["arenas", "/arenas", 1440], ["arenas", "/arenas", 390],
  ["arena", "/arenas/androy", 1440], ["legacy", "/legacy", 1440], ["legacy", "/legacy", 390],
  ["register", "/legacy/register", 1440], ["register", "/legacy/register", 390],
  ["contribute", "/legacy/contribute", 1440], ["contribute", "/legacy/contribute", 390],
  ["roadmap", "/roadmap", 1440], ["gallery", "/gallery", 1440], ["contact", "/contact", 390],
  ["home-fr", "/fr", 1440], ["music", "/music", 1440], ["music", "/music", 390],
];
if (only !== "speed") await Promise.all(
  [0, 1, 2, 3].map(async (lane) => {
    for (const [name, path, width] of shots.filter((_, index) => index % 4 === lane)) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
      await page.goto(base + path);
      // Walk the page so lazy images load before the full-page capture.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 700) {
          scrollTo(0, y);
          await new Promise((done) => setTimeout(done, 60));
        }
        scrollTo(0, 0);
        await Promise.all([...document.images].filter((image) => image.checkVisibility()).map((image) => image.decode().catch(() => {})));
      });
      const png = await page.screenshot({ fullPage: true });
      await sharp(png).webp({ quality: 72 }).toFile(fileURLToPath(new URL(`${name}-${width}.webp`, out)));
      await page.close();
    }
  }),
);

// Lab figures: cold cache, 4x slower processor, 1.6 Mbit/s with 150 ms latency. One run at a time.
const rows = [];
for (const path of only === "shots" ? [] : ["/", "/game", "/fighters", "/music", "/legacy", "/legacy/register"]) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true });
  const page = await context.newPage();
  const client = await context.newCDPSession(page);
  await client.send("Network.enable");
  await client.send("Network.emulateNetworkConditions", {
    offline: false, latency: 150, downloadThroughput: 200_000, uploadThroughput: 94_000,
  });
  await client.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  let script = 0;
  let total = 0;
  const kinds = new Map();
  client.on("Network.responseReceived", (event) => kinds.set(event.requestId, event.type));
  client.on("Network.loadingFinished", (event) => {
    total += event.encodedDataLength;
    if (kinds.get(event.requestId) === "Script") script += event.encodedDataLength;
  });
  await page.addInitScript(() => {
    window.lab = { lcp: 0, cls: 0 };
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) window.lab.lcp = entry.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.lab.cls += entry.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto(base + path, { waitUntil: "networkidle" });
  const { lcp, cls } = await page.evaluate(() => window.lab);
  rows.push({ path, lcpMs: Math.round(lcp), cls: Number(cls.toFixed(3)), scriptKB: Math.round(script / 1024), totalKB: Math.round(total / 1024) });
  await context.close();
}
await browser.close();
if (rows.length) {
  await writeFile(new URL("performance.json", out), `${JSON.stringify(rows, null, 2)}\n`);
  console.table(rows);
}
