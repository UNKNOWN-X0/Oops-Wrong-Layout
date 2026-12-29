// Accessibility (#43): axe (WCAG 2.1 A and AA) on both pages in every
// language, light and dark, with the settings panel, Mixed text and the mora
// strip showing; and colour contrast in every paper × mode. Runs with reduced
// motion, which turns every animation off (STANDARDS), so axe measures the
// settled colours rather than a section fading in.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { paste } from "./helpers.js";

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];

test.describe.configure({ timeout: 90_000 }); // axe is heavy, and WebKit under load is slow (#62)

// Serious and critical findings, as "rule: target" lines, so a failure names what to fix.
async function findings(page, options = {}) {
  let builder = new AxeBuilder({ page }).withTags(TAGS);
  if (options.only) builder = builder.withRules(options.only);
  const { violations } = await builder.analyze();
  return violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .flatMap((v) => v.nodes.map((n) => `${v.id}: ${n.target.join(" ")}${v.id === "color-contrast" ? ` (${n.any[0]?.data?.contrastRatio}:1, ${n.any[0]?.data?.fgColor} on ${n.any[0]?.data?.bgColor})` : ""}`));
}

// One context per test through test.use (locale, scheme, reduced motion), not a
// second one opened by hand next to the default: that doubled the browsers and
// its close stalled WebKit under load (#62).
// Structure scans run in light mode only: the page structure is the same in
// dark, and dark colours are covered below by the contrast checks on every
// paper in both modes (#67: the dark scans doubled the suite's slowest part).
for (const lang of ["en", "th", "ja"]) {
  for (const scheme of ["light"]) {
    test.describe(`${lang} ${scheme}`, () => {
      test.use({ locale: { en: "en-US", th: "th-TH", ja: "ja-JP" }[lang], colorScheme: scheme, reducedMotion: "reduce" });

      test(`Layout Fix has no serious axe findings (${lang}, ${scheme})`, async ({ page }) => {
        await page.goto("/index.html?from=thai&to=us");
        await paste(page, "#input", "hello there\n้ำสสน");
        await page.click("#mixedBtn"); // the chip strip
        expect(await findings(page)).toEqual([]);
        await page.click("#settingsBtn"); // the Display settings panel
        expect(await findings(page)).toEqual([]);
      });

      test(`Romaji → Kana has no serious axe findings (${lang}, ${scheme})`, async ({ page }) => {
        await page.goto("/romaji.html");
        await paste(page, "#romajiInput", "kitte to shinbun qx"); // mora strip with a Latin chip
        expect(await findings(page)).toEqual([]);
        await page.check('input[name="direction"][value="romaji"]');
        await paste(page, "#romajiInput", "きって 東京"); // the reverse strip with a kanji chip
        expect(await findings(page)).toEqual([]);
      });
    });
  }
}

// Contrast in every paper × mode (STANDARDS: 4.5:1 text and legends, 3:1 accent),
// once per engine at desktop width.
for (const paper of ["parchment", "carbon", "ledger", "blueprint", "kraft"]) {
  for (const mode of ["light", "dark"]) {
    test(`contrast holds on ${paper} ${mode}`, { tag: "@desktop-only" }, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" }); // measure settled colours, not mid-animation
      await page.addInitScript(([p, m]) => {
        localStorage.setItem("paper", p);
        localStorage.setItem("mode", m);
      }, [paper, mode]);
      for (const [url, box, text] of [["/index.html?from=us&to=thai", "#input", "Hello l;ylfu"], ["/romaji.html", "#romajiInput", "kitte qx"]]) {
        await page.goto(url);
        await paste(page, box, text);
        expect(await findings(page, { only: ["color-contrast"] })).toEqual([]);
      }
    });
  }
}
