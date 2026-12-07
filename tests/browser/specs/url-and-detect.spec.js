// The layout pair in the URL (#5), Auto-detect (script, Latin letter pairs, #29)
// and Mixed text (#12).
import { test, expect } from "@playwright/test";
import { setPair, paste, result, announced, pickers, watchErrors, expectNoOverflow } from "./helpers.js";

test("the pair restores from the URL, follows every change, and never carries the text", { tag: "@desktop-only" }, async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/index.html?from=us&to=russian");
  expect(await pickers(page)).toEqual(["us", "russian"]);
  await expect(page.locator("#toLayoutBtn .select-value")).toHaveText("Russian (ЙЦУКЕН)");
  await expect(page.locator("#mapPair")).toHaveText("English → Russian");

  await page.goto("/index.html?from=bogus&to=hebrew");
  expect(await pickers(page)).toEqual(["thai", "hebrew"]);
  await page.goto("/index.html?from=__proto__&to=constructor");
  expect(await pickers(page)).toEqual(["thai", "us"]);

  await page.goto("/index.html#notes");
  expect(await page.evaluate(() => location.search + location.hash)).toBe("#notes"); // a plain load leaves it alone
  await page.locator("#toLayoutBtn").click();
  await page.getByRole("option", { name: /German/ }).click();
  expect(await page.evaluate(() => location.search + location.hash)).toBe("?from=thai&to=german#notes");

  await page.fill("#input", "secret words ฟหกด");
  await page.click("#swapBtn");
  expect(await page.evaluate(() => location.search)).toBe("?from=german&to=thai");
  expect(await page.evaluate(() => /secret|words|%E0/i.test(location.href))).toBe(false);
  expect(errors).toEqual([]);
});

test("Auto-detect swaps a backwards non-Latin pair and keeps the text", { tag: "@desktop-only" }, async ({ page }) => {
  await page.goto("/index.html?from=thai&to=us");
  await paste(page, "#input", "l;ylfu");
  await page.click("#autoBtn");
  await expect.poll(() => page.evaluate(() => location.search)).toBe("?from=us&to=thai");
  expect(await page.inputValue("#input")).toBe("l;ylfu");
});

test("Auto-detect between two Latin layouts: swap, keep, or say it can't tell (#29)", { tag: "@desktop-only" }, async ({ page }) => {
  const en = "the weather is nice and the children are playing in the garden today";
  await page.goto("/index.html?from=dvorak&to=us");
  await paste(page, "#input", await page.evaluate((s) => convertText(s, "dvorak", "us").text, en));
  // every check waits for its state rather than reading once: under load a slow
  // browser should take longer, not fail (#62)
  const announce = page.locator("#announce");
  await page.click("#autoBtn");
  await expect.poll(() => page.evaluate(() => location.search)).toBe("?from=us&to=dvorak");
  await expect.poll(() => result(page)).toBe(en);
  await expect(announce).toHaveText("Layouts swapped: the text looked like it was typed the other way round.");
  await page.click("#autoBtn");
  await expect(announce).toHaveText("Direction kept: the layouts already look right.");

  await page.goto("/index.html?from=us&to=french");
  await paste(page, "#input", await page.evaluate(() => convertText("le chat dort sur le canapé et les enfants jouent dans le jardin", "french", "us").text));
  await page.click("#autoBtn");
  await expect(announce).toHaveText("Can't tell which way round these two Latin layouts go here. Pick the direction by hand.");
  expect(await page.evaluate(() => location.search)).toBe("?from=us&to=french"); // unchanged: nothing was swapped
});

test("Mixed text keeps the parts already right, shows each decision, and reverses one (#12)", { tag: "@layout" }, async ({ page }) => {
  const errors = watchErrors(page);
  const chips = () => page.evaluate(() => [...document.querySelectorAll("#runs li")].map((li) => `${li.className}:${li.querySelector(".k").textContent}`));
  await page.goto("/index.html?from=thai&to=us");
  await paste(page, "#input", "hello there\n้ำสสน");
  expect(await page.isHidden("#runs")).toBe(true);

  await page.click("#autoBtn"); // mixed text: Auto-detect turns Mixed text on instead of swapping
  await expect(page.locator("#mixedBtn")).toHaveAttribute("aria-pressed", "true");
  expect(await result(page)).toBe("hello there\nhello");
  expect(await chips()).toEqual(["kept:hello there", "converted:hello"]);
  await expect(page.locator("#announce")).toHaveText("Mixed text: converted 1 part and kept 1 that already looked right. Select a part to change it.");
  await expect(page.locator("#status")).toContainText("Kept 1");

  await page.locator("#runs li.converted button").focus();
  await page.keyboard.press("Enter");
  expect(await result(page)).toBe("hello there\n้ำสสน");
  expect(await chips()).toEqual(["kept:hello there", "kept:้ำสสน"]);
  await expect(page.locator("#announce")).toHaveText("Kept as typed: hello");

  await page.click("#mixedBtn");
  await expect(page.locator("#mixedBtn")).toHaveAttribute("aria-pressed", "false");
  expect(await page.isHidden("#runs")).toBe(true);
  await setPair(page, "us", "thai");
  await expectNoOverflow(page);
  expect(errors).toEqual([]);
});
