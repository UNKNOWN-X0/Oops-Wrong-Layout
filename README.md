# Oops Wrong Layout

<img src="icons/icon-512.png" alt="" width="96" align="right">

[![Checks](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/actions/workflows/checks.yml/badge.svg)](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/actions/workflows/checks.yml)
[![Live site](https://img.shields.io/badge/live%20site-GitHub%20Pages-2ea44f?logo=github)](https://unknown-x0.github.io/Oops-Wrong-Layout/)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Two small, dependency-free browser tools for a keyboard gone wrong: fix text typed under the wrong keyboard layout, or turn Japanese romaji into kana. Everything runs in your browser.

**[Open Oops/Wrong Layout →](https://unknown-x0.github.io/Oops-Wrong-Layout/)**

![Oops/Wrong Layout](assets/preview.png)

## Features

- **Layout Fix (`index.html`):** undoes text typed in the wrong keyboard layout, across fifteen layouts.
- **Romaji → Kana (`romaji.html`):** converts typed Japanese romaji into hiragana or katakana, and kana back into romaji.
- **The mechanism on screen:** Layout Fix shows a live key map, each key carrying the character you typed (top-left) and the one you meant (bottom-right), with the keys your text used lit up; a key you mostly typed with Shift shows its Shift characters; Romaji → Kana shows a mora strip, each romaji chunk above the kana it became (small っ and ん included), and lights the kana in your result on a kana chart.
- **Mixed text:** when only some words were typed in the wrong layout, keeps the ones that already look right, shows every decision, and lets you reverse each.
- **Paste in one tap:** a Paste button under the input box reads the clipboard and converts it; the text stays in your browser.
- **Typed out, like a typewriter:** pasted text types itself into the result while the matching keys strike; Copy confirms with a check and a small "Copied" slip.
- **Display settings:** Mode (System, Light, Dark), Paper (Parchment, Carbon Copy, Ledger Green, Blueprint, Kraft), each paper in light and dark, and Language, remembered on your device.
- **In English, Thai and Japanese:** the interface follows your browser's language, with a manual choice in Display settings.
- **Install it, use it offline:** both tools install as an app on phones and desktops and keep working without a connection.
- **Made for every screen:** on phones the keyboard splits into two half-boards; everything works by keyboard and with reduced motion.

## Getting started

### Use it online

Open the [live site](https://unknown-x0.github.io/Oops-Wrong-Layout/).

### Run it yourself

Open `index.html` (Layout Fix) or `romaji.html` (Romaji → Kana) directly in a browser. Both are static pages: no npm install, no bundler, no framework.

```sh
git clone https://github.com/UNKNOWN-X0/Oops-Wrong-Layout.git
open Oops-Wrong-Layout/index.html
```

## Usage

### Layout Fix

Typed a whole sentence in the wrong keyboard layout and only noticed at the end? Paste the garbled result, tell it which two layouts were involved, and it reconstructs what you meant to type.

**How it works:** every layout table maps _physical key positions_ to characters. Converting a piece of text just means: for each character, find the physical key that produced it in the layout you were typing in, then read off what that same key produces in the layout you meant to use. It's the same trick tools like Punto Switcher use — no dictionaries, no guessing, purely mechanical and reversible.

```text
"l;ylfu"  typed as US-QWERTY, meant as Thai   →  "สวัสดี"
"ghbdtn"  typed as US-QWERTY, meant as Russian →  "привет"
```

#### Supported layouts

English (US QWERTY, Dvorak, Colemak) · Thai (Kedmanee) · German (QWERTZ) · Russian (ЙЦУКЕН) · Ukrainian (ЙЦУКЕН) · French (AZERTY) · Spanish (QWERTY ES) · Hebrew · Greek · Arabic · Persian · Hindi (InScript) · Korean (2-set)

#### Using it

1. Paste the garbled text into box **A**.
2. Set **Typed as** and **Should have been** to the two layouts involved. Each picker previews the layout's home-row keys (a s d f g on that layout).
3. The fix types itself out as you go, and the key map below lights up the keys your text used. Click **Auto-detect direction** if you're not sure which way round the layouts go.

**Only some words mistyped?** Turn on **Mixed text** (Auto-detect does it for you when the text holds both kinds). Words that already read as the layout you meant are kept and the rest converted, line by line and word by word. Each part shows under the boxes as *kept* or *converted*; select one to reverse it. It judges by script, so it cannot tell two Latin layouts apart.
4. Click **Copy**, or press ⌘/Ctrl + Enter. ⌘/Ctrl + Shift + S swaps the two layouts. Both are announced to screen readers and listed in the page notes; the Romaji page has the same copy shortcut.

The address bar keeps the chosen pair (`index.html?from=us&to=thai`), so you can send someone a link that opens with the right layouts picked. Only the two layout names go in the link, never your text.

### Romaji → Kana

Type Japanese the way you would on any English keyboard; get proper kana back.

```text
konnichiwa  →  こんにちは
kitte       →  きって      (doubled consonant → small っ)
gen'in      →  げんいん    (apostrophe forces an explicit ん)
kyuuto      →  キュート    (katakana contracts repeated vowels into ー)
ra-men      →  ラーメン    (a hyphen straight after kana → ー)
```

Handles the standard Hepburn conventions: doubled consonants → small tsu, ん before a consonant or at word-end (a trailing `nn` is also one ん), `n'` for an explicit ん before a vowel or y, a doubled `n` for ん before an n syllable (`kanna` → かんな), and — in katakana only — repeated vowels contract into the long-vowel mark. `tch` gives a small tsu too (`matcha` → まっちゃ).

The spellings Japanese keyboards accept work as well, checked against the table of [Mozc](https://github.com/google/mozc), Google's open-source input method: `si` し, `tu` つ, `hu` ふ, `zya` じゃ, `thi` てぃ, `wi` うぃ, and small kana with `x` or `l` in front (`xa` ぁ, `xtu` っ). A hyphen straight after kana becomes ー, so `tanaka-san` gives たなかーさん, as it does in an input method; anywhere else (`3-4`) it stays a hyphen.

**Kana → Romaji.** The Direction switch reads hiragana and katakana back as Hepburn: `きって` → `kitte`, `げんいん` → `gen'in`, `ラーメン` → `raamen`. The result converts back to the same kana, with a few exceptions: `ぢ` and `づ` read `ji` and `zu` and come back as `じ` and `ず`; a `ー` in hiragana comes back as a vowel; and a doubled vowel in katakana comes back as `ー`. `こんにちは` and `こんばんは` are read with *wa* only when they stand alone. Kanji stay as they are, since reading them needs a dictionary.

**Why no Mandarin pinyin?** Kana conversion works because romaji → kana is a direct, one-to-one mapping. Pinyin isn't: a single syllable maps to several unrelated Chinese characters (`ma` → 妈 / 麻 / 马 / 骂, depending on tone and meaning), so a real converter needs a dictionary and a candidate picker — a genuinely different kind of tool, not an extension of this one.

### Known limitations

- **Only two levels per key.** Each layout holds a key's unshifted and shifted characters, which match the xkeyboard-config definitions for every layout (the new ones were read straight from its `symbols` files: `gr`, `ara`, `ir(pes)`, `in(deva)`, `us(dvorak)`, `us(colemak)`; Arabic's lam-alef keys follow Windows and macOS instead, see below). AltGr characters (German `@ € {}`, French `€ ~ #`, Spanish `@ #`) are not modelled, so text typed with AltGr passes through unconverted. Ukrainian Shift + ` gives ₴, as Microsoft's "Ukrainian (Enhanced)" layout does (xkeyboard-config has ʼ there).
- **Korean builds syllables.** Korean 2-set keys type jamo and the keyboard assembles them into syllable blocks, so `gksrmf` converts to 한글 and back. Compound vowels and finals are two keys (ㅘ = `hk`, 닭 = `ekfr`), and a doubled consonant comes only from Shift (ㄲ = `R`): typing `rr` gives ㄱㄱ, not ㄲ, so every syllable has exactly one key sequence. Shift changes only Q W E R T O P, so capitals elsewhere come back lower-case. The key table follows libhangul's two-set keyboard, since xkeyboard-config leaves Hangul to the input method.
- **Accents use dead keys.** Accented letters that a keyboard types with a dead key convert as the keys pressed, and those keys convert back into the accented letter: Greek `άλφα` ↔ `;alfa` (Shift + `;` gives the dialytika, ϊ), French `fête` ↔ `f[ete`, German `Café` ↔ `Caf=e`, Spanish `canción` ↔ `canci'on`. A dead key typed before a letter it cannot accent stays as its mark. On Greek, Shift + W is ΅ as on Windows Greek, because xkeyboard-config repeats Σ there and a repeated character would make conversion ambiguous.
- **Arabic لا is one key.** As on Windows and macOS, the B key types لا as two letters (Shift + T, G, B give لإ, لأ, لآ), so `about` typed on an Arabic keyboard (شلاخعف) converts back to `about`. The cost is that an English `gh` typed as ل then ا also reads back as `b`, because the two are the same text. The single ligatures some Linux setups type (ﻻ ﻷ ﻹ ﻵ) are read as the same keys.
- **Latin to Latin.** English, Dvorak, Colemak, German, French and Spanish share a script, so for them Auto-detect reads both ways and scores each against a short, fixed table of that language's most common letter pairs. It only decides with a clear margin and otherwise says it can't tell. US or German against French usually stays unsure: AZERTY's a/q and z/w swaps read the same both ways, so only the language would tell them apart.
- **A couple of very common Japanese words** (こんにちは, こんばんは) are spelled with は rather than phonetic わ; these are handled as explicit whole-word exceptions since no phonetic rule can derive them. They apply to each word, so `konnichiwa sensei` gives こんにちは せんせい; a longer word that only starts the same (`konnichiwasan`) is spelled phonetically.

Spot something off? Open an issue or PR.

## Privacy

Nothing you type is stored or sent anywhere: both conversions run in your browser. Your Mode, Paper and Language choices are kept in the browser's local storage. The Layout Fix address holds the two chosen layout names and nothing else. The fonts ship with the site, so the pages make no request to anyone else. To work offline, the browser keeps a copy of the site's own files (never your text).

## Development

### Adding a layout

Every layout in `layouts.js` is two 47-character arrays — `unshifted` and `shifted` — lined up against the shared `SLOTS` physical-key order. Drop a new entry into the `LAYOUTS` object with your layout's characters in the same 47 positions and it shows up in both pickers and on the key map automatically. [STANDARDS.md](STANDARDS.md#layout-data) lists what a new layout ships with (tests, script detection, docs).

## Tests

The conversion engines have tests that run with Node 18 or newer and need no install:

```sh
node --test tests/*.test.cjs
```

They check that every layout covers all 47 keys with no duplicate characters; a known word for every layout, both ways; seeded random round trips between every pair of layouts; that a character keeps its Shift level; pass-through of off-keyboard and AltGr characters; auto-detect scoring; every kana table entry on its own in hiragana and katakana; and each spelling rule from the Romaji page notes (small tsu, ん, `n'`, doubled n, long vowels, the は exceptions). The interface has its own browser tests in `tests/browser/` (Playwright, dev tooling only, so the site stays dependency-free), covering both pages in Chromium and WebKit at phone, tablet and desktop widths:

```sh
npm ci --prefix tests/browser && npx --prefix tests/browser playwright install chromium webkit
npm test --prefix tests/browser
```

`node tests/bench.cjs` times the conversion engines on 1, 20 and 100 KB of text. Both suites run on every pull request; [STANDARDS.md](STANDARDS.md#definition-of-done) has the full definition of done.

The **Checks** workflow runs them, plus a syntax check of every script, on each push and pull request to `main`, so a broken mapping table cannot reach the live site. If you change a mapping table, run the tests before opening a PR.

## Project structure

```text
index.html          Layout Fix page
romaji.html         Romaji → Kana page (its page script is inline)
style.css           shared styling: five papers, each in light and dark
version.js          the release version: the footer shows it, the offline cache is named after it
i18n.js             interface strings in English, Thai and Japanese (both pages)
theme.js            Display settings: Mode, Paper and Language
custom-select.js    styled layout pickers (the hidden <select> keeps the value)
typewriter.js       typed-out result, key strikes and Copy (both pages)
offline.js          registers the service worker (both pages)
sw.js               service worker: caches the site so it works offline
manifest.webmanifest  install name, colours and icons
script.js           Layout Fix wiring and the key map
layouts.js          keyboard layout tables + conversion engine
kana-data.js        romaji → kana lookup table (Hepburn and keyboard spellings)
kana.js             romaji → kana and kana → romaji conversion engine
fonts/              bundled font subsets (Latin, Cyrillic, Greek, Thai, Hebrew, Arabic, Devanagari, kana, kanji, Hangul), their licences, and subset.py to rebuild them
icons/              keycap logo: favicon.svg plus PNG sizes
tests/              engine tests (Node's built-in runner)
assets/preview.png  Screenshot for this README
assets/og-*.png     share preview cards (og:image); assets/og/card.html is their source,
                    re-rendered with tests/browser/render-cards.mjs
```

## Project documents

| File | What it covers |
| --- | --- |
| [PRODUCT.md](PRODUCT.md) | Who the tools are for and what they must never claim |
| [DESIGN.md](DESIGN.md) | The visual system: tokens, type, components, motion |
| [STANDARDS.md](STANDARDS.md) | Engineering and quality rules, and the definition of done |
| [CHANGELOG.md](CHANGELOG.md) | What changed in each release |
| [ROADMAP.md](ROADMAP.md) | Where the project is heading next, with an issue per item |
| [NOTICE.md](NOTICE.md) | Third-party font and logo-glyph licences |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to report a problem or send a change |
| [SECURITY.md](SECURITY.md) | How to report a privacy or security problem privately |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | How people treat each other here |

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md) says how to report a wrong mapping, a bug or an idea (issue forms for each) and how to send a change; [STANDARDS.md](STANDARDS.md) has the rules and the checks it must pass. `main` is protected, so every change goes in through a pull request with the Checks workflow passing. Privacy or security problems go through [SECURITY.md](SECURITY.md), not public issues. Ideas for what to build next are in [ROADMAP.md](ROADMAP.md).

## License

MIT — see [LICENSE](LICENSE). Third-party font licensing is in [NOTICE.md](NOTICE.md).
