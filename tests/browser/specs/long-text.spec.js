// Long text (#44): a keystroke in 100 KB of text stays quick on both pages,
// with and without Mixed text. Measured: the page's own update plus the layout
// it forces. The ceiling here is loose because CI machines are slow and shared;
// it exists to catch regressions like rebuilding every chip (600 ms and more).
// On a laptop these run at 25 ms or less; STANDARDS records the 50 ms target.
import { test, expect } from "@playwright/test";

const CEILING_MS = 200;

async function keystrokeCost(page, { url, box, update, words, mixed = false, direction, key = "a" }) {
  await page.goto(url);
  if (direction) await page.check(`input[name="direction"][value="${direction}"]`);
  await page.evaluate(
    ({ box, update, words, mixed }) => {
      let text = "";
      for (let i = 0; text.length < 100 * 1024; i++) text += words[i % words.length] + (i % 12 === 11 ? "\n" : " ");
      const input = document.getElementById(box);
      input.value = text;
      input.dispatchEvent(new InputEvent("input", { inputType: "insertFromPaste" }));
      if (mixed) document.getElementById("mixedBtn").click();
      window.__cost = [];
      const original = window[update];
      window[update] = (opts) => {
        const t0 = performance.now();
        original(opts);
        void document.body.offsetHeight; // the layout this update forces
        window.__cost.push(performance.now() - t0);
      };
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    },
    { box, update, words, mixed },
  );
  for (let n = 0; n < 5; n++) await page.keyboard.type(key);
  const costs = await page.evaluate(() => window.__cost.sort((a, b) => a - b));
  return costs[Math.floor(costs.length / 2)];
}

test.describe("a keystroke in 100 KB of text", { tag: "@desktop-only" }, () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(90_000);
    await page.emulateMedia({ reducedMotion: "reduce" });
  });
  const fix = { url: "/index.html?from=us&to=thai", box: "input", update: "doConvert", words: ["l;ylfu", "ghbdtn", "hello", "world", "สวัสดี", "keyboard"] };

  test("Layout Fix", async ({ page }) => {
    expect(await keystrokeCost(page, fix)).toBeLessThan(CEILING_MS);
  });
  test("Layout Fix with Mixed text", async ({ page }) => {
    expect(await keystrokeCost(page, { ...fix, mixed: true })).toBeLessThan(CEILING_MS);
  });
  test("Romaji → Kana with the mora strip", async ({ page }) => {
    const ms = await keystrokeCost(page, { url: "/romaji.html", box: "romajiInput", update: "convert", words: ["konnichiwa", "kitte", "shinbun", "arigatou", "sensei", "kyuuto"] });
    expect(ms).toBeLessThan(CEILING_MS);
    // past 2,000 chips the strip sums up the rest in one chip
    await expect(page.locator("#mora li")).toHaveCount(2001);
    await expect(page.locator("#mora li.more")).toHaveText(/^\+[\d,]+ more$/);
  });
  test("Kana → Romaji with the mora strip", async ({ page }) => {
    const words = ["こんにちは", "きって", "しんぶん", "ありがとう", "せんせい", "キュート"];
    const ms = await keystrokeCost(page, { url: "/romaji.html", box: "romajiInput", update: "convert", direction: "romaji", key: "か", words });
    expect(ms).toBeLessThan(CEILING_MS);
    await expect(page.locator("#mora li")).toHaveCount(2001);
  });
});
