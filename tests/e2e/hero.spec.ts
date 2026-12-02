import { expect, test } from "@playwright/test";

test.describe("hero", () => {
  test("shows the name, both doors and WhatsApp", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator("#inicio");
    await expect(hero.getByRole("heading", { level: 1 })).toContainText("Társis Barreto");
    await expect(hero.getByRole("link", { name: "Tenho uma vaga" })).toHaveAttribute("href", "#experiencia");
    await expect(hero.getByRole("link", { name: "Quero um sistema" })).toHaveAttribute("href", "#casos");
    await expect(hero.getByRole("link", { name: /WhatsApp/ })).toHaveAttribute(
      "href",
      "https://wa.me/5573998489747",
    );
  });

  test("English hero uses English labels", async ({ page }) => {
    await page.goto("/en");
    const hero = page.locator("#inicio");
    await expect(hero.getByRole("link", { name: "I'm hiring" })).toBeVisible();
    await expect(hero.getByRole("link", { name: "I need a system" })).toBeVisible();
  });

  test("hero shows fallback when reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator("#inicio img[alt*='Constelação']")).toBeVisible();
    await page.waitForTimeout(1500);
    await expect(page.locator("#inicio canvas")).toHaveCount(0);
  });

  test("renders the 3D canvas with normal motion", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#inicio canvas")).toHaveCount(1, { timeout: 10_000 });
  });

  test("doors stay above the fold on a 360px phone", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto("/");
    const box = await page.locator("#inicio").getByRole("link", { name: "Quero um sistema" }).boundingBox();
    expect(box).not.toBeNull();
    expect(box!.y + box!.height).toBeLessThanOrEqual(740);
  });
});
