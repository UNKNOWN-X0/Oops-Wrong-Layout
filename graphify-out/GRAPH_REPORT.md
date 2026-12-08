# Graph Report - Oops-Wrong-Layout  (2026-12-08)

## Corpus Check
- 49 files · ~53,698 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 18 file(s) not represented in the graph (top: .woff2 11, (none) 5, .webmanifest 1)

## Summary
- 452 nodes · 567 edges · 33 communities (27 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8554437b`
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
- engines.test.cjs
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
- helpers.js
- Components
- Product
- site.test.cjs
- bench.cjs
- serve.mjs
- phone-speed.spec.js
- Changelog

## God Nodes (most connected - your core abstractions)
1. `Components` - 17 edges
2. `@playwright/test` - 15 edges
3. `README` - 13 edges
4. `Project standards` - 12 edges
5. `Design System: Oops/Wrong Layout` - 9 edges
6. `paste()` - 9 edges
7. `Product` - 9 edges
8. `doConvert()` - 8 edges
9. `result()` - 8 edges
10. `Contributor Covenant Code of Conduct` - 8 edges

## Surprising Connections (you probably didn't know these)
- `typeahead()` --indirect_call--> `typed()`  [INFERRED]
  custom-select.js → tests/browser/specs/helpers.js
- `Kana data` --references--> `romajiSegments()`  [INFERRED]
  STANDARDS.md → kana.js
- `Kana data` --references--> `romajiToKana()`  [INFERRED]
  STANDARDS.md → kana.js
- `Layout data` --references--> `composeHangul()`  [INFERRED]
  STANDARDS.md → layouts.js
- `Layout data` --references--> `splitHangul()`  [INFERRED]
  STANDARDS.md → layouts.js

## Import Cycles
- None detected.

## Communities (33 total, 6 thin omitted)

### Community 0 - "steps"
Cohesion: 0.05
Nodes (40): if, needs, runs-on, container, defaults, runs-on, steps, strategy (+32 more)

### Community 1 - "Layout Fix Page Logic"
Cohesion: 0.12
Nodes (25): autoDetect(), calm, capLevel, caps, doConvert(), els, flipped, JOINERS (+17 more)

### Community 2 - "Project Docs and Agent Notes"
Cohesion: 0.09
Nodes (21): Local workflow, Project data, Project instructions, Contributing, Report a problem, Send a change, Google Fonts SIL Open Font License notices, Romaji-to-kana tests (+13 more)

### Community 3 - "attributes"
Cohesion: 0.12
Nodes (15): description, label, options, placeholder, value, body, attributes, id (+7 more)

### Community 4 - "Layout Engine and Project Rules"
Cohesion: 0.15
Nodes (15): hepburn(), romajiSegments(), romajiToKana(), WORD_EXCEPTIONS, Accessibility, Checks, Code, Copy (+7 more)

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
Nodes (19): applyDeadKeys(), composeHangul(), convertMixed(), convertText(), HANGUL, keystrokes(), keyUsage(), LATIN_LANG (+11 more)

### Community 10 - "engines.test.cjs"
Cohesion: 0.12
Nodes (15): assert, foldThrough(), fs, keys, KNOWN_WORDS, LATIN, { LAYOUTS, SLOTS, convertText, convertMixed, latinDirection, keyUsage, scriptScore, romajiToKana, romajiSegments, KANA_TABLE, SOKUON_CONSONANTS }, path (+7 more)

### Community 11 - "attributes"
Cohesion: 0.12
Nodes (15): description, label, options, placeholder, value, body, attributes, id (+7 more)

### Community 13 - "Typed-Out Result and Copy"
Cohesion: 0.29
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

### Community 20 - "feature-request.yml"
Cohesion: 0.14
Nodes (13): description, label, value, body, attributes, id, type, validations (+5 more)

### Community 21 - "Contributor Covenant Code of Conduct"
Cohesion: 0.17
Nodes (12): 1. Correction, 2. Warning, 3. Temporary Ban, 4. Permanent Ban, Attribution, Contributor Covenant Code of Conduct, Enforcement, Enforcement Guidelines (+4 more)

### Community 22 - "contact_links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 24 - "helpers.js"
Cohesion: 0.10
Nodes (25): @axe-core/playwright, @playwright/test, description, devDependencies, @axe-core/playwright@^4.10.0, @playwright/test@1.65.0, name, private (+17 more)

### Community 25 - "Components"
Cohesion: 0.12
Nodes (17): Buttons, Code Table (signature), Components, Copied Slip, Display Settings, Footer Credit, Inputs / Fields, Key Hint (+9 more)

### Community 26 - "Product"
Cohesion: 0.22
Nodes (9): Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles, Product Purpose (+1 more)

### Community 27 - "site.test.cjs"
Cohesion: 0.15
Nodes (11): assert, cached, fs, lazy, localRefs(), path, read(), root (+3 more)

### Community 28 - "bench.cjs"
Cohesion: 0.18
Nodes (7): { convertText, convertMixed, keyUsage, romajiSegments }, fs, path, root, rows, sandbox, vm

### Community 29 - "serve.mjs"
Cohesion: 0.18
Nodes (5): root, server, port, root, types

### Community 30 - "phone-speed.spec.js"
Cohesion: 0.67
Nodes (3): measure(), measured(), PAGES

### Community 32 - "Changelog"
Cohesion: 0.12
Nodes (16): [1.0.0] - 2026-10-23, [1.1.0] - 2026-11-18, [1.2.0] - 2026-12-01, [1.3.0] - 2026-12-08, Added, Added, Added, Added (+8 more)

## Knowledge Gaps
- **7 isolated node(s):** `Romaji-to-kana tests`, `Keyboard layout round-trip tests`, `Auto-detect conversion direction`, `Keyboard layout tables`, `Layout Fix page` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 260 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Project standards` connect `Layout Engine and Project Rules` to `layouts.js`, `Project Docs and Agent Notes`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **What connects `Romaji-to-kana tests`, `Keyboard layout round-trip tests`, `Auto-detect conversion direction` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.054878048780487805 - nodes in this community are weakly interconnected._
- **Why does `Design System: Oops/Wrong Layout` connect `Design System: Oops/Wrong Layout` to `Components`, `Project Docs and Agent Notes`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `Layout Fix Page Logic` be split into smaller, more focused modules?**
  _Cohesion score 0.1206896551724138 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `helpers.js` to `serve.mjs`, `phone-speed.spec.js`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `Project Docs and Agent Notes` be split into smaller, more focused modules?**
  _Cohesion score 0.09462365591397849 - nodes in this community are weakly interconnected._