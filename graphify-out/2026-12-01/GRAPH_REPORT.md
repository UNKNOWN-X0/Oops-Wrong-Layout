# Graph Report - Oops-Wrong-Layout  (2026-12-01)

## Corpus Check
- 22 files · ~30,296 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .woff2 5, (none) 4, .webmanifest 1)

## Summary
- 214 nodes · 241 edges · 18 communities (12 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `59867778`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- steps
- Layout Fix Page Logic
- Project Docs and Agent Notes
- Design System Overview
- Layout Engine and Project Rules
- Display Settings (Mode and Paper)
- Layout Fix Concepts
- Kana Lookup Table
- Romaji to Kana Concepts
- Engine Tests
- Roadmap
- sw.js
- Typed-Out Result and Copy
- Design Direction Contract
- Layout Picker (Custom Select)
- subset.py

## God Nodes (most connected - your core abstractions)
1. `Components` - 13 edges
2. `Project standards` - 11 edges
3. `Product` - 9 edges
4. `Design System: Oops/Wrong Layout` - 9 edges
5. `doConvert()` - 7 edges
6. `enhanceSelect()` - 7 edges
7. `README` - 7 edges
8. `Roadmap` - 6 edges
9. `onLayoutChange()` - 6 edges
10. `replay()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Layout data` --references--> `scriptScore()`  [INFERRED]
  STANDARDS.md → layouts.js
- `Google Fonts SIL Open Font License notices` --references--> `Dependency-free static browser tools`  [EXTRACTED]
  NOTICE.md → README.md
- `README` --references--> `Google Fonts SIL Open Font License notices`  [EXTRACTED]
  README.md → NOTICE.md
- `Layout Fix page` --implements--> `Layout Fix`  [EXTRACTED]
  index.html → README.md
- `Romaji to Kana page` --implements--> `Romaji to kana conversion`  [EXTRACTED]
  romaji.html → README.md

## Import Cycles
- None detected.

## Communities (18 total, 6 thin omitted)

### Community 0 - "steps"
Cohesion: 0.11
Nodes (18): runs-on, steps, jobs, checks, name, on, pull_request, push (+10 more)

### Community 1 - "Layout Fix Page Logic"
Cohesion: 0.15
Nodes (21): autoDetect(), calm, capLevel, caps, doConvert(), els, KB_ROWS, legend() (+13 more)

### Community 2 - "Project Docs and Agent Notes"
Cohesion: 0.10
Nodes (17): Local workflow, Project data, Project instructions, Google Fonts SIL Open Font License notices, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform (+9 more)

### Community 3 - "Design System Overview"
Cohesion: 0.06
Nodes (32): Buttons, Code Table (signature), Colors, Components, Copied Slip, Design System: Oops/Wrong Layout, Display Settings, Do: (+24 more)

### Community 4 - "Layout Engine and Project Rules"
Cohesion: 0.11
Nodes (14): LAYOUTS, scriptScore(), SLOTS, Accessibility, Checks, Code, Copy, Definition of done (+6 more)

### Community 5 - "Display Settings (Mode and Paper)"
Cohesion: 0.14
Nodes (14): btn, buildPanel(), darkQuery, memory, MODE_ICONS, MODES, motionOff(), panel (+6 more)

### Community 6 - "Layout Fix Concepts"
Cohesion: 0.40
Nodes (5): Layout Fix page, Auto-detect conversion direction, Keyboard layout tables, Layout Fix, Physical-key remapping

### Community 8 - "Romaji to Kana Concepts"
Cohesion: 0.67
Nodes (3): Hepburn conversion rules, Romaji to kana conversion, Romaji to Kana page

### Community 10 - "Engine Tests"
Cohesion: 0.08
Nodes (20): assert, fs, keys, KNOWN_WORDS, { LAYOUTS, SLOTS, convertText, keyUsage, scriptScore, romajiToKana, KANA_TABLE, SOKUON_CONSONANTS }, path, root, sandbox (+12 more)

### Community 11 - "Roadmap"
Cohesion: 0.29
Nodes (6): Direction, Later, Next, Not planned, Now, Roadmap

### Community 13 - "Typed-Out Result and Copy"
Cohesion: 0.36
Nodes (6): createTypewriter(), set(), show(), stop(), reducedMotion, splitGraphemes()

### Community 15 - "Layout Picker (Custom Select)"
Cohesion: 0.39
Nodes (7): enhanceSelect(), choose(), close(), open(), setActive(), sync(), typeahead()

## Knowledge Gaps
- **7 isolated node(s):** `Romaji-to-kana tests`, `Keyboard layout round-trip tests`, `Auto-detect conversion direction`, `Keyboard layout tables`, `Layout Fix page` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 128 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Design System: Oops/Wrong Layout` connect `Design System Overview` to `Project Docs and Agent Notes`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **What connects `Romaji-to-kana tests`, `Keyboard layout round-trip tests`, `Auto-detect conversion direction` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `Project standards` connect `Layout Engine and Project Rules` to `Project Docs and Agent Notes`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `Layout Fix Page Logic` be split into smaller, more focused modules?**
  _Cohesion score 0.14855072463768115 - nodes in this community are weakly interconnected._
- **Should `Project Docs and Agent Notes` be split into smaller, more focused modules?**
  _Cohesion score 0.10276679841897234 - nodes in this community are weakly interconnected._
- **Should `Design System Overview` be split into smaller, more focused modules?**
  _Cohesion score 0.0625 - nodes in this community are weakly interconnected._