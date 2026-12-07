// Renders the share preview cards (og:image) from assets/og/card.html.
// Run from tests/browser after changing the card: node render-cards.mjs
// Starts its own static server, so nothing else needs to be running.
import { chromium } from "@playwright/test";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const server = spawn("node", [path.join(root, "tests/browser/serve.mjs")], { stdio: "ignore", env: { ...process.env, PORT: "8797" } });
await new Promise((resolve) => setTimeout(resolve, 800));

try {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const card of ["fix", "kana"]) {
    await page.goto(`http://127.0.0.1:8797/assets/og/card.html?page=${card}`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(root, `assets/og-${card}.png`) });
    console.log(`assets/og-${card}.png`);
  }
  await browser.close();
} finally {
  server.kill();
}
