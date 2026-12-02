import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const path of ["/", "/en", "/cv"]) {
  test(`no serious accessibility violations on ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    const result = await new AxeBuilder({ page }).analyze();
    const serious = result.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });
}

for (const path of ["/", "/en"]) {
  test(`no-horizontal-overflow at 360px on ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  });
}

test("keyboard reaches both doors, the chat demo and the form with visible focus", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const reached: string[] = [];
  for (let i = 0; i < 80; i++) {
    await page.keyboard.press("Tab");
    const info = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el) return null;
      const style = getComputedStyle(el);
      return { text: (el.textContent || el.getAttribute("aria-label") || el.id || "").trim(), outline: style.outlineStyle };
    });
    if (!info) continue;
    for (const target of ["Tenho uma vaga", "Quero um sistema", "Quero agendar uma avaliação", "orc-name"]) {
      if ((info.text.startsWith(target) || info.text === target) && !reached.includes(target)) {
        expect(info.outline, `focus ring on ${target}`).not.toBe("none");
        reached.push(target);
      }
    }
  }
  expect(reached).toEqual(["Tenho uma vaga", "Quero um sistema", "Quero agendar uma avaliação", "orc-name"]);
});

test("reduced motion shows the experience text without animations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#experiencia");
  await expect(page.locator("#experiencia [data-company]").first()).toBeVisible();
});
