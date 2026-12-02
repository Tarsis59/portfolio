import { expect, test } from "@playwright/test";

test.describe("CV pages", () => {
  test("Portuguese CV has two A4 sheets with contact, jobs and degree", async ({ page }) => {
    await page.goto("/cv");
    await expect(page.locator(".cv-page")).toHaveCount(2);
    const text = await page.locator("body").innerText();
    for (const s of ["Társis Carvalho Barreto", "tarsiscarvalhobarreto@gmail.com", "(73) 99848-9747", "Ciência da Computação"]) {
      expect(text).toContain(s);
    }
    for (const c of ["Nogma", "WiseChats", "CroSoften", "CEPEDI", "UESC"]) expect(text).toContain(c);
  });

  test("English CV is in English", async ({ page }) => {
    await page.goto("/en/cv");
    await expect(page.locator(".cv-page")).toHaveCount(2);
    expect(await page.locator("body").innerText()).toContain("Computer Science");
  });

  test("the published PDFs are served", async ({ request }) => {
    for (const f of ["/Tarsis-Barreto-Curriculo.pdf", "/Tarsis-Barreto-Resume.pdf"]) {
      const res = await request.get(f);
      expect(res.status()).toBe(200);
      expect(res.headers()["content-type"]).toContain("pdf");
    }
  });
});
