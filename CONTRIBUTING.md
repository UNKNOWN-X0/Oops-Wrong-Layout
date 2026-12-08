# Contributing

Thanks for helping. Oops/Wrong Layout is two small browser tools: Layout Fix undoes text typed in the wrong keyboard layout, and Romaji → Kana turns romaji into hiragana or katakana. Three things about it matter most, and every change has to keep them true:

- **Mechanical, not guessed.** A conversion follows key positions or explicit spelling rules. The only guesses (Auto-detect, Mixed text) say what they decided and can be reversed.
- **Private.** Nothing typed or pasted leaves the browser. There are no accounts, no analytics and no requests to other sites.
- **Static.** Plain HTML, CSS and JavaScript with no build step, and both pages work when opened straight from disk.

The most useful contributions are a key that converts wrong, a missing layout, a spelling rule that misfires, or a fix to the Thai or Japanese interface wording.

## Report a problem

- **A key converts to the wrong character:** open a [wrong mapping](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/new?template=wrong-mapping.yml) issue. Name the layout, the key (or the character), what it gave and what the real keyboard types, and where that comes from: xkeyboard-config, a Windows or macOS layout, or a photo of the keyboard.
- **Something else is broken:** open a [bug report](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/new?template=bug-report.yml) with the page, the two layouts, the browser and what you saw. Please make up a sample text rather than pasting anything private.
- **An idea or a new layout:** open a [feature request](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/new?template=feature-request.yml). [ROADMAP.md](ROADMAP.md) shows what is planned and what is not (no dictionary-based conversion, no accounts, no build step).
- **A privacy or security problem** (for example a way for typed text to leave the browser): see [SECURITY.md](SECURITY.md). Do not open a public issue.

## Send a change

1. Read [STANDARDS.md](STANDARDS.md) for the rules and the definition of done, [PRODUCT.md](PRODUCT.md) for what the tools must never claim, and [DESIGN.md](DESIGN.md) before changing anything visible.
2. Make the change on a branch.
3. Run the checks. They need Node 18 or newer and no install:

   ```sh
   node --test tests/*.test.cjs
   ```

   For anything visible, also look at both pages in Chromium and Safari (WebKit) at phone, tablet and desktop widths.
4. Follow the matching rules:
   - **A layout change:** 47 plain and 47 Shift characters matching a named platform layout, no character twice, and a known word in the tests ([STANDARDS.md](STANDARDS.md#layout-data)).
   - **Interface text:** every string lives in `i18n.js` in English, Thai and Japanese.
   - **A new file the pages load:** add it to `FILES` (or `LAZY`) in `sw.js`, or the offline test fails.
   - **Anything people will notice:** add a line under `## [Unreleased]` in [CHANGELOG.md](CHANGELOG.md).
5. Open a pull request against `main`. `main` is protected: changes go in only through a pull request whose **Checks** workflow passes: script syntax, engine and site tests, no requests to other sites, and the browser suite in Chromium and WebKit.

By contributing you agree that your contribution is licensed under the [MIT License](LICENSE). Bundled fonts keep their own licences ([NOTICE.md](NOTICE.md)). Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).
