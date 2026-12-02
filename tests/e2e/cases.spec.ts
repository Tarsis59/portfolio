import { expect, test } from "@playwright/test";

test.describe("case studies and projects", () => {
  test("lists five cases with results", async ({ page }) => {
    await page.goto("/");
    const cases = page.locator("#casos article");
    await expect(cases).toHaveCount(5);
    for (let i = 0; i < 5; i++) {
      await expect(cases.nth(i).locator("[data-result]").first()).toBeVisible();
    }
  });

  test("the sports-network CRM is credited as team work", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#caso-crm-rede-esportiva")).toContainText("Projeto em equipe · Nogma");
    await page.goto("/en");
    await expect(page.locator("#caso-crm-rede-esportiva")).toContainText("Team project · Nogma");
  });

  test("diagram steps assemble while scrolling", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const steps = page.locator("#caso-crm-rede-clinicas [data-step]");
    await expect(steps.first()).toHaveAttribute("data-visible", /true|false/);
    for (let y = 0; y < 14; y++) {
      await page.mouse.wheel(0, 500);
      await page.waitForTimeout(120);
    }
    await page.locator("#caso-gestao-obras").scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    const count = await steps.count();
    for (let i = 0; i < count; i++) await expect(steps.nth(i)).toHaveAttribute("data-visible", "true");
  });

  test("reduced motion shows every diagram step without scrolling", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const steps = page.locator("#casos [data-step]");
    const count = await steps.count();
    expect(count).toBeGreaterThan(15);
    for (let i = 0; i < count; i++) await expect(steps.nth(i)).toHaveAttribute("data-visible", "true");
  });

  test("private projects show a note and no code link; public ones link to GitHub", async ({ page }) => {
    await page.goto("/");
    const aposta = page.locator("#projeto-aposta-site");
    await expect(aposta).toContainText("Código privado");
    await expect(aposta.locator('a[href*="github.com"]')).toHaveCount(0);
    await expect(page.locator("#projeto-chat-interview a[href*='github.com']")).toHaveCount(0);
    await expect(page.locator("#projeto-raio-x-2026 a[href='https://github.com/Tarsis59/raio-x-2026']")).toHaveCount(1);
  });
});
