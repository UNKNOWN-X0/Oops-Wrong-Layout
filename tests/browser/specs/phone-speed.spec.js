// Speed on a slow phone (#63), measured rather than gated: Chromium with the CPU
// slowed 4× (a mid-range phone) and 6× (a low-end one), typing at the end of 20
// and 100 KB of text on both pages, Mixed text off and on. Each figure is the
// page's own update plus the layout it forces, median of 7 keystrokes.
// Not part of CI (runners vary too much); run it on purpose:
//   MEASURE=1 npx playwright test specs/phone-speed.spec.js --project=chromium-phone
import { test, expect } from "@playwright/test";

test.skip(!process.env.MEASURE, "measurement only: set MEASURE=1");

const PAGES = {
  fix: { url: "/index.html?from=us&to=thai", box: "input", update: "doConvert", words: ["l;ylfu", "ghbdtn", "hello", "world", "สวัสดี", "keyboard"] },
  kana: { url: "/romaji.html", box: "romajiInput", update: "convert", words: ["konnichiwa", "kitte", "shinbun", "arigatou", "sensei", "kyuuto"] },
};

async function measure(page, { url, box, update, words }, kb, mixed) {
  await page.goto(url);
  await page.evaluate(
    ({ box, update, words, kb, mixed }) => {
      let text = "";
      for (let i = 0; text.length < kb * 1024; i++) text += words[i % words.length] + (i % 12 === 11 ? "\n" : " ");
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
    { box, update, words, kb, mixed },
  );
  for (let n = 0; n < 3; n++) await page.keyboard.type("a"); // warm-up: the first keystrokes after a load run cold
  await page.evaluate(() => (window.__cost = []));
  for (let n = 0; n < 7; n++) await page.keyboard.type("a");
  const costs = await page.evaluate(() => window.__cost.sort((a, b) => a - b));
  return costs[Math.floor(costs.length / 2)];
}

// The median of three page loads, so one slow load can't skew a figure.
async function measured(page, config, kb, mixed) {
  const runs = [];
  for (let n = 0; n < 3; n++) runs.push(await measure(page, config, kb, mixed));
  return Math.round(runs.sort((a, b) => a - b)[1]);
}

test("typing speed with the CPU slowed like a phone", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium", "CPU throttling is a Chromium DevTools feature");
  test.setTimeout(600_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const cdp = await context.newCDPSession(page);
  const rows = [];
  for (const rate of [1, 4, 6]) {
    await cdp.send("Emulation.setCPUThrottlingRate", { rate });
    for (const [name, config] of Object.entries(PAGES)) {
      for (const kb of [20, 100]) {
        for (const mixed of name === "fix" ? [false, true] : [false]) {
          rows.push({ cpu: `${rate}×`, page: name + (mixed ? "+mixed" : ""), size: `${kb} KB`, ms: await measured(page, config, kb, mixed) });
        }
      }
    }
  }
  console.table(rows);
  // the phone target from STANDARDS (Speed): 20 KB stays under 50 ms at 4× on both
  // pages; Mixed text is recorded but held to 80 ms (it re-splits the whole text)
  for (const row of rows.filter((r) => r.cpu === "4×" && r.size === "20 KB")) {
    expect(row.ms, `${row.page} at 4×, 20 KB`).toBeLessThan(row.page.includes("mixed") ? 80 : 50);
  }
});
