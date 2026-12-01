# Roadmap

Where Oops/Wrong Layout is heading. These are directions, not promises: every item has an issue with its plan, says why it matters and what "done" looks like, and every item has to meet [STANDARDS.md](STANDARDS.md) and its invariants. Items are ordered by value for the effort.

## Direction

Phase 1 (the first Now, Next and Later lists) shipped on 2026-12-01. This is Phase 2, tracked in the [Phase 2 milestone](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/milestone/1).

Keep both tools small, instant and honest about how they work, and make the mechanism visible: the key map and kana chart are the product's identity, so new work should show *why* a character became another, not just the result. Stay static and private: no accounts, no servers, no tracking.

## Now

Phase 2 starts by making every check part of the repo, then keeps the tools accessible and instant.

**Browser test suite in the repo, run in CI** (stated 2026-12-01, [#42](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/42)). Phase 1's interactive checks (over 500 assertions in Chromium and WebKit) ran from throwaway scripts; port them into `tests/browser/` (its own dev-only `package.json`, so the site stays dependency-free) and run them on every pull request. *Done when* the suite runs in both engines on every pull request as a required check, and a deliberately broken shortcut fails it.

**Accessibility audit (axe) on both pages in all three languages** (stated 2026-12-01, [#43](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/43)). Scan both pages in en, th and ja, light and dark, with the new Phase 1 UI open, and fix every serious finding; blocked by #42. *Done when* axe reports no serious or critical issues in any language, and the scan runs in CI.

**Stay instant on long text** (stated 2026-12-01, [#44](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/44)). Measure conversion, key usage and Mixed text on 20 to 100 KB of pasted text, then fix only what is slow. *Done when* a keystroke in 100 KB of text updates within 50 ms in Chromium and WebKit, with the numbers recorded.

## Next

Show more of the mechanism, and fit how people actually type.

**Romaji: the spellings IME typists use** (stated 2026-12-01, [#45](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/45)). Accept `si`, `tu`, `hu`, `xa`/`ltu` small kana and `-` for ー alongside Hepburn, so text typed the usual way converts fully. *Done when* `tukue`, `syasin`, `ra-men` and `xtu` convert as an IME would, with tests.

**Kana → Romaji: the reverse direction** (stated 2026-12-01, [#46](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/46)). A direction switch on the Romaji page, with a pure `kanaToRomaji` handling っ, ん, ー and the は exceptions. *Done when* こんにちは, キュート and きって give `konnichiwa`, `kyuuto`, `kitte`, and every test word round-trips.

**Explain a key** (stated 2026-12-01, [#47](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/47)). Select a key cap to see its plain and Shift characters in both layouts and how often the text used each. *Done when* any key explains itself by mouse, touch and keyboard, with tests.

**Kana chart: the spellings each kana accepts** (stated 2026-12-01, [#48](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/48)). Select a chart cell to see every spelling that produces it, generated from the engine; blocked by #45. *Done when* し lists `shi` and `si`, and っ lists the doubled consonant, `xtu` and `ltu`.

**Download all fonts for offline use** (stated 2026-12-01, [#49](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/49)). A Display settings button caches the kanji and Hangul fonts (about 1 MB) that otherwise load on first use. *Done when* one tap makes every bundled font available offline, with a test.

**Paste button for phones** (stated 2026-12-01, [#50](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/50)). One tap reads the clipboard locally into box A and converts. *Done when* on a phone one tap pastes and converts, and where the clipboard cannot be read the button is hidden or explains why.

**More layouts, batch 2** (stated 2026-12-01, [#51](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/51)). Turkish, Italian, Portuguese, Czech, Bulgarian, Georgian, Thai Pattachote and Japanese kana input, read from xkeyboard-config. *Done when* all eight convert both ways with tests and the README lists them.

**CHANGELOG and a visible version number** (stated 2026-12-01, [#52](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/52)). Record Phase 1 as 1.0.0, show the version in the footer from one constant shared with the offline cache. *Done when* the CHANGELOG lists Phase 1, the footer shows the version, and the PR checklist asks for an entry.

**Native-speaker review of Thai and Japanese** (stated 2026-12-01, [#35](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/35)). The interface copy in both languages was written without a native speaker; have each reviewed and fix the strings in place. *Done when* both reviews are merged and the agreed product terms are in STANDARDS.md. Needs native speakers, so the owner arranges it.

**Check installing in Safari and on a phone** (stated 2026-12-01, [#30](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/30)). Install was checked only in Chromium; add to Dock in macOS Safari, add to Home Screen on iOS, and install on Android, then fix what turns up. *Done when* all three install with the right icon and name and load offline. Needs real devices, so the owner runs it.

## Later

Bigger engines, each scoped before it is promised.

**AltGr (third level) characters** (stated 2026-12-01, [#53](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/53)). Four levels per key from xkeyboard-config, so German `@ €` convert and Polish and Romanian become possible. *Done when* AltGr characters convert level to level, the key map shows them, and Polish converts with tests.

**Vietnamese (Telex and VNI) engine** (stated 2026-12-01, [#54](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/54)). A composition engine like Korean's for IME-typed Vietnamese, designed from a cited spec first. *Done when* `Vieetj Nam` ↔ Việt Nam round-trips in Telex with tests.

## Not planned

- **Pinyin → hanzi** and any dictionary-based conversion: it needs a dictionary and a candidate picker, a different kind of tool (see the Romaji page notes).
- **Accounts, cloud sync or saving history:** they break the privacy invariant for little gain.
- **A framework rewrite or build step:** the zero-dependency, open-from-disk promise is part of the product.
