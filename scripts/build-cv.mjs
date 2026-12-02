// Prints /cv and /en/cv to PDF with headless Chrome. Run after `npm run build`.
import { spawn, execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const PORT = 4321;
const base = `http://localhost:${PORT}`;
const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) throw new Error("Chrome not found; set CHROME_PATH");
if (!existsSync(".next/BUILD_ID")) throw new Error("Run `npm run build` first");

const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], { stdio: "ignore" });
try {
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(`${base}/cv`)).ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  for (const [path, file] of [
    ["/cv", "public/Tarsis-Barreto-Curriculo.pdf"],
    ["/en/cv", "public/Tarsis-Barreto-Resume.pdf"],
  ]) {
    execFileSync(chrome, [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--virtual-time-budget=8000",
      `--print-to-pdf=${resolve(file)}`,
      `${base}${path}`,
    ], { stdio: "ignore" });
    console.log(`wrote ${file}`);
  }
} finally {
  server.kill();
}
