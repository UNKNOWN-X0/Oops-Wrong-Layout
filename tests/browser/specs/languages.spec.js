// The interface in English, Thai and Japanese (#11): follows the browser, a
// manual choice applies live without losing the text, persists, and Auto
// returns to the browser language; no English is left on a translated page.
import { test, expect } from "@playwright/test";
import { paste, result } from "./helpers.js";

// Visible English words still on the page, allowing names, code and keys.
const leftovers = (page) =>
  page.evaluate(() => {
    const allow =
      /^(Oops|Wrong|Layout|Parchment|Carbon|Copy|Ledger|Green|Blueprint|Kraft|Enter|Shift|AltGr|QWERTY|QWERTZ|AZERTY|ES|US|Dvorak|Colemak|InScript|Kedmanee|Punto|Switcher|Thanate|Amornjiraporn|Focus|Made|by|English|Ctrl|ma|y|n|A|B|S|dead|key|set)$/;
    const out = new Set();
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const el = walk.currentNode.parentElement;
      if (!el || !el.offsetParent || el.closest("code, kbd, .cap, .chart, #mora, #runs, .text-out, textarea, .listbox, .select-preview, .opt-preview")) continue;
      for (const word of walk.currentNode.textContent.match(/[A-Za-z]{2,}/g) || []) if (!allow.test(word)) out.add(word);
    }
    return [...out];
  });

// Each locale gets its own context through test.use, so Playwright builds one
// context per test and closes it outside the test's time budget. Opening a
// second context by hand next to the default one doubled the browsers and its
// close stalled WebKit under load (#62).
for (const [locale, lang, title] of [
  ["th-TH", "th", "แก้พิมพ์ผิดภาษา"],
  ["ja-JP", "ja", "配列ミス修正"],
  ["en-GB", "en", "Layout Fix"],
]) {
  test.describe(locale, () => {
    test.use({ locale });
    test(`a ${locale} browser gets the ${lang} interface, fully translated`, { tag: "@layout" }, async ({ page }) => {
      await page.goto("/index.html?from=us&to=thai");
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("h1")).toHaveText(title);
      await paste(page, "#input", "l;ylfu");
      if (lang !== "en") expect(await leftovers(page)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await page.goto("/romaji.html");
      await paste(page, "#romajiInput", "kitte qx");
      if (lang !== "en") expect(await leftovers(page)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    });
  });
}

// A label that wraps fills its 44 px button from edge to edge (#78). 360 px is
// the narrowest common phone.
for (const lang of ["en", "th", "ja"]) {
  test.describe(`narrow phone, ${lang}`, () => {
    test.use({ locale: lang, viewport: { width: 360, height: 800 } });
    test(`every button label in the controls row stays on one line (${lang})`, { tag: "@desktop-only" }, async ({ page }) => {
      await page.goto("/index.html?from=us&to=thai");
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      for (const id of ["#autoBtn", "#mixedBtn"]) {
        const label = await page.locator(id).evaluate((el) => {
          const text = document.createRange();
          text.selectNodeContents(el);
          return text.getBoundingClientRect().height;
        });
        expect(label, `${id} label height`).toBeLessThan(30); // one line is 17 to 23 px, two are 34 or more
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    });
  });
}

test.describe("manual choice", () => {
  test.use({ locale: "en-US" });
  test("a manual language applies live, keeps the text, persists, and Auto undoes it", { tag: "@desktop-only" }, async ({ page }) => {
    test.slow(); // the longest test here: the settings panel twice and a reload (#62)
    await page.goto("/index.html?from=us&to=thai");
    await paste(page, "#input", "l;ylfu");
    await page.click("#settingsBtn");
    await page.click('label:has(input[name="lang"][value="th"])');
    await expect(page.locator("h1")).toHaveText("แก้พิมพ์ผิดภาษา");
    expect(await page.inputValue("#input")).toBe("l;ylfu");
    expect(await result(page)).toBe("สวัสดี");
    await expect(page.locator("#toLayoutBtn .select-value")).toHaveText("ไทย (เกษมณี)");
    await expect(page.locator("#status")).toContainText("แปลงแล้ว");
    await expect(page.locator("#langLabel")).toHaveText("ภาษา");
    await page.reload();
    await expect(page.locator("h1")).toHaveText("แก้พิมพ์ผิดภาษา");
    await page.click("#settingsBtn");
    await page.click('label:has(input[name="lang"][value="auto"])');
    await expect(page.locator("h1")).toHaveText("Layout Fix");
    expect(await page.evaluate(() => localStorage.getItem("lang"))).toBeNull();
  });
});
