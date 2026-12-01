// Shared steps for the browser specs.
import { expect } from "@playwright/test";

// The viewport width the project runs at (390, 820 or 1440).
export const widthOf = (page) => page.viewportSize().width;

// Pick both layouts the way the page's own code does: the hidden <select> is the
// source of truth (STANDARDS), then _sync() redraws the styled picker.
export async function setPair(page, from, to) {
  await page.evaluate(
    ([f, t]) => {
      for (const [id, value] of [["fromLayout", f], ["toLayout", t]]) {
        const select = document.getElementById(id);
        select.value = value;
        select._sync?.();
        select.dispatchEvent(new Event("change"));
      }
    },
    [from, to],
  );
}

// The typewriter marks the result .typing while it types out; wait for it to
// finish rather than sleeping, since CI machines are slower.
export const typed = (page) => page.waitForFunction(() => !document.querySelector(".text-out.typing"));

// Paste text into box A as one input event, then wait for the typed-out result.
export async function paste(page, selector, text) {
  await page.locator(selector).fill(text);
  await page.waitForTimeout(50); // let the input event start the typewriter
  await typed(page);
}

// The result text, without the placeholder, once it has finished typing out.
export async function result(page, id = "output") {
  await typed(page);
  return page.locator(`#${id} > span`).first().textContent();
}

export const announced = (page) => page.locator("#announce").textContent();

export const pickers = (page) => page.evaluate(() => [document.getElementById("fromLayout").value, document.getElementById("toLayout").value]);

// No page errors and no horizontal scrolling: checked at the end of most specs.
export function watchErrors(page) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  return errors;
}
export async function expectNoOverflow(page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
}

// ⌘ on Apple platforms, Ctrl elsewhere, as the page decides (CI runs on Linux).
export const modKey = (page) => page.evaluate(() => (isApple ? "⌘" : "Ctrl"));
