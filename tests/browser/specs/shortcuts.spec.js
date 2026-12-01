// Keyboard shortcuts (#7): ⌘ on Apple platforms, Ctrl elsewhere, announced,
// listed in the notes; the key hint shows only where a fine pointer is likely.
import { test, expect } from "@playwright/test";
import { paste, announced, pickers, modKey, watchErrors, expectNoOverflow } from "./helpers.js";

const copied = /^(Copied to clipboard\.|Couldn't copy automatically)/;

test("⌘/Ctrl+Enter copies on both pages; ⌘/Ctrl+Shift+S swaps; all announced", async ({ page, context, browserName }) => {
  const errors = watchErrors(page);
  if (browserName === "chromium") await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/index.html?from=us&to=thai");
  const mod = await modKey(page);
  await expect(page.locator(".keys kbd.mod")).toHaveText(mod);
  const coarse = await page.evaluate(() => matchMedia("(hover: none), (pointer: coarse)").matches);
  expect(await page.locator(".keys").isVisible()).toBe(!coarse);

  await page.locator("#input").focus();
  await page.keyboard.press("ControlOrMeta+Enter");
  expect(await announced(page)).toBe("Nothing to copy yet.");
  await paste(page, "#input", "l;ylfu");
  await page.keyboard.press("ControlOrMeta+Enter");
  await expect.poll(() => announced(page)).toMatch(copied);
  if (browserName === "chromium") expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("สวัสดี");
  await page.keyboard.press("Enter");
  expect(await page.inputValue("#input")).toMatch(/\n$/); // plain Enter still types a newline

  await page.keyboard.press("ControlOrMeta+Shift+S");
  await expect.poll(() => pickers(page)).toEqual(["thai", "us"]);
  expect(await announced(page)).toBe("Layouts swapped: Thai to English.");
  await page.click("#swapBtn");
  expect(await announced(page)).toBe("Layouts swapped: English to Thai.");
  await expect(page.locator("#swapBtn")).toHaveAttribute("title", `Swap layouts (${mod === "⌘" ? "⌘⇧S" : "Ctrl+Shift+S"})`);
  await expect(page.locator(".notes")).toContainText(`Shortcuts: ${mod} Enter copies the result, and ${mod} Shift S swaps the layouts.`);
  await expectNoOverflow(page);

  await page.goto("/romaji.html");
  await paste(page, "#romajiInput", "kitte");
  await page.keyboard.press("ControlOrMeta+Enter");
  await expect.poll(() => announced(page)).toMatch(copied);
  if (browserName === "chromium") expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("きって");
  expect(errors).toEqual([]);
});

test("on a non-Apple platform Ctrl is the key and ⌘ is ignored", async ({ browser, browserName }) => {
  test.skip(browserName !== "chromium", "faking the platform needs Chromium's clipboard permission");
  const context = await browser.newContext();
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await context.addInitScript(() => {
    Object.defineProperty(navigator, "platform", { get: () => "Win32" });
    Object.defineProperty(navigator, "userAgentData", { get: () => ({ platform: "Windows" }) });
  });
  const page = await context.newPage();
  await page.goto("/index.html?from=us&to=thai");
  await expect(page.locator(".keys kbd.mod")).toHaveText("Ctrl");
  await paste(page, "#input", "l;ylfu");
  await page.keyboard.press("Meta+Enter");
  expect(await announced(page)).toBe("");
  await page.keyboard.press("Control+Enter");
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe("สวัสดี");
  await context.close();
});
