# Roadmap

Where Oops/Wrong Layout is heading. These are directions, not promises: every item has an issue with its plan, says why it matters and what "done" looks like, and every item has to meet [STANDARDS.md](STANDARDS.md) and its invariants. Items are ordered by value for the effort.

## Direction

Keep both tools small, instant and honest about how they work, and make the mechanism visible: the key map and kana chart are the product's identity, so new work should show *why* a character became another, not just the result. Stay static and private: no accounts, no servers, no tracking.

## Now

Faster hands, and Japanese spelled right in sentences.

**Keyboard shortcuts** (stated 2026-11-12, [#7](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/7)). ⌘/Ctrl+Enter to copy the result, ⌘/Ctrl+Shift+S to swap layouts, shown in a small hint. *Done when* every shortcut is announced and listed in the page notes.

**Sentence-aware kana exceptions** (stated 2026-11-12, [#8](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/8)). `konnichiwa` becomes こんにちは only when it is the whole input; inside a sentence it is spelled phonetically. Applying the whole-word exceptions per word fixes that without changing the Hepburn rules. *Done when* `konnichiwa sensei` gives こんにちは せんせい.

## Next

Make the tools better at their job.

**More layouts** (stated 2026-11-12, [#9](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/9)). Greek, Arabic, Persian, Hindi (InScript), Dvorak and Colemak are direct position maps and fit the existing 47-key model. Korean (2-set) needs syllable composition and is scoped on its own ([#20](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/20)).

**Mora strip on the Romaji page** (stated 2026-11-12, [#10](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/10)). The direction contract planned a strip showing each romaji chunk above its kana. It needs `kana.js` to expose its segmentation (a list of `[romaji, kana]` pairs) instead of only the final string. *Done when* the strip and the output always agree, including sokuon and ん.

## Later

Reach more people.

**Interface in Thai and Japanese** (stated 2026-11-12, [#11](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/11)). The people most likely to mistype are bilingual; offering the interface in Thai and Japanese (labels, notes, messages) follows from that. *Done when* the language follows the browser with a manual override in Display settings.

**Per-line auto-detect** (stated 2026-11-12, [#12](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/12)). Detect direction per line or per word for mixed text where only part was typed in the wrong layout. This is the first feature that guesses, so it must show what it decided and let the user undo it.

**Kanji in the bundled font** (stated 2026-12-01, [#19](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/19)). The bundled Noto Sans JP holds kana only, so pasted kanji render in the system font. Ship the Jōyō kanji as their own lazily loaded file, or document the fallback. *Done when* kanji render in the bundled face without slowing kana-only pages, or the README states the fallback.

**Korean (2-set) engine** (stated 2026-12-01, [#20](https://github.com/UNKNOWN-X0/Oops-Wrong-Layout/issues/20)). Split from More layouts: Korean composes jamo into syllable blocks, so it needs its own pure engine and design before it is promised. *Done when* a design is agreed and, if built, `gksrmf` ↔ 한글 round-trips with tests.

## Not planned

- **Pinyin → hanzi** and any dictionary-based conversion: it needs a dictionary and a candidate picker, a different kind of tool (see the Romaji page notes).
- **Accounts, cloud sync or saving history:** they break the privacy invariant for little gain.
- **A framework rewrite or build step:** the zero-dependency, open-from-disk promise is part of the product.
