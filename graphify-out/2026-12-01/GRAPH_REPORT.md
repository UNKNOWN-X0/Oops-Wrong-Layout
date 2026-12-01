# Graph Report - Oops-Wrong-Layout  (2026-12-01)

## Corpus Check
- 31 files · ~45,472 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: .woff2 11, (none) 4, .webmanifest 1)

## Summary
- 341 nodes · 392 edges · 24 communities (19 shown, 5 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a504ede1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- steps
- Layout Fix Page Logic
- Project Docs and Agent Notes
- attributes
- Layout Engine and Project Rules
- Display Settings (Mode and Paper)
- Layout Fix Concepts
- Kana Lookup Table
- Romaji to Kana Concepts
- layouts.js
- Engine Tests
- attributes
- sw.js
- Typed-Out Result and Copy
- Design Direction Contract
- Layout Picker (Custom Select)
- subset.py
- Design System: Oops/Wrong Layout
- i18n.js
- feature-request.yml
- Contributor Covenant Code of Conduct
- contact_links
- pull_request_template.md

## God Nodes (most connected - your core abstractions)
1. `Components` - 16 edges
2. `Project standards` - 11 edges
3. `Design System: Oops/Wrong Layout` - 9 edges
4. `Product` - 9 edges
5. `doConvert()` - 8 edges
6. `Contributor Covenant Code of Conduct` - 8 edges
7. `enhanceSelect()` - 7 edges
8. `README` - 7 edges
9. `Roadmap` - 6 edges
10. `onLayoutChange()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `Kana data` --references--> `romajiSegments()`  [INFERRED]
  STANDARDS.md → kana.js
- `Kana data` --references--> `romajiToKana()`  [INFERRED]
  STANDARDS.md → kana.js
- `Layout data` --references--> `composeHangul()`  [INFERRED]
  STANDARDS.md → layouts.js
- `Layout data` --references--> `splitHangul()`  [INFERRED]
  STANDARDS.md → layouts.js
- `Google Fonts SIL Open Font License notices` --references--> `Dependency-free static browser tools`  [EXTRACTED]
  NOTICE.md → README.md

## Import Cycles
- None detected.

## Communities (24 total, 5 thin omitted)

### Community 0 - "steps"
Cohesion: 0.11
Nodes (18): runs-on, steps, jobs, checks, name, on, pull_request, push (+10 more)

### Community 1 - "Layout Fix Page Logic"
Cohesion: 0.12
Nodes (25): autoDetect(), calm, capLevel, caps, doConvert(), els, flipped, JOINERS (+17 more)

### Community 2 - "Project Docs and Agent Notes"
Cohesion: 0.06
Nodes (30): Local workflow, Project data, Project instructions, Contributing, Report a problem, Send a change, Google Fonts SIL Open Font License notices, Capabilities and Constraints (+22 more)

### Community 3 - "attributes"
Cohesion: 0.12
Nodes (15): description, label, options, placeholder, value, body, attributes, id (+7 more)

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

### Community 11 - "attributes"
Cohesion: 0.12
Nodes (15): description, label, options, placeholder, value, body, attributes, id (+7 more)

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
Cohesion: 0.06
Nodes (35): Buttons, Code Table (signature), Colors, Components, Copied Slip, Design System: Oops/Wrong Layout, Display Settings, Do: (+27 more)

### Community 19 - "i18n.js"
Cohesion: 0.27
Nodes (7): applyStrings(), browserLang(), isApple, LANG_NAMES, setLang(), STRINGS, t()

### Community 20 - "feature-request.yml"
Cohesion: 0.14
Nodes (13): description, label, value, body, attributes, id, type, validations (+5 more)

### Community 21 - "Contributor Covenant Code of Conduct"
Cohesion: 0.15
Nodes (12): 1. Correction, 2. Warning, 3. Temporary Ban, 4. Permanent Ban, Attribution, Contributor Covenant Code of Conduct, Enforcement, Enforcement Guidelines (+4 more)

### Community 22 - "contact_links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

## Knowledge Gaps
- **7 isolated node(s):** `Romaji-to-kana tests`, `Keyboard layout round-trip tests`, `Auto-detect conversion direction`, `Keyboard layout tables`, `Layout Fix page` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 204 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Project standards` connect `Layout Engine and Project Rules` to `layouts.js`, `Project Docs and Agent Notes`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **What connects `Romaji-to-kana tests`, `Keyboard layout round-trip tests`, `Auto-detect conversion direction` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `Design System: Oops/Wrong Layout` connect `Design System: Oops/Wrong Layout` to `Project Docs and Agent Notes`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `Layout Fix Page Logic` be split into smaller, more focused modules?**
  _Cohesion score 0.1206896551724138 - nodes in this community are weakly interconnected._
- **Why does `Layout data` connect `layouts.js` to `Layout Engine and Project Rules`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `Project Docs and Agent Notes` be split into smaller, more focused modules?**
  _Cohesion score 0.0620782726045884 - nodes in this community are weakly interconnected._