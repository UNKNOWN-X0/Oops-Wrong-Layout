# Roadmap

Where Oops/Wrong Layout is heading. These are directions, not promises: every item has an issue with its plan, says why it matters and what "done" looks like, and every item has to meet [STANDARDS.md](STANDARDS.md) and its invariants. Items are ordered by value for the effort.

## Direction

Keep both tools small, instant and honest about how they work, and make the mechanism visible: the key map and kana chart are the product's identity, so new work should show *why* a character became another, not just the result. Stay static and private: no accounts, no servers, no tracking.

## Now

Reach more people, and handle mixed text.

**Interface in Thai and Japanese** (stated 2026-11-12, [#11](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/11)). The people most likely to mistype are bilingual; offering the interface in Thai and Japanese (labels, notes, messages) follows from that. *Done when* the language follows the browser with a manual override in Display settings.

**Per-line auto-detect** (stated 2026-11-12, [#12](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/12)). Detect direction per line or per word for mixed text where only part was typed in the wrong layout. This is the first feature that guesses, so it must show what it decided and let the user undo it.

## Next

Round out the scripts already supported.

**Check installing in Safari and on a phone** (stated 2026-12-01, [#30](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/30)). Install was checked only in Chromium; add to Dock in macOS Safari, add to Home Screen on iOS, and install on Android, then fix what turns up. *Done when* all three install with the right icon and name and load offline. Needs real devices, so the owner runs it.

**Kanji in the bundled font** (stated 2026-12-01, [#19](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/19)). The bundled Noto Sans JP holds kana only, so pasted kanji render in the system font. Ship the Jōyō kanji as their own lazily loaded file, or document the fallback. *Done when* kanji render in the bundled face without slowing kana-only pages, or the README states the fallback.

## Later

New engines.

**Auto-detect for two Latin layouts** (stated 2026-12-01, [#29](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/29)). English, Dvorak, Colemak, German, French and Spanish share a script, so auto-detect cannot tell their direction. A small, inspectable letter-pair statistic could, as long as it says so when it cannot tell. *Done when* sentences between any two Latin layouts detect correctly or say they cannot.

**Korean (2-set) engine** (stated 2026-12-01, [#20](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/20)). Split from More layouts: Korean composes jamo into syllable blocks, so it needs its own pure engine and design before it is promised. *Done when* a design is agreed and, if built, `gksrmf` ↔ 한글 round-trips with tests.

## Not planned

- **Pinyin → hanzi** and any dictionary-based conversion: it needs a dictionary and a candidate picker, a different kind of tool (see the Romaji page notes).
- **Accounts, cloud sync or saving history:** they break the privacy invariant for little gain.
- **A framework rewrite or build step:** the zero-dependency, open-from-disk promise is part of the product.
