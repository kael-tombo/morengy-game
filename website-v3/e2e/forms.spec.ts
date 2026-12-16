import { expect, test } from "@playwright/test";
import { formsOpen } from "./paths";

test.describe("without a form store", () => {
  test("pages say so, show no form and the API refuses", async ({ page, request, baseURL }) => {
    for (const [path, heading] of [
      ["/waitlist", "The waitlist is not open yet"],
      ["/contact", "Private messages are not open yet"],
    ]) {
      await page.goto(path!);
      await expect(page.getByRole("heading", { name: heading! })).toBeVisible();
      await expect(page.locator("main form")).toHaveCount(0);
    }
    const response = await request.post("/api/waitlist", { headers: { origin: baseURL! }, data: {} });
    expect(response.status()).toBe(503);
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
});
