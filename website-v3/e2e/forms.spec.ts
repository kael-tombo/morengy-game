import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { formsOpen } from "./paths";

test.describe("without a form store", () => {
  test("pages say so, show no form and the API refuses", async ({ page, request, baseURL }) => {
    for (const [path, heading] of [
      ["/waitlist", "The waitlist is not open yet"],
      ["/contact", "Private messages are not open yet"],
      ["/legacy/contribute", "Contributions are not open yet"],
    ]) {
      await page.goto(path!);
      await expect(page.getByRole("heading", { name: heading! })).toBeVisible();
      await expect(page.locator("main form")).toHaveCount(0);
    }
    for (const path of ["/api/waitlist", "/api/contact", "/api/contribute"]) {
      const response = await request.post(path, { headers: { origin: baseURL! }, data: {} });
      expect(response.status(), path).toBe(503);
    }
  });
});

test.describe("with the test store", () => {
  // Each test sends its own address so the rate limiter does not mix them up.
  const as = (address: string) => ({ extraHTTPHeaders: { "x-forwarded-for": address } });

  test.describe(() => {
    test.use({ baseURL: formsOpen, ...as("10.0.0.1") });
    test("waitlist asks for consent, then accepts", async ({ page }) => {
      await page.goto("/waitlist");
      const consent = page.getByRole("checkbox");
      await expect(consent).not.toBeChecked();
      await page.getByLabel("Email", { exact: true }).fill("tester@example.com");
      await page.getByRole("button", { name: "Join the waitlist" }).click();
      await expect(page.getByText("Tick the box")).toBeVisible();
      await expect(consent).toBeFocused();
      await consent.check();
      await page.getByRole("button", { name: "Join the waitlist" }).click();
      await expect(page.getByRole("heading", { name: "Your address is saved." })).toBeVisible();
    });
  });

  test.describe(() => {
    test.use({ baseURL: formsOpen, ...as("10.0.0.2") });
    test("contact keeps the text after a failure, then gives a reference", async ({ page }) => {
      await page.goto("/fr/contact");
      await page.getByLabel("Nom", { exact: true }).fill("Testeur Été");
      await page.getByLabel("E-mail").fill("tester@example.com");
      await page.getByRole("textbox", { name: "Message" }).fill("Message synthétique pour les tests.");
      await page.route("**/api/contact", (route) => route.fulfill({ status: 503, json: { error: "unavailable" } }));
      await page.getByRole("button", { name: "Envoyer le message" }).click();
      await expect(page.getByRole("alert").filter({ hasText: "Rien n’a été envoyé" })).toBeVisible();
      await expect(page.getByRole("textbox", { name: "Message" })).toHaveValue("Message synthétique pour les tests.");
      await page.unroute("**/api/contact");
      await page.getByRole("button", { name: "Envoyer le message" }).click();
      await expect(page.locator(".form-done code")).toHaveText(/^[0-9a-f]{8}$/);
    });
  });

  test.describe(() => {
    test.use({ baseURL: formsOpen, ...as("10.0.0.3") });
    test("contact points to the first invalid field", async ({ page }) => {
      await page.goto("/contact");
      await page.getByRole("button", { name: "Send message" }).click();
      await expect(page.getByLabel("Name", { exact: true })).toBeFocused();
      await expect(page.locator(".field-error")).toHaveCount(3);
    });
  });

  test.describe(() => {
    test.use({ baseURL: formsOpen, ...as("10.0.0.4") });
    test("a story lead is checked, stored and never shown or opened", async ({ page }) => {
      const outside: string[] = [];
      page.on("request", (request) => {
        if (new URL(request.url()).hostname !== "localhost") outside.push(request.url());
      });
      await page.goto("/legacy/contribute");
      const link = page.getByLabel("Facebook or YouTube link");
      const send = page.getByRole("button", { name: "Send for review" });
      await send.click();
      await expect(page.locator(".field-error")).toHaveCount(2);
      await expect(page.getByLabel("What does it show")).toBeFocused();

      await link.fill("https://facebook.com.evil.example/video");
      await page.getByRole("checkbox").check();
      await send.click();
      await expect(page.getByText("Paste a link to one post")).toBeVisible();
      await expect(link).toBeFocused();

      await link.fill("www.facebook.com/synthetic-page/videos/1234/?fbclid=secret");
      await page.getByLabel("Region").selectOption("diana");
      await page.getByLabel("Fighter or event name").fill("Synthetic Fighter Zzyzx");
      await send.click();
      await expect(page.getByRole("heading", { name: "Received for review." })).toBeVisible();
      await expect(page.locator(".form-done code")).toHaveText(/^[0-9a-f]{8}$/);
      expect(outside).toEqual([]);

      for (const path of ["/legacy", "/legacy/register?q=zzyzx", "/legacy/contribute", "/sitemap.xml"]) {
        const body = await (await page.request.get(path)).text();
        expect(body, path).not.toContain("Synthetic Fighter");
      }
      expect((await page.request.get("/api/contribute")).status()).toBe(405);
    });
  });

  test("open forms with errors showing have no accessibility violations", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const path of ["/legacy/contribute", "/contact", "/fr/waitlist"]) {
      await page.goto(formsOpen + path);
      await page.locator("main form button[type=submit]").click();
      await expect(page.locator(".field-error").first()).toBeVisible();
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      expect(violations.map((violation) => violation.id), path).toEqual([]);
    }
  });
});
