# Graph Report - Oops-Wrong-Layout  (2026-12-01)

## Corpus Check
- 23 files · ~42,568 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: .woff2 11, (none) 4, .webmanifest 1)

## Summary
- 264 nodes · 316 edges · 19 communities (15 shown, 4 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `712eb72e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- steps
- Layout Fix Page Logic
- Project Docs and Agent Notes
- Layout Engine and Project Rules
- Display Settings (Mode and Paper)
- Layout Fix Concepts
- Kana Lookup Table
- Romaji to Kana Concepts
- layouts.js
- Engine Tests
- Components
- sw.js
- Typed-Out Result and Copy
- Design Direction Contract
- Layout Picker (Custom Select)
- subset.py
- Design System: Oops/Wrong Layout
- i18n.js

## God Nodes (most connected - your core abstractions)
1. `Components` - 16 edges
2. `Project standards` - 11 edges
3. `Design System: Oops/Wrong Layout` - 9 edges
4. `Product` - 9 edges
5. `doConvert()` - 8 edges
6. `enhanceSelect()` - 7 edges
7. `README` - 7 edges
8. `convertText()` - 6 edges
9. `Roadmap` - 6 edges
10. `onLayoutChange()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `Layout data` --references--> `splitHangul()`  [INFERRED]
  STANDARDS.md → layouts.js
- `Layout data` --references--> `composeHangul()`  [INFERRED]
  STANDARDS.md → layouts.js
- `Kana data` --references--> `romajiSegments()`  [INFERRED]
  STANDARDS.md → kana.js
- `Kana data` --references--> `romajiToKana()`  [INFERRED]
  STANDARDS.md → kana.js
- `Google Fonts SIL Open Font License notices` --references--> `Dependency-free static browser tools`  [EXTRACTED]
  NOTICE.md → README.md

## Import Cycles
- None detected.

## Communities (19 total, 4 thin omitted)

### Community 0 - "steps"
Cohesion: 0.11
Nodes (18): runs-on, steps, jobs, checks, name, on, pull_request, push (+10 more)

### Community 1 - "Layout Fix Page Logic"
Cohesion: 0.12
Nodes (25): autoDetect(), calm, capLevel, caps, doConvert(), els, flipped, JOINERS (+17 more)

### Community 2 - "Project Docs and Agent Notes"
Cohesion: 0.08
Nodes (23): Local workflow, Project data, Project instructions, Google Fonts SIL Open Font License notices, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform (+15 more)

### Community 4 - "Layout Engine and Project Rules"
Cohesion: 0.16
Nodes (14): hepburn(), romajiSegments(), romajiToKana(), WORD_EXCEPTIONS, Accessibility, Checks, Code, Copy (+6 more)

### Community 5 - "Display Settings (Mode and Paper)"
Cohesion: 0.14
Nodes (15): btn, buildPanel(), darkQuery, memory, MODE_ICONS, MODES, motionOff(), onPanelChange() (+7 more)

### Community 6 - "Layout Fix Concepts"
Cohesion: 0.40
Nodes (5): Layout Fix page, Auto-detect conversion direction, Keyboard layout tables, Layout Fix, Physical-key remapping

### Community 8 - "Romaji to Kana Concepts"
Cohesion: 0.67
Nodes (3): Hepburn conversion rules, Romaji to kana conversion, Romaji to Kana page

### Community 9 - "layouts.js"
Cohesion: 0.13
Nodes (18): applyDeadKeys(), composeHangul(), convertMixed(), convertText(), HANGUL, keyUsage(), LATIN_LANG, latinDirection() (+10 more)

### Community 10 - "Engine Tests"
Cohesion: 0.07
Nodes (26): assert, foldThrough(), fs, keys, KNOWN_WORDS, LATIN, { LAYOUTS, SLOTS, convertText, convertMixed, latinDirection, keyUsage, scriptScore, romajiToKana, romajiSegments, KANA_TABLE, SOKUON_CONSONANTS }, path (+18 more)

### Community 11 - "Components"
Cohesion: 0.12
Nodes (16): Buttons, Code Table (signature), Components, Copied Slip, Display Settings, Footer Credit, Inputs / Fields, Key Hint (+8 more)

### Community 13 - "Typed-Out Result and Copy"
Cohesion: 0.33
Nodes (8): createTypewriter(), set(), show(), stop(), hasMod(), reducedMotion, splitGraphemes(), wireCopy()

### Community 15 - "Layout Picker (Custom Select)"
Cohesion: 0.39
Nodes (7): enhanceSelect(), choose(), close(), open(), setActive(), sync(), typeahead()

### Community 16 - "subset.py"
Cohesion: 0.20
Nodes (4): jis_level1_kanji(), ks_hangul(), main(), unicodes()

### Community 18 - "Design System: Oops/Wrong Layout"
Cohesion: 0.11
Nodes (19): Colors, Design System: Oops/Wrong Layout, Do:, Do's and Don'ts, Don't:, Elevation & Depth, Hierarchy, Layout (+11 more)

### Community 19 - "i18n.js"
Cohesion: 0.27
Nodes (7): applyStrings(), browserLang(), isApple, LANG_NAMES, setLang(), STRINGS, t()

## Knowledge Gaps
- **7 isolated node(s):** `Romaji-to-kana tests`, `Keyboard layout round-trip tests`, `Auto-detect conversion direction`, `Keyboard layout tables`, `Layout Fix page` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 149 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Project standards` connect `Layout Engine and Project Rules` to `layouts.js`, `Project Docs and Agent Notes`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **What connects `Romaji-to-kana tests`, `Keyboard layout round-trip tests`, `Auto-detect conversion direction` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `Design System: Oops/Wrong Layout` connect `Design System: Oops/Wrong Layout` to `Project Docs and Agent Notes`, `Components`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `Layout Fix Page Logic` be split into smaller, more focused modules?**
  _Cohesion score 0.1206896551724138 - nodes in this community are weakly interconnected._
- **Why does `Layout data` connect `layouts.js` to `Layout Engine and Project Rules`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `Project Docs and Agent Notes` be split into smaller, more focused modules?**
  _Cohesion score 0.07586206896551724 - nodes in this community are weakly interconnected._