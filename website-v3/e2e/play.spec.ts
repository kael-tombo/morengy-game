import { expect, test, type Page } from "@playwright/test";
import { encodeFighter, starter } from "../lib/fighter-code";
import { encodeRhythm, fromSketch } from "../lib/rhythm-code";

const you = (page: Page) => page.locator(".spar-stage > svg > g").first();
const place = async (page: Page) => Number(/translate\(([-\d.]+)/.exec((await you(page).getAttribute("transform"))!)![1]);

test("the practice ring is played by keyboard, pauses and carries on", async ({ page }) => {
  await page.goto("/ring");
  await expect(page.getByText("Browser sketch — not gameplay")).toBeVisible();
  await page.getByRole("button", { name: "Start the bout" }).click();
  await expect(page.locator(".spar-stage")).toBeFocused();
  const before = await place(page);
  await page.keyboard.down("KeyD");
  await expect.poll(() => place(page)).toBeGreaterThan(before + 10);
  await page.keyboard.up("KeyD");
  await page.keyboard.press("KeyP");
  const carryOn = page.getByRole("button", { name: "Carry on" });
  await expect(carryOn).toBeVisible();
  const clock = await page.locator(".spar-hud time").textContent();
  await page.waitForTimeout(1200);
  await expect(page.locator(".spar-hud time")).toHaveText(clock!);
  await carryOn.click();
  await expect(page.locator(".spar-hud time")).not.toHaveText(clock!);
});

test("a button of the practice ring can be held, even right after the ring had focus", async ({ page }) => {
  await page.goto("/fr/ring");
  await page.getByRole("button", { name: "Commencer le combat" }).click();
  const before = await place(page);
  await page.getByRole("button", { name: "Aller à droite" }).hover();
  await page.mouse.down();
  await expect.poll(() => place(page)).toBeGreaterThan(before + 25);
  await page.mouse.up();
  await expect(page.locator(".spar-stage")).toBeFocused();
});

test("a bout ends with a result and can start again", async ({ page }) => {
  // Standing still against a willing opponent ends by itself; the page clock makes it quick.
  await page.clock.install();
  await page.goto("/ring");
  await page.getByRole("button", { name: "Fighting" }).click();
  await page.getByRole("button", { name: "Start the bout" }).click();
  const again = page.getByRole("button", { name: "Fight again" });
  for (let i = 0; i < 26 && !(await again.isVisible()); i++) await page.clock.runFor(5000);
  await expect(page.getByRole("heading", { level: 3, name: /You won|You lost|A draw/ })).toBeVisible();
  await again.click();
  await expect(again).toBeHidden();
});

test("a fighter is made, shared by link and taken into the ring", async ({ page }) => {
  await page.goto("/fighters");
  await page.getByRole("link", { name: "Make your own fighter" }).click();
  await expect(page).toHaveURL(/\/fighters\/create$/);
  await page.getByRole("slider", { name: "Height" }).fill("190");
  await page.getByRole("button", { name: "Red" }).click();
  // Ten points are left, so a skill cannot climb further than that.
  await page.getByRole("slider", { name: "Power" }).fill("95");
  await expect(page.getByRole("slider", { name: "Power" })).toHaveValue("75");
  await expect(page.getByText("Points left: 0")).toBeVisible();

  const link = await page.getByLabel("Link to share").inputValue();
  const other = await page.context().newPage();
  await other.goto(link);
  await expect(other.getByRole("img", { name: /Drawing of your fighter: 190 cm/ })).toBeVisible();
  await expect(other.getByRole("button", { name: "Red" })).toHaveAttribute("aria-pressed", "true");
  await other.close();

  await page.getByRole("link", { name: "Take it into the ring" }).click();
  await expect(page).toHaveURL(/\/ring#me=1\.190\./);
  await expect(page.locator(".spar-setup select").first()).toHaveValue("own");
  await expect(page.locator(".spar-hud strong").first()).toHaveText("Your fighter");
});

test("links this site could not have made are ignored", async ({ page }) => {
  const strong = encodeFighter({ ...starter, skills: { ...starter.skills, power: 95, speed: 95 } });
  await page.goto(`/ring#me=${strong}`);
  await expect(page.locator(".spar-setup select").first()).not.toHaveValue("own");
  await page.goto("/music/create#r=1.9.500.nonsense");
  await expect(page.getByRole("slider", { name: "Main beats a minute" })).toHaveValue(String(fromSketch(0).tempo));
});

test("a rhythm is made, heard, shared, and gives way to the sketches", async ({ page }) => {
  await page.goto(`/music/create#r=${encodeRhythm({ ...fromSketch(1), tempo: 100 })}`);
  await expect(page.getByRole("slider", { name: "Main beats a minute" })).toHaveValue("100");
  await page.getByRole("button", { name: "Clear all beats" }).click();
  const beat = page.getByRole("button", { name: /^Drum, beat 1:/ });
  await expect(beat).toHaveAccessibleName("Drum, beat 1: silent");
  await beat.click();
  await expect(beat).toHaveAccessibleName("Drum, beat 1: strong");
  await beat.click();
  await expect(beat).toHaveAccessibleName("Drum, beat 1: light");
  await expect(page.getByLabel("Link to share")).toHaveValue(/\/music\/create#r=1\.1\.100\.10{47}$/);

  await page.getByRole("button", { name: "Play your rhythm" }).click();
  await expect(page.locator(".grooves-grid [data-now=true]").first()).toBeAttached();
  await page.getByRole("main").getByRole("link", { name: "Music" }).click();
  await expect(page).toHaveURL(/\/music$/);
  // The visitor's rhythm is still sounding, so the ring offers its own instead of claiming to play.
  await expect(page.getByRole("button", { name: "Stop the music" })).toBeVisible();
  await expect(page.locator(".rhythm")).toHaveAttribute("data-playing", "false");
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await expect(page.locator(".rhythm")).toHaveAttribute("data-playing", "true");
});
