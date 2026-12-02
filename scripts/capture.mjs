// Dev utility: starts the production server, captures review screenshots and the
// hero fallback poster (3D scene only, text hidden). Usage: node scripts/capture.mjs [path...]
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";

const PORT = 4318;
const base = `http://localhost:${PORT}`;
const paths = process.argv.slice(2).length ? process.argv.slice(2) : ["/"];
mkdirSync(".impeccable/review", { recursive: true });

const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], {
  stdio: "ignore",
});
const wait = async () => {
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(base)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("server did not start");
};

try {
  await wait();
  const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  for (const path of paths) {
    const slug = path === "/" ? "home" : path.replace(/\W+/g, "-").replace(/^-|-$/g, "");
    for (const [name, viewport] of [
      ["desktop", { width: 1440, height: 900 }],
      ["mobile", { width: 390, height: 844 }],
    ]) {
      const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
      await page.goto(base + path, { waitUntil: "networkidle" });
      await page.waitForTimeout(2500);
      await page.screenshot({ path: `.impeccable/review/${slug}-${name}.png` });
      await page.screenshot({ path: `.impeccable/review/${slug}-${name}-full.png`, fullPage: true });
      if (path === "/" && name === "desktop") {
        await page.addStyleTag({
          content: "header,[role=status],#inicio>div:not(.absolute),#inicio h1,#inicio p,#inicio a{visibility:hidden!important}",
        });
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(600);
        await page.locator("#inicio").screenshot({ path: "public/hero-fallback.png" });
      }
      await page.close();
    }
  }
  // Mobile poster: the live scene only runs on wide fine-pointer screens, so the
  // capture pretends the media query matches to render the narrow layout at phone size.
  if (paths.includes("/")) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
    await ctx.addInitScript(() => {
      const real = window.matchMedia.bind(window);
      window.matchMedia = (q) =>
        q.includes("pointer: fine") ? { ...real(q), matches: true, media: q } : real(q);
    });
    const page = await ctx.newPage();
    await page.goto(base + "/", { waitUntil: "networkidle" });
    await page.waitForTimeout(3000);
    await page.addStyleTag({
      content: "header,[role=status],#inicio>div:not(.absolute),#inicio h1,#inicio p,#inicio a{visibility:hidden!important}",
    });
    await page.waitForTimeout(600);
    await page.locator("#inicio").screenshot({ path: "public/hero-fallback-mobile.png" });
    // Agent panel evidence: scroll the demo into view and let the first script play.
    await ctx.close();
    const desk = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await desk.goto(base + "/", { waitUntil: "networkidle" });
    await desk.locator("#agente").scrollIntoViewIfNeeded();
    await desk.waitForTimeout(9000);
    await desk.locator("#agente").screenshot({ path: ".impeccable/review/agent-desktop.png" });
    await desk.close();
  }
  await browser.close();
  console.log("captures written to .impeccable/review/");
} finally {
  server.kill();
}
