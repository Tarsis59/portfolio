import { expect, test } from "@playwright/test";

test.describe("experience, stack and foundations", () => {
  test("lists the five jobs in order", async ({ page }) => {
    await page.goto("/");
    const companies = page.locator("#experiencia [data-company]");
    await expect(companies).toHaveText(["Nogma", "WiseChats", "CroSoften", "CEPEDI", "UESC"]);
  });

  test("offers the CV download in each language", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#experiencia").getByRole("link", { name: "Baixar currículo (PDF)" })).toHaveAttribute(
      "href",
      "/Tarsis-Barreto-Curriculo.pdf",
    );
    await page.goto("/en");
    await expect(page.locator("#experiencia").getByRole("link", { name: "Download résumé (PDF)" })).toHaveAttribute(
      "href",
      "/Tarsis-Barreto-Resume.pdf",
    );
  });

  test("shows the six stack areas", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#stack h3")).toHaveCount(6);
  });

  test("links the distributed-systems repositories", async ({ page }) => {
    await page.goto("/");
    for (const repo of ["berkeley-mpi", "quoridor-rmi", "memory-game-multiplayer"]) {
      await expect(page.locator(`#fundamentos a[href="https://github.com/Tarsis59/${repo}"]`)).toHaveCount(1);
    }
  });
});
