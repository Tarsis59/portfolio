import { expect, test } from "@playwright/test";

test.describe("shell, locales and SEO", () => {
  test("Portuguese is served at the root", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Társis Barreto");
  });

  test("English is served at /en", async ({ page }) => {
    await page.goto("/en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("link", { name: "Português" })).toBeVisible();
  });

  test("locale switch goes to English and back", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "English", exact: true }).click();
    await expect(page).toHaveURL(/\/en$/);
    await page.getByRole("link", { name: "Português", exact: true }).click();
    await expect(page).toHaveURL(/:\d+\/$/);
  });

  test("declares hreflang alternates and Person JSON-LD", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(1);
    await expect(page.locator('link[rel="alternate"][hreflang="pt-BR"]')).toHaveCount(1);
    const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(ld).toContain('"@type":"Person"');
  });

  test("sitemap lists both locales and both CV pages", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const path of ["/</loc>", "/en</loc>", "/cv</loc>", "/en/cv</loc>"]) {
      expect(xml).toContain(path);
    }
  });

  test("robots.txt points to the sitemap", async ({ request }) => {
    const txt = await (await request.get("/robots.txt")).text();
    expect(txt).toContain("Sitemap:");
  });

  test("skip link targets the main content", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Pular para o conteúdo" })).toBeFocused();
  });
});
