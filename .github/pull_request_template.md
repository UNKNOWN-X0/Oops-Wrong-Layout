## What changes

<!-- One or two sentences; link the issue it closes ("Closes #12"). -->

## Checks

- [ ] `node --test tests/*.test.cjs` passes
- [ ] Anything visible checked in Chromium and Safari (WebKit) at phone, tablet and desktop widths
- [ ] Layout data: 47 plain and 47 Shift characters from a named platform layout, no character twice, a known word in the tests
- [ ] New interface text in `i18n.js` in English, Thai and Japanese
- [ ] A new file the pages load is in `FILES` or `LAZY` in `sw.js`
- [ ] Typed text still never leaves the browser, and nothing loads from another site
- [ ] A line under `## [Unreleased]` in CHANGELOG.md if people will notice the change
- [ ] Docs (README, STANDARDS, DESIGN, PRODUCT) updated if behaviour changed
