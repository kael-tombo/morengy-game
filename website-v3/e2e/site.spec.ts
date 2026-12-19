import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { everyPath, templates } from "./paths";

test("every path answers and every internal link leads somewhere", async ({ request }) => {
  const seen = new Set<string>();
  const queue = [...everyPath];
  while (queue.length) {
    const batch = queue.splice(0, 8).filter((path) => !seen.has(path));
    batch.forEach((path) => seen.add(path));
    await Promise.all(
      batch.map(async (path) => {
        const response = await request.get(path);
        expect(response.status(), path).toBe(200);
        const html = await response.text();
        expect(html, path).toContain(`<html lang="${path.startsWith("/fr") ? "fr" : "en"}"`);
        for (const [, link] of html.matchAll(/<a[^>]+href="(\/[^"#]*)/g)) {
          const clean = link!.replaceAll("&amp;", "&");
          if (!seen.has(clean)) queue.push(clean);
        }
      }),
    );
  }
  expect(seen.size).toBeGreaterThanOrEqual(everyPath.length);
});

test("unknown addresses are real 404s in both languages", async ({ page }) => {
  for (const [path, heading] of [
    ["/nope", "Out of the ring"],
    ["/fr/nope/deeper", "Hors du cercle"],
    ["/fighters/nobody", "Out of the ring"],
    ["/arenas/nowhere", "Out of the ring"],
    ["/legacy/anyone", "Out of the ring"],
    ["/news/nothing", "Out of the ring"],
  ]) {
    const response = await page.goto(path!);
    expect(response?.status(), path).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading!);
  }
});

test("the preview is not indexable and carries safety headers", async ({ request }) => {
  const response = await request.get("/");
  const headers = response.headers();
  expect(headers["x-robots-tag"]).toContain("noindex");
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-powered-by"]).toBeUndefined();
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap.match(/\/legacy\/[^<]+/g)).toEqual([
    "/legacy/register", "/legacy/contribute", "/legacy/register", "/legacy/contribute",
  ]);
});

test("the register lists, searches and filters real fighters, each with a source", async ({ page }) => {
  await page.goto("/fighters");
  await page.getByRole("main").getByRole("link", { name: "Open the register" }).click();
  await expect(page).toHaveURL(/\/legacy\/register$/);
  const rows = page.locator(".register-group li");
  await expect(rows.first()).toBeVisible();
  const count = await rows.count();
  expect(count).toBeGreaterThan(30);
  await expect(rows.locator("a[href^='http']")).toHaveCount(count);
  await expect(page.locator(".register-group img")).toHaveCount(0);

  await page.getByLabel("Search").fill("boite noire");
  await page.getByRole("button", { name: "Show results" }).click();
  await expect(page).toHaveURL(/q=boite/);
  await expect(page.getByRole("status")).toContainText(`3 of ${count} fighters`);
  await page.getByRole("link", { name: "Clear filters" }).click();
  await expect(rows).toHaveCount(count);

  await page.goto("/legacy");
  await page.getByRole("link", { name: /Retired$/ }).click();
  await expect(page).toHaveURL(/activity=retired$/);
  await expect(page.getByRole("heading", { level: 2, name: /^Active/ })).toHaveCount(0);
  await expect(rows).toHaveCount(1);
});

test("the register offers private corrections only when the form is open", async ({ page }) => {
  await page.goto("/legacy/register");
  await expect(page.getByRole("link", { name: /correction or removal/ })).toHaveCount(0);
  await page.goto("http://localhost:3201/legacy/register");
  await expect(page.getByRole("link", { name: /correction or removal/ })).toBeVisible();
});

test("/en redirects to the single canonical address", async ({ request }) => {
  const response = await request.get("/en/fighters?q=nord", { maxRedirects: 0 });
  expect(response.status()).toBe(308);
  expect(response.headers().location).toMatch(/\/fighters\?q=nord$/);
});

test("canonical and language links match", async ({ page }) => {
  await page.goto("/fr/arenas/androy");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/fr\/arenas\/androy$/);
  await expect(page.locator('link[hreflang="en"]')).toHaveAttribute("href", /[^r]\/arenas\/androy$/);
});

test("no page offers a download, store or trailer", async ({ request }) => {
  for (const path of ["/", "/game", "/roadmap", "/gallery"]) {
    const html = await (await request.get(path)).text();
    expect(html, path).not.toMatch(/store\.steampowered|play\.google|apps\.apple|store\.playstation|youtube|<video/i);
  }
});

test("the language switch keeps the page", async ({ page }) => {
  await page.goto("/fighters/diego-warrior");
  await page.locator(".site-nav").getByRole("link", { name: "Français" }).click();
  await expect(page).toHaveURL(/\/fr\/fighters\/diego-warrior$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Guerrier de Diego");
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
});

test("fighter filters live in the address", async ({ page }) => {
  await page.goto("/fr/fighters");
  await page.getByLabel("Rechercher").fill("VETERAN");
  await page.getByRole("button", { name: "Afficher" }).click();
  await expect(page).toHaveURL(/q=VETERAN/);
  await expect(page.locator(".fighter-row li")).toHaveCount(1);
  await expect(page.getByText("1 combattant sur 4")).toBeVisible();
  await page.goBack();
  await expect(page.locator(".fighter-row li")).toHaveCount(4);

  await page.goto("/fighters?style=endurance");
  await expect(page.getByText("No fighter matches these filters.")).toBeVisible();
  await page.getByRole("link", { name: "Clear filters" }).click();
  await expect(page.locator(".fighter-row li")).toHaveCount(4);

  await page.goto("/fighters?style=%3Cscript%3E&status=nonsense");
  await expect(page.locator(".fighter-row li")).toHaveCount(4);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("content and filters still work", async ({ page }) => {
    await page.goto("/fighters");
    await page.getByLabel("Search").fill("nosy");
    await page.getByRole("button", { name: "Show results" }).click();
    await expect(page.locator(".fighter-row li")).toHaveCount(1);
    await page.goto("/");
    await expect(page.locator(".combat-phases p")).toHaveCount(6);
  });
});

test("the combat ring responds to keyboard and pointer", async ({ page }) => {
  await page.goto("/");
  const engage = page.getByRole("button", { name: "Engage" });
  const before = await page.locator(".fighter-you").getAttribute("style");
  await engage.focus();
  await page.keyboard.press("Enter");
  await expect(engage).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Observe" })).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator(".fighter-you")).not.toHaveAttribute("style", before!);
});

test("the combat loop plays once round and rests", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  await page.getByRole("button", { name: "Play the six moments" }).click();
  await expect(page.locator(".combat-stage").getByRole("button", { name: "Stop" })).toBeVisible();
  for (let i = 0; i < 6; i++) await page.clock.runFor(1600);
  await expect(page.getByRole("button", { name: "Recover" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Play the six moments" })).toBeVisible();
});

test("the explorer changes fighter, pose and comparison", async ({ page }) => {
  await page.goto("/fighters");
  const lab = page.locator(".lab");
  await expect(lab.getByRole("img", { name: /Diego Warrior: 174 cm, 69 kg/ })).toBeVisible();
  await lab.getByRole("button", { name: /Mahajanga Veteran/ }).click();
  await expect(lab.getByRole("heading", { level: 3 })).toHaveText("Mahajanga Veteran");
  await expect(lab.getByText("not set")).toBeVisible();
  const measure = await lab.locator(".body-skin").first().getAttribute("d");
  await lab.getByRole("button", { name: "Strike" }).click();
  await expect(lab.locator(".body-skin").first()).not.toHaveAttribute("d", measure!);
  await lab.getByLabel("Compare with").selectOption({ label: "Nosy Be Champion" });
  await expect(lab.getByText("Outline and second number: Nosy Be Champion")).toBeVisible();
  await expect(lab.locator(".body-outline")).toHaveCount(1);
  // Choosing the compared fighter ends the comparison instead of comparing someone with themselves.
  await lab.getByRole("button", { name: /Nosy Be Champion/ }).click();
  await expect(lab.locator(".body-outline")).toHaveCount(0);
});

test("the poster names every registered fighter and leads to the source", async ({ page }) => {
  await page.goto("/fighters");
  await expect(page.locator(".poster section li")).toHaveCount(37);
  await page.locator(".poster").getByRole("link", { name: "Zamany" }).click();
  await expect(page).toHaveURL(/register\?q=Zamany/);
  await expect(page.locator(".register-group li")).toHaveCount(1);
});

test("sound starts only on request, follows the visitor and stops anywhere", async ({ page }) => {
  await page.goto("/music");
  const dock = page.getByRole("button", { name: "Stop the music" });
  await expect(dock).toBeHidden();
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await expect(page.locator(".rhythm-beat[data-now=true]").first()).toBeAttached();
  const drum = page.getByRole("button", { name: "Drum" });
  await drum.click();
  await expect(drum).toHaveAttribute("aria-pressed", "false");
  await page.getByRole("button", { name: /Sofia River/ }).click();
  await page.locator(".site-nav").getByRole("link", { name: "Arenas" }).click();
  await expect(page).toHaveURL(/\/arenas$/);
  await dock.click();
  await expect(dock).toBeHidden();
  await page.goBack();
  await expect(page.getByRole("button", { name: "Play", exact: true })).toBeVisible();
});

test("the mobile menu holds focus, closes with Escape and returns focus", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/");
  const button = page.getByRole("button", { name: "Menu" });
  await button.click();
  const menu = page.getByRole("dialog");
  await expect(menu).toBeVisible();
  for (let i = 0; i < 20; i++) {
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => {
      const at = document.activeElement;
      return at === document.body || !!at?.closest("dialog");
    })).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(button).toBeFocused();
  await button.click();
  await menu.getByRole("link", { name: "Arenas" }).click();
  await expect(page).toHaveURL(/\/arenas$/);
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("gallery filter, empty state and enlarged image", async ({ page }) => {
  await page.goto("/gallery");
  const open = page.getByRole("button", { name: /Enlarge.*Southern arena/ });
  await open.click();
  await expect(page.getByRole("dialog", { name: "Southern arena" })).toContainText("not gameplay");
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await page.getByRole("link", { name: /Screenshots/ }).click();
  await expect(page.getByText("Nothing here yet.")).toBeVisible();
});

test("the skip link is the first stop and works", async ({ page }) => {
  await page.goto("/about");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});

async function overflow(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
}

for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  test(`layout at ${width}px: no sideways scroll, errors or lost images`, async ({ page }) => {
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error" && !message.text().includes("404")) problems.push(message.text());
    });
    await page.setViewportSize({ width, height: 900 });
    for (const path of [...templates, "/fr", "/fr/game", "/fr/legacy", "/fr/fighters/antananarivo-technician"]) {
      await page.goto(path);
      expect(await overflow(page), path).toBeLessThanOrEqual(0);
    }
    expect(problems).toEqual([]);
  });
}

for (const [name, width] of [["desktop", 1440], ["mobile", 390]] as const) {
  for (const part of [0, 1, 2]) {
    test(`no accessibility violations, ${name}, part ${part + 1}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width, height: 900 });
      for (const path of [...templates, "/fr"].filter((_, index) => index % 3 === part)) {
        await page.goto(path);
        const { violations } = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
          .analyze();
        expect(violations.map((v) => `${path} ${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
      }
    });
  }
}

test("reduced motion stops animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test("the header stays in reach and never covers a heading", async ({ page }) => {
  await page.goto("/game");
  await page.locator(".anchors a").last().click();
  const header = page.locator(".site-header");
  await expect(header).toBeInViewport();
  await expect.poll(async () => {
    const bar = (await header.boundingBox())!;
    const title = (await page.locator(new URL(page.url()).hash).locator("h2").first().boundingBox())!;
    return title.y >= bar.y + bar.height && title.y < 900;
  }).toBe(true);
});

test("main pages lead to the next one, in both languages", async ({ page }) => {
  for (const [start, name, end] of [
    ["/game", "Next", "/fighters"],
    ["/fr/legacy", "À suivre", "/fr/news"],
  ] as const) {
    await page.goto(start);
    await page.getByRole("navigation", { name, exact: true }).getByRole("link").click();
    await expect(page).toHaveURL(new RegExp(`${end}$`));
  }
  await page.goto("/contact");
  await expect(page.locator(".next-up")).toHaveCount(0);
});

test("the logo files and icons are served", async ({ page, request }) => {
  await page.goto("/");
  const icons = await page.locator('link[rel*="icon"]').evaluateAll((links) => links.map((link) => (link as HTMLLinkElement).href));
  expect(icons.length).toBeGreaterThanOrEqual(2);
  for (const url of [...icons, "/brand/moraingy-on-dark.svg", "/brand/moraingy-one-colour.svg", "/og.jpg"]) {
    expect((await request.get(url)).status(), url).toBe(200);
  }
});
