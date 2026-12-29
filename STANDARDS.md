# Project standards

The rules every change to Oops/Wrong Layout has to meet, and how to check them. Each fact lives in one file:

| File | Owns |
|---|---|
| [PRODUCT.md](PRODUCT.md) | What the product is, who it serves, and what it must never claim |
| [DESIGN.md](DESIGN.md) | The visual system: tokens, type, components, motion, named rules |
| **STANDARDS.md** (this file) | Engineering and quality rules, and the definition of done |
| [ROADMAP.md](ROADMAP.md) | Where the project is heading and in what order |
| [README.md](README.md) | What a visitor or contributor needs first |
| [NOTICE.md](NOTICE.md) | Third-party licences (fonts, logo glyphs) |

When two files disagree, the owner above wins and the other is fixed.

## Invariants

These hold for every feature, old or new.

- **Mechanical, never guessed.** Layout Fix maps physical key positions; Romaji → Kana applies explicit spelling rules (Hepburn, plus the spellings Japanese keyboards accept). No dictionary, language model or "correction" is implied in copy or behaviour. Words like *translate* or *fix spelling* are out. The only guesses are Auto-detect (which direction) and Mixed text (which parts were mistyped): both judge by script alone (Auto-detect between two Latin layouts uses a fixed table of common letter pairs per language, `LETTER_PAIRS`, and says when it cannot tell), are started by the person, say what they decided, and can be reversed. A guess must never be confidently wrong on the test sentences: undecided is acceptable, wrong is not.
- **The user's text is theirs.** Nothing typed or pasted leaves the browser: no network calls with user text, no analytics, no storage of input. Only the three display settings (`mode`, `paper`, `lang`) are stored, in `localStorage`. The URL may carry the chosen layout keys (`?from=…&to=…`) and never the text.
- **Static and dependency-free.** Plain HTML, CSS and JavaScript served as files. No build step, framework, package install or runtime dependency. The pages make no request outside the site: fonts are bundled in `fonts/` (rebuilt with `fonts/subset.py` only when the characters or weights change), and the **Checks** workflow fails on any outside URL in a page file. The one exception is share-card metadata (`og:`, `twitter:` and the canonical link), which holds absolute URLs that link previews read and the page never requests; `tests/site.test.cjs` checks every page has a complete card and that its 1200 × 630 image exists.
- **Both tools stay standalone pages.** `index.html` and `romaji.html` each work when opened directly from disk.
- **Unknown input passes through.** A character with no mapping is left as it is and counted, never dropped or replaced with a guess.

## Code

- **Module boundaries.** Engines (`layouts.js`, `kana-data.js`, `kana.js`) are pure: no DOM, no storage, no timers. UI files (`script.js`, `typewriter.js`, `custom-select.js`, `theme.js`, the inline script in `romaji.html`) call the engines and own all interaction. Shared UI goes in a shared file, not copied into both pages.
- **Script order matters** because there are no modules: data, engine, `i18n.js`, `theme.js`, `offline.js`, `custom-select.js` (index only), `typewriter.js`, then the page script. A new file gets a `<script>` tag in that order on every page that uses it.
- **The hidden `<select>` is the source of truth** for the layout pickers. Code reads `select.value` and listens for `change`; after setting a value from code, call `select._sync()`.
- **Offline cache.** `sw.js` lists every file the pages use in `FILES`; `tests/site.test.cjs` fails when a page, stylesheet or manifest references a file missing from the list, or the list names a file that does not exist. Responses come from the cache and refresh in the background, so a release reaches a returning visitor on their next visit; bump `CACHE` only to drop removed files. The cache holds site files only, never user text.
- **Storage is optional.** Every `localStorage` read and write is wrapped in `try`/`catch`, and the page works with storage blocked. Keys in use: `mode` (`light` | `dark`, absent = System), `paper` (absent = Parchment) and `lang` (`en` | `th` | `ja`, absent = follow the browser). The legacy `theme` key is migrated and removed; never write it again.
- **Style.** Two-space indent, double quotes, semicolons, `const`/`let`, no frameworks or polyfills. Comments explain *why*, not *what*. Remove dead code and duplicate CSS rules in the same change that creates them.

## Layout data

- Every layout has exactly 47 `unshifted` and 47 `shifted` characters, aligned to `SLOTS` (US key geometry).
- No character appears twice within one layout. A duplicate silently breaks round trips.
- Unshifted and shifted characters match the platform layouts (xkeyboard-config `symbols/<layout>`, or a named Windows or macOS layout when they differ, recorded in the README).
- A key where Shift changes nothing (Korean letters other than Q W E R T O P) holds the same character on both levels; it is the only repeat allowed, and round-trip tests fold such characters to their plain form. A layout marked `hangul` assembles its jamo into syllables (`composeHangul`) and splits syllables back into keys (`splitHangul`); every one of the 11,172 syllables must round-trip.
- A key may type more than one character when the platform layouts do (Arabic لا on B). The engine matches such keys before single characters and reads the Unicode compatibility forms of them (ﻻ) as the same key; random round-trip tests skip text where such a key is ambiguous, and a dedicated test pins the rule.
- A dead key is held as its spacing character (Greek `;` is ΄), and the layout's `dead` map names the combining mark it adds; the engine derives every accented letter from Unicode normalization, so no accented-letter list is kept by hand.
- Where a key's true character is unknown, use a distinct placeholder and document it in the README's known limitations rather than guessing.
- A new layout ships with: its `LAYOUTS` entry, a `label`, a `KNOWN_WORDS` entry in `tests/engines.test.cjs` (the tests fail without one), a `SCRIPT_RANGES` entry if it uses a non-Latin script, a bundled font subset if no bundled face covers its script, and a README line under supported layouts.

## Kana data

- `romajiSegments()` is the single source of a conversion: `romajiToKana()` joins its kana, and the mora strip draws its chips from it, so the two cannot disagree. Its romaji always joins back to the input (a seeded test checks both joins).
- A spelling beyond Hepburn must match Mozc's `romanji-hiragana.tsv`; one that Mozc doesn't have is not added.
- Kana → Romaji is `KANA_TABLE` reversed: `ROMAJI_OF` takes the first spelling listed for a kana, so the Hepburn spelling comes before the others in the table. Everything it converts must round-trip, except the cases the README lists.
- Every `KANA_TABLE` entry carries `hira`, `kata` and the `vowel` it ends on (the long-vowel rule needs it).
- Every spelling rule in the Romaji page notes has a test in `tests/engines.test.cjs`, and every `KANA_TABLE` entry is tested on its own automatically.
- Spelling exceptions that no phonetic rule can derive (こんにちは, こんばんは) are whole-word overrides in `kana.js` (`WORD_EXCEPTIONS`), matched against each word of the input, and listed in the page notes and README.

## Interface

[DESIGN.md](DESIGN.md) is the authority for how things look. These are the rules that keep it true:

- **Tokens only.** Colours come from the 11 role variables (`--bg`, `--surface`, `--key`, `--ink`, `--muted`, `--line`, `--line-strong`, `--accent`, `--accent-ink`, `--warn`, `--shadow`). The only hard-coded colours allowed are the swatch values in `theme.js` and `icons/favicon.svg`, which must match `style.css`.
- **Papers come in pairs.** A new paper defines all 11 roles for light *and* dark, gets a paper/document name, and is added to `PAPERS` in `theme.js`, the pre-paint script on both pages, DESIGN.md and PRODUCT.md.
- **Contrast.** In every paper × mode: body text and labels at least 4.5:1, key and kana legends on used and most-used keys at least 4.5:1, and the accent against `--surface` at least 3:1.
- **One accent.** The accent marks only live state: used keys, the caret, focus, the primary action (Copy), selection and the current choice. It is never decoration.
- **No native form chrome.** Pickers are `custom-select.js` listboxes, choices are styled radios; every control keeps its native semantics underneath.
- **Icons** are inline SVG with one stroke width (1.75), never emoji or Unicode stand-ins.
- **Touch targets** are at least 44 px tall at phone widths.
- **Motion** uses the shared ease-out curve, starts from visible content, and is fully disabled under `prefers-reduced-motion` with nothing left hidden (delays zeroed, one-shot classes skipped). Typing animation stays under about 0.7 s however long the text is.
- **Layouts that ship:** 390 px phone, 820 px tablet and 1280–1440 px desktop, with no horizontal scrolling at any of them.

## Speed

- **A keystroke stays under 50 ms** in 100 KB of text on a mid-range laptop, in Chromium and WebKit, on both pages, with Mixed text on or off (measured 2026-12-02: 25 ms or less in every case). `tests/browser/specs/long-text.spec.js` guards it in CI with a loose 200 ms ceiling, because CI machines are slow and shared; `node tests/bench.cjs` times the engines alone.
- **On a phone:** a keystroke in 20 KB of text stays under 50 ms with the CPU slowed 4× (a mid-range phone) on both pages; Mixed text, which re-splits the whole text, stays under 80 ms. Measured 2026-12-07 in Chromium at 390 px: Layout Fix 23 ms, Romaji 39 ms, Mixed text 58 ms; at 6× (a low-end phone) 42, 91 and 90 ms. `MEASURE=1 npx playwright test specs/phone-speed.spec.js --project=chromium-phone` reruns the measurement; it is not a CI gate, because runners vary too much.
- **Browser tests stay steady under load:** at most 3 workers locally (2 on CI); one browser context per test, set through `test.use` (locale, colour scheme, reduced motion), never a second context opened by hand; and assertions that wait for the state they check (`toHaveText`, `expect.poll`) instead of reading once. Each of these caused timeouts when the machine was busy (#62).
- **Update only what changed.** The result is one block per line and only changed lines are rewritten; chip strips reuse unchanged chips and contain each chip's layout; the mora strip stops at 2,000 chips and sums up the rest. Avoid `push(...bigArray)` and per-character objects on the hot path. `content-visibility` is not used: it made WebKit far slower here.

## Accessibility

- Every control has an accessible name; labels stay attached to the control they describe.
- Everything works by keyboard: Tab order follows the page, pickers support arrows, Home/End, Enter, Escape and type-ahead, and Escape returns focus to the control that opened a popup.
- Focus is always visible (2 px accent ring).
- Status changes that matter (copied, nothing to copy, no match, layouts swapped by button, shortcut or auto-detect) are announced through the polite live region.
- Keyboard shortcuts use ⌘ on Apple devices and Ctrl elsewhere, are declared with `aria-keyshortcuts` on the control they trigger, and are listed in the page notes: ⌘/Ctrl+Enter copies (both pages), ⌘/Ctrl+Shift+S swaps layouts (Layout Fix).
- Non-Latin output is marked with `lang` where the language is known (`lang="ja"` on kana output).
- **Audited:** `tests/browser/specs/a11y.spec.js` runs axe (WCAG 2.1 A and AA) on both pages in en, th and ja, light and dark, with the settings panel, Mixed text and the mora strip showing, and checks colour contrast in every paper × mode; it must report no serious or critical finding. It runs with reduced motion so it measures settled colours. A control's visible text must be part of its accessible name (WCAG 2.5.3): extra guidance goes in visually hidden text after it, not in an `aria-label` that replaces it.

## Copy

- **Every interface string lives in `i18n.js`**, in English, Thai and Japanese. Markup names its string with `data-i18n`, `data-i18n-html` or `data-i18n-attr`; scripts call `t(key)`. A new string gets all three languages in the same change (English is the fallback, never a silent gap), and dynamic text re-renders on `langchange`. Brand and paper names stay in English.
- Use the product's terms: **Typed as / Should have been**, **Layout Fix**, **Romaji → Kana**, **key map**, **kana chart**, **Display settings**, **Mode**, **Paper**.
- Thai product terms: Layout Fix = **แก้พิมพ์ผิดภาษา**, Typed as = **ผังที่ใช้**, Should have been = **ผังที่ต้องการ**, key map = **ผังปุ่มแป้นพิมพ์**, kana chart = **ตารางคานะ**, mora strip = **แถบโมรา** (โรมาจิแต่ละช่วงเหนือคานะ), Display settings = **ตั้งค่าการแสดงผล**, Mixed text = **ข้อความปนภาษา**; keep keyboard-layout names distinct from physical keyboards. Use **ปุ่มเติมเครื่องหมาย (dead key)** and **สึตัวเล็ก (っ)** in explanatory copy.
- Controls name their action ("Copy", "Swap layouts", "Auto-detect direction"). Messages name the problem and the way forward.
- Make no claims the engines cannot back (see Product invariants).

## Lessons

None yet.

## Checks

Run these in order for every change:

1. **Engine tests:** `node --test tests/*.test.cjs` (also run by the workspace's **Test: all projects** task, and by the **Checks** workflow on every push and pull request, which must pass before a merge).
2. **Browser tests:** `npm test --prefix tests/browser` (first `npm ci --prefix tests/browser`) runs both pages in Chromium and WebKit at 390, 820 and 1440 px; the **Checks** workflow runs it on every pull request in three parallel shards (`browser-shard`) inside Playwright's container image, whose tag must match `@playwright/test`, and the `browser` job, which passes only when every shard passed, is a required check for merging to `main`. Axe structure scans run in light mode only; dark colours are covered by the contrast checks. A new interactive feature adds its spec under `tests/browser/specs/`. Every test runs at desktop width in both engines; tag it `@layout` when width can change the result (controls, panes, chip strips, overflow), so it also runs at tablet and phone width, or `@desktop-only` when width cannot matter (engine output, URL, fonts, offline), so it skips phone. Untagged tests run at phone and desktop width. Don't add per-test width skips. The workspace smoke test (**Browser: smoke test web apps**) still loads both pages.
3. **Look at it** in Chromium and WebKit at those widths for anything visual. WebKit matters because the main user browses in Safari.
4. **Design check:** `impeccable detect --json index.html romaji.html style.css` reports nothing, or each remaining finding is a documented exception.
5. **Project graph:** refresh it with the workspace's `scripts/refresh-graph.sh --changed`.

## Definition of done

A change is finished when all of these hold:

- **Checks:** every check above passed, or the report says which did not run and why.
- **Docs match the code:** README, PRODUCT.md, DESIGN.md and this file are updated in the same change when behaviour, design tokens or rules change.
- **Commit message** is imperative, says what changed and why, and keeps unrelated work out.
- **CHANGELOG:** a change people will notice gets a line under `## [Unreleased]` in CHANGELOG.md. A release moves those lines under a new `## [X.Y.Z] - date` heading, sets the same version in `version.js` (the footer and the offline cache name follow it; `tests/site.test.cjs` checks they agree), and gets an annotated tag `vX.Y.Z` and a GitHub release built from its entry. Only small bug fixes: bump the last number (1.4.0 → 1.4.1). Any new feature: bump the middle one (1.4.0 → 1.5.0). A bug fix doesn't wait for the next feature release.
