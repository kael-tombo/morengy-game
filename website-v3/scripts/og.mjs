// Renders public/og.jpg from a running build, with the concept label inside the image.
import { chromium } from "@playwright/test";
import { fileURLToPath } from "node:url";

const base = process.argv[2] ?? "http://localhost:3200";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
await page.goto(base);
await page.evaluate(async () => {
  const image = document.querySelector(".hero img");
  image.sizes = "1200px";
  await image.decode();
  const stage = document.querySelector(".hero .concept");
  const mark = document.querySelector(".brand .wordmark");
  mark.style.cssText = "position:absolute;left:56px;bottom:36px;font-size:112px;color:#e9dfca";
  const shade = document.createElement("div");
  shade.style.cssText = "position:absolute;inset:auto 0 0;height:190px;background:#141a17";
  const box = document.createElement("div");
  box.style.cssText = "position:relative;width:1200px;height:630px;overflow:hidden;background:#141a17";
  stage.style.cssText = "width:1200px";
  stage.querySelector("figcaption").style.cssText = "bottom:auto;top:16px;font-size:24px";
  box.append(stage, shade, mark);
  document.body.replaceChildren(box);
});
await page.screenshot({ path: fileURLToPath(new URL("../public/og.jpg", import.meta.url)), type: "jpeg", quality: 82 });
await browser.close();
