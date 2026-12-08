// The Paste button (#50): one tap reads the clipboard into box A and converts
// it. Chromium can be granted clipboard access; WebKit may refuse, and then the
// page must explain instead of failing.
import { test, expect } from "@playwright/test";
import { result, watchErrors, expectNoOverflow } from "./helpers.js";

for (const [page_, box, out, typed, meant] of [
  ["/index.html?from=us&to=thai", "#input", "output", "l;ylfu", "สวัสดี"],
  ["/romaji.html", "#romajiInput", "kanaOutput", "kitte", "きって"],
]) {
  test(`Paste reads the clipboard into the box and converts it (${page_.split("?")[0]})`, async ({ page, context, browserName }) => {
    const errors = watchErrors(page);
    if (browserName === "chromium") await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto(page_);
    const paste = page.locator("#pasteBtn");
    await expect(paste).toBeVisible(); // both engines can read the clipboard
    await expectNoOverflow(page);
    if (browserName === "chromium") {
      await page.evaluate(() => navigator.clipboard.writeText(""));
      await paste.click();
      await expect(page.locator("#announce")).toHaveText("The clipboard is empty.");
      await page.evaluate((t) => navigator.clipboard.writeText(t), typed);
      await paste.click();
      await expect(page.locator(box)).toHaveValue(typed);
      await expect.poll(() => result(page, out)).toBe(meant);
      await expect(page.locator("#announce")).toHaveText("Pasted from the clipboard.");
      await expect(page.locator(box)).toBeFocused();
    } else {
      // WebKit asks the person, and in a test that request is refused: the page must say so
      await paste.click();
      await expect(page.locator("#announce")).toHaveText(/^(Pasted from the clipboard\.|The clipboard is empty\.|Couldn't read the clipboard\. Paste into the box instead\.)$/);
    }
    expect(errors).toEqual([]);
  });
}
