import { expect, test } from "@playwright/test";

test.describe("quote form", () => {
  test("opens WhatsApp with the prefilled message", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      (window as unknown as { __opened: string[] }).__opened = [];
      window.open = ((url: string) => {
        (window as unknown as { __opened: string[] }).__opened.push(url);
        return { opener: {} } as unknown as Window;
      }) as typeof window.open;
    });
    const form = page.locator("#contato form");
    await form.getByLabel("Seu nome").fill("Maria Souza");
    await form.getByLabel("E-mail ou WhatsApp para resposta").fill("maria@example.com");
    await form.getByLabel("Conte o que você precisa").fill("Preciso de um CRM com agente & relatórios #1");
    await form.getByRole("button", { name: "Enviar pelo WhatsApp" }).click();
    const opened = await page.evaluate(() => (window as unknown as { __opened: string[] }).__opened);
    expect(opened).toHaveLength(1);
    const url = new URL(opened[0]);
    expect(url.origin + url.pathname).toBe("https://wa.me/5573998489747");
    expect(url.searchParams.get("text")).toContain("Preciso de um CRM com agente & relatórios #1");
  });

  test("shows field errors and does not open WhatsApp when invalid", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      (window as unknown as { __opened: string[] }).__opened = [];
      window.open = ((url: string) => {
        (window as unknown as { __opened: string[] }).__opened.push(url);
        return { opener: {} } as unknown as Window;
      }) as typeof window.open;
    });
    const form = page.locator("#contato form");
    await form.getByRole("button", { name: "Enviar pelo WhatsApp" }).click();
    await expect(form.getByText("Informe seu nome (2 a 80 letras).")).toBeVisible();
    await expect(form.getByLabel("Seu nome")).toBeFocused();
    expect(await page.evaluate(() => (window as unknown as { __opened: string[] }).__opened)).toHaveLength(0);
  });

  test("offers an e-mail alternative", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#contato form").getByRole("link", { name: "Enviar por e-mail" })).toHaveAttribute(
      "href",
      /^mailto:tarsiscarvalhobarreto@gmail\.com/,
    );
  });
});
