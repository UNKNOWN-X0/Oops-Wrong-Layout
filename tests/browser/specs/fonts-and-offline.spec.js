// Bundled fonts (#3, #19, #20): no request ever leaves the site, and each script's
// file loads only when that script is on screen. Offline (#6): installable,
// and both pages load and convert with the network off.
import { test, expect } from "@playwright/test";
import { paste, result, pickers, watchErrors } from "./helpers.js";

const site = "http://127.0.0.1:8798";

test("no request leaves the site, and script fonts load only when needed", { tag: "@desktop-only" }, async ({ page }) => {
  const outside = [];
  const fonts = new Set();
  page.on("request", (r) => {
    if (!r.url().startsWith(site) && !r.url().startsWith("data:")) outside.push(r.url());
    if (r.url().endsWith(".woff2")) fonts.add(r.url().split("/").pop());
  });
  await page.goto("/index.html?from=us&to=thai", { waitUntil: "networkidle" });
  expect([...fonts].filter((f) => /jp|sc|kr/.test(f))).toEqual([]); // no CJK on Layout Fix

  await page.goto("/romaji.html");
  await paste(page, "#romajiInput", "kitte");
  expect(fonts.has("noto-sans-jp.woff2")).toBe(true);
  expect(fonts.has("noto-sans-sc.woff2")).toBe(true); // the notes' Chinese example
  expect(fonts.has("noto-sans-jp-kanji.woff2")).toBe(false); // kana-only page: no kanji file

  await paste(page, "#romajiInput", "日本語 desu");
  const kanjiFace = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].some((f) => f.status === "loaded" && f.unicodeRange.toUpperCase().includes("4E00"));
  });
  expect(kanjiFace).toBe(true);
  expect(outside).toEqual([]);
});

test("installable, then both pages load and convert offline", { tag: "@desktop-only" }, async ({ page, context, browserName }) => {
  const errors = watchErrors(page);
  await page.goto("/index.html");
  expect(await page.evaluate(async () => !!(await navigator.serviceWorker.ready).active)).toBe(true);
  await page.waitForLoadState("networkidle"); // the worker has cached every file
  if (browserName === "chromium") {
    const cdp = await context.newCDPSession(page);
    const { installabilityErrors } = await cdp.send("Page.getInstallabilityErrors");
    expect(installabilityErrors.map((e) => e.errorId)).toEqual([]);
  }
  await context.setOffline(true);
  for (const url of ["/index.html?from=us&to=thai", "/romaji.html", "/", "/index.html"]) {
    await page.goto(url);
    expect((await page.title()).length).toBeGreaterThan(0);
  }
  await page.goto("/index.html?from=us&to=thai");
  await paste(page, "#input", "l;ylfu");
  expect(await result(page)).toBe("สวัสดี");
  expect(await pickers(page)).toEqual(["us", "thai"]);
  await context.setOffline(false);
  expect(errors).toEqual([]);
});

test("the footer shows the release version on both pages", { tag: "@desktop-only" }, async ({ page }) => {
  for (const url of ["/index.html", "/romaji.html"]) {
    await page.goto(url);
    await expect(page.locator(".credit .version")).toHaveText(/^v\d+\.\d+\.\d+$/);
    expect(await page.locator(".credit .version").textContent()).toBe(`v${await page.evaluate(() => VERSION)}`);
  }
});
