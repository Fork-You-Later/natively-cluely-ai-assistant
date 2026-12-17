# Graph Report - natively-cluely-ai-assistant  (2026-12-18)

## Corpus Check
- 5487 files · ~12,679,147 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 301 file(s) not represented in the graph (top: .jsonl 79, .woff2 78, .ttf 39)

## Summary
- 152 nodes · 154 edges · 19 communities
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `11ab27a1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphicle-graph update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Changelog
- [Unreleased]
- foreignWindowCaptureGuard.ts
- [2.8.1] - 2026-07-08
- Seminar-mode (document-grounded) RAG hardening (2026-07-06)
- [1.1.5] - 2026-02-13
- [1.1.7] - 2026-02-20
- [1.1.8] - 2026-02-23
- [2.0.2] - 2026-03-10
- [2.0.4] - 2026-03-14
- [3.2.0] - 2026-11-15
- [3.3.1] - 2026-12-07
- [3.1.0] - 2026-11-04
- [3.2.1] - Unreleased
- Bug Fixes (2026-07-06 dev-loop hardening)
- Local-Reranker SIGTRAP & Multi-ONNX Hardening (2026-07-06)
- [2.0.7] - 2026-03-20
- [2.0.1] - 2026-03-06
- [2.6.0] - 2026-05-15

## God Nodes (most connected - your core abstractions)
1. `Changelog` - 23 edges
2. `[Unreleased]` - 15 edges
3. `[2.8.1] - 2026-07-08` - 9 edges
4. `Seminar-mode (document-grounded) RAG hardening (2026-07-06)` - 8 edges
5. `[3.3.1] - 2026-12-07` - 6 edges
6. `[3.2.0] - 2026-11-15` - 6 edges
7. `[2.0.4] - 2026-03-14` - 6 edges
8. `[2.0.2] - 2026-03-10` - 6 edges
9. `[1.1.8] - 2026-02-23` - 6 edges
10. `[1.1.7] - 2026-02-20` - 6 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (19 total, 0 thin omitted)

### Community 0 - "Changelog"
Cohesion: 0.08
Nodes (24): [1.1.4] - 2026-02-12, [1.1.6] - 2026-02-15, [2.0.3] - 2026-03-13, [2.0.5] - 2026-03-15, [2.4.0] - 2026-04-10, [2.5.0] - 2026-04-25, [2.7.0] - 2026-06-05, Added (+16 more)

### Community 1 - "[Unreleased]"
Cohesion: 0.08
Nodes (24): Behavioral changes, Code Review Fixes (2026-07-06), Crash & Launch Fixes (2026-07-06), Critical, Critical, Fresh-profile install reliability (2026-07-08) — "works 10 min, then crashes, never opens", Full-JIT Profile Intelligence Hardening (2026-07-08), High (+16 more)

### Community 2 - "foreignWindowCaptureGuard.ts"
Cohesion: 0.21
Nodes (8): createForeignWindowCaptureGuard(), call(), sweep(), DIALOG_SWEEP_MS, ForeignWindowCaptureGuard, ForeignWindowGuardDeps, ForeignWindowNative, IDLE_SWEEP_MS

### Community 3 - "[2.8.1] - 2026-07-08"
Cohesion: 0.22
Nodes (9): [2.8.1] - 2026-07-08, Auto-updater safety, Crash / quit observability, Ollama optionality & non-fatal spawning, ONNX runtime packaging, Release gate / CI, Ship checklist for this release, sqlite-vec v3/v4 — silent on fresh install (+1 more)

### Community 4 - "Seminar-mode (document-grounded) RAG hardening (2026-07-06)"
Cohesion: 0.25
Nodes (8): Fix 1b — WTA path consumes OKF cards (`electron/services/ModesManager.ts`, `electron/llm/WhatToAnswerLLM.ts`), Fix 2 — Identity-block suppression on entity queries (already in place, verified), Fix 3 — Entity-anchor guard on the lexical synonym rescue (`electron/services/ModeContextRetriever.ts:1189-1227`), Fix 4 — Question-shape classifier surgical fix (`electron/llm/documentGroundedPrompt.ts:320-345`), Production flag flips — always ON, Remaining gaps (deferred), Seminar-mode (document-grounded) RAG hardening (2026-07-06), Source-isolation and WTA close-out (2026-07-06)

### Community 5 - "[1.1.5] - 2026-02-13"
Cohesion: 0.29
Nodes (7): [1.1.5] - 2026-02-13, Fixes, Improvements, macOS Installation (Unsigned Build), Summary, Technical, What's New

### Community 6 - "[1.1.7] - 2026-02-20"
Cohesion: 0.33
Nodes (6): [1.1.7] - 2026-02-20, Fixes, Improvements, Summary, Technical, What's New

### Community 7 - "[1.1.8] - 2026-02-23"
Cohesion: 0.33
Nodes (6): [1.1.8] - 2026-02-23, Fixes, Improvements, Summary, Technical, What's New

### Community 8 - "[2.0.2] - 2026-03-10"
Cohesion: 0.33
Nodes (6): [2.0.2] - 2026-03-10, Fixes, Improvements, Summary, Technical, What's New

### Community 9 - "[2.0.4] - 2026-03-14"
Cohesion: 0.33
Nodes (6): [2.0.4] - 2026-03-14, Fixes, Improvements, Summary, Technical, What's New

### Community 10 - "[3.2.0] - 2026-11-15"
Cohesion: 0.33
Nodes (6): [3.2.0] - 2026-11-15, Added, Changed, Fixed, Improved, Technical

### Community 11 - "[3.3.1] - 2026-12-07"
Cohesion: 0.33
Nodes (6): [3.3.1] - 2026-12-07, Added, Changed, Fixed, Improved, Technical

### Community 12 - "[3.1.0] - 2026-11-04"
Cohesion: 0.40
Nodes (5): [3.1.0] - 2026-11-04, Added, Fixed, Improved, Technical

### Community 13 - "[3.2.1] - Unreleased"
Cohesion: 0.40
Nodes (5): [3.2.1] - Unreleased, Added, Changed, Fixed, Improved

### Community 14 - "Bug Fixes (2026-07-06 dev-loop hardening)"
Cohesion: 0.40
Nodes (5): Bug Fixes (2026-07-06 dev-loop hardening), Critical, Dev-loop fix, High, Out of scope after investigation (deliberately NOT changed)

### Community 15 - "Local-Reranker SIGTRAP & Multi-ONNX Hardening (2026-07-06)"
Cohesion: 0.40
Nodes (5): Critical, High, Local-Reranker SIGTRAP & Multi-ONNX Hardening (2026-07-06), Medium / Low (driving test), Verified properties

### Community 16 - "[2.0.7] - 2026-03-20"
Cohesion: 0.50
Nodes (4): [2.0.7] - 2026-03-20, Fixes, Improvements, What's New

### Community 17 - "[2.0.1] - 2026-03-06"
Cohesion: 0.67
Nodes (3): [2.0.1] - 2026-03-06, Improvements & Fixes, New Features

### Community 18 - "[2.6.0] - 2026-05-15"
Cohesion: 0.67
Nodes (3): [2.6.0] - 2026-05-15, Improvements & Fixes, What's New

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Changelog` connect `Changelog` to `[Unreleased]`, `[2.8.1] - 2026-07-08`, `[1.1.5] - 2026-02-13`, `[1.1.7] - 2026-02-20`, `[1.1.8] - 2026-02-23`, `[2.0.2] - 2026-03-10`, `[2.0.4] - 2026-03-14`, `[3.2.0] - 2026-11-15`, `[3.3.1] - 2026-12-07`, `[3.1.0] - 2026-11-04`, `[3.2.1] - Unreleased`, `[2.0.7] - 2026-03-20`, `[2.0.1] - 2026-03-06`, `[2.6.0] - 2026-05-15`?**
  _High betweenness centrality (0.741) - this node is a cross-community bridge._
- **Should `Changelog` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Why does `[Unreleased]` connect `[Unreleased]` to `Changelog`, `Seminar-mode (document-grounded) RAG hardening (2026-07-06)`, `Bug Fixes (2026-07-06 dev-loop hardening)`, `Local-Reranker SIGTRAP & Multi-ONNX Hardening (2026-07-06)`?**
  _High betweenness centrality (0.417) - this node is a cross-community bridge._
- **Should `[Unreleased]` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Why does `[2.8.1] - 2026-07-08` connect `[2.8.1] - 2026-07-08` to `Changelog`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._