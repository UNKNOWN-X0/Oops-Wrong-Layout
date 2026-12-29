# Changelog

All notable changes to Oops/Wrong Layout are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Each release has an annotated tag `vX.Y.Z` and a GitHub release built from its entry. The version shown in the page footer comes from `version.js`.

## [Unreleased]

### Added

- Kana → Romaji: a Direction switch on the Romaji page reads hiragana and katakana back as Hepburn romaji (`キュート` → `kyuuto`), with the strip and the chart showing how ([#46](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/46)).

## [1.5.0] - 2026-12-29

### Added

- Romaji → Kana accepts the spellings Japanese keyboards do: `thi`, `wi`, `jya` and more, small kana with `x` or `l` in front (`xa`, `xtu`), and `matcha` with its small っ ([#45](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/45)).
- A Paste button under each input box reads the clipboard in one tap and converts it; the text stays in your browser ([#50](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/50)).

### Changed

- On the Romaji page, a hyphen straight after kana becomes ー (`ra-men` → ラーメン), so `tanaka-san` now gives たなかーさん ([#45](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/45)).
- The Thai interface reads more naturally after a native speaker's review: keyboard layouts (ผังแป้นพิมพ์) and keys (ปุ่ม) now have separate words, and Layout Fix is called แก้พิมพ์ผิดภาษา ([#77](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/77)).

### Fixed

- On phones, the Auto-detect and Mixed text labels stay on one line in every language; Mixed text moves to its own row when both don't fit ([#78](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/78)).

## [1.3.0] - 2026-12-08

### Added

- Share preview cards: links to either page unfurl with their own card in chat apps and social sites ([#60](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/60)).
- The version number in the page footer, from one constant shared with the offline cache ([#52](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/52)).

### Changed

- Typing stays instant in long text: a keystroke in 100 KB took up to 1.7 s on the Romaji page and now takes 25 ms or less; on a phone-speed CPU, 20 KB stays under 50 ms ([#58](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/58), [#66](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/66)).
- The mora strip shows the first 2,000 chunks and sums up the rest in one "+N more" chip ([#58](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/58)).
- The result is drawn one line at a time, so only the line you are typing in changes ([#58](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/58)).

### Fixed

- The layout pickers' screen-reader names now include the home-row preview they show ([#57](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/57)).
- Mixed text chips read their visible label first, then the hint ([#57](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/57)).
- On the Blueprint paper in dark mode, legends on much-used keys meet 4.5:1 contrast (they were 3.6:1) ([#57](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/57)).

Behind the scenes: browser tests for both pages in Chromium and WebKit, an accessibility audit and a speed guard now run on every pull request ([#56](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/56), [#68](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/68) to [#72](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/72)).

## [1.2.0] - 2026-12-01

Everything in the first roadmap.

### Added

- **Fifteen layouts:** English (US QWERTY, Dvorak, Colemak), Thai (Kedmanee), German, Russian, Ukrainian, French, Spanish, Hebrew, Greek, Arabic, Persian, Hindi (InScript) and Korean (2-set), with dead keys for Greek, French, German and Spanish, and Korean syllables built from their keys ([#26](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/26), [#32](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/32), [#39](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/39)).
- **Mixed text:** keeps the words that already look right and converts the rest, showing every decision so you can reverse it ([#37](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/37)).
- **Auto-detect between two Latin layouts,** or a clear "can't tell" ([#38](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/38)).
- **Interface in English, Thai and Japanese,** following the browser, with a choice in Display settings ([#36](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/36)).
- **Install as an app and use offline** ([#21](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/21), [#41](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/41)).
- **Shareable links** that open with the layout pair picked, never carrying your text ([#18](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/18)).
- **Keyboard shortcuts:** ⌘/Ctrl+Enter copies, ⌘/Ctrl+Shift+S swaps ([#22](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/22)).
- **Shift legends on the key map** for keys typed with Shift ([#17](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/17)).
- **Mora strip:** each romaji chunk above the kana it became ([#24](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/24)).
- **Bundled fonts** for every script, kanji and Hangul included, so the pages make no request to another site ([#16](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/16), [#34](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/34)).

### Changed

- Arabic لا is the B key, as Windows and macOS type it ([#33](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/33)).
- konnichiwa and konbanwa are spelled with は wherever they stand as a word ([#23](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/23)).

### Fixed

- A trailing `nn` gives one ん, as IME typists expect ([#15](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/15)).
- Key strikes follow the result through dead keys ([#31](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/pull/31)).
- Thai and Hebrew Shift rows match the real keyboards.

## [1.1.0] - 2026-11-18

Both tools redesigned.

### Added

- **Built around the mechanism:** a live keyboard key map on Layout Fix and a kana chart on Romaji → Kana light up what your text used, and the result types itself out.
- **Display settings:** Mode (System, Light, Dark) and Paper (Parchment, Carbon Copy, Ledger Green, Blueprint, Kraft), each paper in light and dark; saved choices from before carry over.
- **Styled layout pickers** with keyboard support and a home-row preview, and a new keycap logo.
- Engine tests and the project's STANDARDS, ROADMAP, PRODUCT and DESIGN documents.

### Fixed

- A quick second click during the theme wipe no longer closes the settings panel.

## [1.0.0] - 2026-10-23

The first release, as Layout Fix.

### Added

- **Layout Fix** converts text between keyboard layouts by matching physical key positions: English, Thai, German, Russian, Ukrainian, French, Spanish and Hebrew.
- **Romaji → Kana** converts typed Japanese romaji into hiragana or katakana.
- Static HTML, CSS and JavaScript, with no build step or package to install.

[Unreleased]: https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/compare/v1.5.0...HEAD

[1.5.0]: https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/compare/v1.3.0...v1.5.0

[1.3.0]: https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/compare/v1.2.0...v1.3.0

[1.2.0]: https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/compare/v1.1.0...v1.2.0

[1.1.0]: https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/compare/v1.0.0...v1.1.0

[1.0.0]: https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/releases/tag/v1.0.0
