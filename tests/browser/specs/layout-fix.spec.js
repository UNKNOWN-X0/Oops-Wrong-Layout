// Layout Fix: conversion on the page, the key map (Shift legends, joiner
// legends, lit keys), every non-Latin layout in its bundled font, and the
// key strikes while the result types out.
import { test, expect } from "@playwright/test";
import { setPair, paste, result, typed, watchErrors, expectNoOverflow } from "./helpers.js";

const capOf = (page, slot) =>
  page.evaluate((i) => {
    const cap = document.querySelectorAll("#keyboard .cap")[i];
    return [cap.querySelector(".from").textContent, cap.querySelector(".to").textContent, cap.classList.contains("used")];
  }, slot);
const L = 34; // the l key in SLOTS order

test("converts as you type and lists every layout", { tag: "@layout" }, async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/index.html?from=us&to=thai");
  await expect(page.locator("#toLayout option")).toHaveCount(15);
  await paste(page, "#input", "l;ylfu");
  expect(await result(page)).toBe("สวัสดี");
  await expectNoOverflow(page);
  expect(errors).toEqual([]);
});

test("a key shows the Shift level the text used most (#4)", { tag: "@desktop-only" }, async ({ page }) => {
  await page.goto("/index.html?from=us&to=thai");
  await page.locator("#input").pressSequentially("L");
  await expect.poll(() => capOf(page, L)).toEqual(["L", "ศ", true]);
  await page.locator("#input").pressSequentially("l");
  await expect.poll(() => capOf(page, L)).toEqual(["l", "ส", true]); // a tie stays plain
  await page.locator("#input").pressSequentially("L");
  await expect.poll(() => capOf(page, L)).toEqual(["L", "ศ", true]);
  await setPair(page, "us", "russian");
  await expect.poll(() => capOf(page, L)).toEqual(["L", "Д", true]); // the level survives a layout change
  await page.fill("#input", "");
  await expect.poll(() => capOf(page, L)).toEqual(["l", "д", false]);
});

for (const [layout, typed, meant, font] of [
  ["greek", ";alfa", "άλφα", "Noto Sans Greek"],
  ["arabic", "lvpfh", "مرحبا", "Noto Sans Arabic"],
  ["persian", "llk,k", "ممنون", "Noto Sans Arabic"],
  ["hindi", "vcmdls", "नमस्ते", "Noto Sans Devanagari"],
  ["korean", "dkssudgktpdy", "안녕하세요", "Noto Sans KR"],
  ["dvorak", "jdpps", "hello", "Public Sans"],
  ["colemak", "hkuu;", "hello", "Public Sans"],
]) {
  test(`US → ${layout} converts in the bundled face`, async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto(`/index.html?from=us&to=${layout}`);
    await paste(page, "#input", typed);
    expect(await result(page)).toBe(meant);
    const loaded = await page.evaluate(async () => {
      await document.fonts.ready;
      return [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replace(/"/g, ""));
    });
    expect(loaded).toContain(font);
    await expectNoOverflow(page);
    expect(errors).toEqual([]);
  });
}

test("Arabic لا is the B key, as Windows and macOS type it (#28)", { tag: "@desktop-only" }, async ({ page }) => {
  await page.goto("/index.html?from=arabic&to=us");
  await paste(page, "#input", "شلاخعف");
  expect(await result(page)).toBe("about");
  expect(await capOf(page, 41)).toEqual(["لا", "b", true]);
});

test("Persian's zero-width joiner key is named on the key map", { tag: "@desktop-only" }, async ({ page }) => {
  await page.goto("/index.html?from=persian&to=us");
  const named = await page.evaluate(() =>
    [...document.querySelectorAll("#keyboard .cap .from")].map((e) => e.textContent).filter((t) => /zw/.test(t)),
  );
  expect(named).toEqual(["zwj"]);
});

// Record every key that gets the strike class, in order, while the result types out.
async function strikes(page, query, text) {
  await page.goto(`/index.html?${query}`);
  await page.evaluate(() => {
    window.__struck = [];
    new MutationObserver((records) => {
      for (const r of records) {
        if (r.target.classList?.contains("strike") && !r.oldValue?.includes("strike")) window.__struck.push(r.target.querySelector(".from").textContent);
      }
    }).observe(document.getElementById("keyboard"), { subtree: true, attributes: true, attributeFilter: ["class"], attributeOldValue: true });
  });
  await page.evaluate((t) => {
    const input = document.getElementById("input");
    input.value = t;
    input.dispatchEvent(new InputEvent("input", { inputType: "insertFromPaste" }));
  }, text);
  await page.waitForTimeout(50);
  await typed(page);
  return page.evaluate(() => window.__struck.filter((k, i, all) => k !== all[i - 1]).join(" "));
}

test("strikes follow the result through dead keys (#27)", { tag: "@desktop-only" }, async ({ page }) => {
  expect(await strikes(page, "from=greek&to=us", "άλφα")).toBe("΄ α λ φ α");
  expect(await strikes(page, "from=us&to=greek", ";alfa")).toBe("a l f a");
  expect(await strikes(page, "from=us&to=thai", "l;ylfu")).toBe("l ; y l f u");
});

test("Korean syllables split into the keys that typed them (#20)", { tag: "@desktop-only" }, async ({ page }) => {
  await page.goto("/index.html?from=korean&to=us");
  await paste(page, "#input", "한글");
  expect(await result(page)).toBe("gksrmf");
  const lit = await page.evaluate(() => [...document.querySelectorAll("#keyboard .cap.used .from")].map((e) => e.textContent).sort().join(""));
  expect(lit).toBe([..."ㅎㅏㄴㄱㅡㄹ"].sort().join(""));
});
