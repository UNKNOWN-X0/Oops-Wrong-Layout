// Romaji → Kana: per-word exceptions (#8) and the mora strip (#10), which is
// drawn from the same segments as the output.
import { test, expect } from "@playwright/test";
import { paste, result, watchErrors, expectNoOverflow } from "./helpers.js";

const strip = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll("#mora li")].map(
      (li) => (li.classList.contains("word") ? "|" : "") + li.querySelector(".r").textContent.replace(" ", "") + ">" + li.querySelector(".k").textContent,
    ),
  );

test("konnichiwa is spelled with は wherever it stands as a word", { tag: "@desktop-only" }, async ({ page }) => {
  await page.goto("/romaji.html");
  await paste(page, "#romajiInput", "konnichiwa sensei");
  expect(await result(page, "kanaOutput")).toBe("こんにちは せんせい");
});

test("keyboard spellings convert, and the strip shows them as typed (#45)", { tag: "@desktop-only" }, async ({ page }) => {
  await page.goto("/romaji.html");
  await page.check('input[value="katakana"]');
  await paste(page, "#romajiInput", "pa-thi- xtu 3-4");
  expect(await result(page, "kanaOutput")).toBe("パーティー ッ 3-4");
  expect(await strip(page)).toEqual(["pa>パ", "->ー", "thi>ティ", "->ー", "|xtu>ッ", "|>3", ">-", ">4"]);
});

const switchTo = (page, direction) => page.check(`input[name="direction"][value="${direction}"]`);

test("Kana → Romaji: the direction switch turns the page round and back (#46)", { tag: "@layout" }, async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/romaji.html");
  await paste(page, "#romajiInput", "konnichiwa kitte");
  await switchTo(page, "romaji");
  // the result moved into box A and reads back as what was typed
  expect(await page.inputValue("#romajiInput")).toBe("こんにちは きって");
  expect(await result(page, "kanaOutput")).toBe("konnichiwa kitte");
  expect(await strip(page)).toEqual(["こんにちは>konnichiwa", "|き>ki", "っ>t", "て>te"]);
  await expect(page.locator("#kanaTypeField")).toBeHidden();
  await expect(page.locator("#inLabel")).toHaveText("A · Kana");
  await expect(page.locator("#kanaOutput")).toHaveAttribute("lang", "ja-Latn");

  await paste(page, "#romajiInput", "キュート 東京");
  expect(await result(page, "kanaOutput")).toBe("kyuuto 東京");
  await expect(page.locator("#chartKind")).toHaveText("Katakana"); // the chart follows the text's script
  expect(await page.locator("#chart .cap.used .to").allTextContents()).toEqual(["キ", "ト"]);
  await expect(page.locator("#status .warn")).toContainText("2"); // two kanji it can't read
  await expectNoOverflow(page);

  await switchTo(page, "kana");
  await expect(page.locator("#kanaTypeField")).toBeVisible();
  await expect(page.locator("#chartKind")).toHaveText("Hiragana");
  expect(await result(page, "kanaOutput")).toBe("きゅうと 東京");
  expect(errors).toEqual([]);
});

test("Kana → Romaji keeps its side names when the language changes (#46)", { tag: "@desktop-only" }, async ({ page }) => {
  await page.goto("/romaji.html");
  await switchTo(page, "romaji");
  await page.click("#settingsBtn");
  await page.click('label:has(input[name="lang"][value="th"])');
  await expect(page.locator("#inLabel")).toHaveText("A · คานะ");
  await expect(page.locator("#outLabel")).toHaveText("B · โรมาจิ");
  await expect(page.locator("#romajiInput")).toHaveAttribute("placeholder", /こんにちは/);
  await expect(page.locator("#kanaOutput")).toContainText("โรมาจิจะแสดงที่นี่");
});

test("the mora strip shows each chunk and always joins to the output", { tag: "@layout" }, async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/romaji.html");
  expect(await page.isHidden("#mora")).toBe(true);
  await paste(page, "#romajiInput", "kitte to shinbun, konnichiwa!");
  const chunks = await strip(page);
  expect(chunks).toEqual(["ki>き", "t>っ", "te>て", "|to>と", "|shi>し", "n>ん", "bu>ぶ", "n>ん", ">,", "|konnichiwa>こんにちは", ">!"]);
  expect(chunks.map((c) => c.split(">")[1]).join("")).toBe((await result(page, "kanaOutput")).replace(/\s/g, ""));

  await page.check('input[value="katakana"]');
  await paste(page, "#romajiInput", "kyuuto qx");
  expect(await strip(page)).toEqual(["kyu>キュ", "u>ー", "to>ト", "|q>q", "x>x"]);
  const sameInk = await page.evaluate(
    () => getComputedStyle(document.querySelector("#mora li.latin .k")).color === getComputedStyle(document.querySelector(".status .warn")).color,
  );
  expect(sameInk).toBe(true); // letters left as Latin use the warning ink

  await paste(page, "#romajiInput", "nihongo wo benkyou shimasu ".repeat(12));
  expect(await page.evaluate(() => { const m = document.getElementById("mora"); return m.scrollHeight > m.clientHeight; })).toBe(true);
  await expectNoOverflow(page);
  expect(errors).toEqual([]);
});
