// Renders public/og.jpg, the link preview, from the concept art and the logo file.
// The concept label is part of the picture, so it cannot be lost when the link is shared.
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const root = new URL("../", import.meta.url);
const data = async (file, type) => `data:${type};base64,${(await readFile(new URL(file, root))).toString("base64")}`;
const [art, logo, font] = await Promise.all([
  data("public/art/coastal-combat.webp", "image/webp"),
  data("public/brand/moraingy-on-dark.svg", "image/svg+xml"),
  data("app/fonts/alegreya-sans-latin-500-normal.woff2", "font/woff2"),
]);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<style>
  @font-face { font-family: text; src: url(${font}) }
  body { margin: 0; height: 630px; background: #141a17; color: #e9dfca; font: 26px/1.3 text; overflow: hidden; position: relative }
  .art { width: 1200px }
  .ground { position: absolute; inset: 414px 0 0; background: #141a17 }
  .logo { position: absolute; left: 56px; bottom: 40px; height: 150px }
  p { position: absolute; margin: 0 }
  .label { top: 16px; right: 0; padding: 3px 11px 5px; background: #141a17 }
  .line { right: 56px; bottom: 40px; text-align: right }
</style>
<img class="art" src="${art}"><div class="ground"></div><p class="label">Concept art — not gameplay</p>
<img class="logo" src="${logo}"><p class="line">An original fighting game<br>in development</p>`);
await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((image) => image.decode())]));
await page.screenshot({ path: fileURLToPath(new URL("public/og.jpg", root)), type: "jpeg", quality: 84 });
await browser.close();
