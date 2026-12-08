# Graph Report - Oops-Wrong-Layout  (2026-12-08)

## Corpus Check
- 48 files · ~53,029 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 18 file(s) not represented in the graph (top: .woff2 11, (none) 5, .webmanifest 1)

## Summary
- 443 nodes · 553 edges · 34 communities (28 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d87f2fb8`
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
- package.json
- Product
- site.test.cjs
- bench.cjs
- serve.mjs
- phone-speed.spec.js
- checks.yml
- [1.0.0] - 2026-12-01

## God Nodes (most connected - your core abstractions)
1. `Components` - 16 edges
2. `@playwright/test` - 14 edges
3. `README` - 13 edges
4. `Project standards` - 12 edges
5. `paste()` - 9 edges
6. `Design System: Oops/Wrong Layout` - 9 edges
7. `Product` - 9 edges
8. `doConvert()` - 8 edges
9. `Contributor Covenant Code of Conduct` - 8 edges
10. `enhanceSelect()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `typeahead()` --indirect_call--> `typed()`  [INFERRED]
  custom-select.js → tests/browser/specs/helpers.js
- `Layout data` --references--> `composeHangul()`  [INFERRED]
  STANDARDS.md → layouts.js
- `Layout data` --references--> `splitHangul()`  [INFERRED]
  STANDARDS.md → layouts.js
- `Kana data` --references--> `romajiSegments()`  [INFERRED]
  STANDARDS.md → kana.js
- `Kana data` --references--> `romajiToKana()`  [INFERRED]
  STANDARDS.md → kana.js

## Import Cycles
- None detected.

## Communities (34 total, 6 thin omitted)

### Community 0 - "steps"
Cohesion: 0.08
Nodes (31): if, needs, runs-on, container, defaults, runs-on, steps, strategy (+23 more)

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
Cohesion: 0.17
Nodes (12): 1. Correction, 2. Warning, 3. Temporary Ban, 4. Permanent Ban, Attribution, Contributor Covenant Code of Conduct, Enforcement, Enforcement Guidelines (+4 more)

### Community 22 - "contact_links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 24 - "helpers.js"
Cohesion: 0.16
Nodes (14): @playwright/test, engines, widths, TAGS, announced(), expectNoOverflow(), modKey(), paste() (+6 more)

### Community 25 - "package.json"
Cohesion: 0.18
Nodes (11): @axe-core/playwright, description, devDependencies, @axe-core/playwright@^4.10.0, @playwright/test@1.65.0, name, private, scripts (+3 more)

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

### Community 31 - "checks.yml"
Cohesion: 0.20
Nodes (9): name, on, pull_request, push, workflow_dispatch, permissions, contents, branches (+1 more)

### Community 32 - "[1.0.0] - 2026-12-01"
Cohesion: 0.18
Nodes (10): [1.0.0] - 2026-12-01, [1.1.0] - 2026-12-08, Added, Added, Changed, Changed, Changelog, Fixed (+2 more)

## Knowledge Gaps
- **7 isolated node(s):** `Romaji-to-kana tests`, `Keyboard layout round-trip tests`, `Auto-detect conversion direction`, `Keyboard layout tables`, `Layout Fix page` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 255 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Project standards` connect `Layout Engine and Project Rules` to `layouts.js`, `Project Docs and Agent Notes`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **What connects `Romaji-to-kana tests`, `Keyboard layout round-trip tests`, `Auto-detect conversion direction` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.07526881720430108 - nodes in this community are weakly interconnected._
- **Why does `Design System: Oops/Wrong Layout` connect `Design System: Oops/Wrong Layout` to `Project Docs and Agent Notes`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `Layout Fix Page Logic` be split into smaller, more focused modules?**
  _Cohesion score 0.1206896551724138 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `helpers.js` to `package.json`, `serve.mjs`, `phone-speed.spec.js`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `Project Docs and Agent Notes` be split into smaller, more focused modules?**
  _Cohesion score 0.09462365591397849 - nodes in this community are weakly interconnected._