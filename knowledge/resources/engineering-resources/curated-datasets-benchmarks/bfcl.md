---
schema_version: "2.0.0"
id: "resource:bfcl"
record_revision: 2
kind: "engineering_resource"
name: "BFCL (Berkeley Function-Calling Leaderboard)"
aliases: ["BFCL", "Berkeley Function Calling Leaderboard"]
summary: "Leaderboard and evaluation suite scoring LLM function/tool calling across categories including simple, parallel, multiple, and multi-turn calls."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "llm", "api-first"]
maintainer:
  name: "Gorilla/BFCL contributors"
  type: "community"
  url: "https://github.com/ShishirPatil"
external_ids:
  github_repo: "ShishirPatil/gorilla"
links:
  official_site: null
  documentation: "https://github.com/ShishirPatil/gorilla/blob/main/berkeley-function-call-leaderboard/README.md"
  repository: "https://github.com/ShishirPatil/gorilla"
  changelog: null
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public research evaluation suite in the Gorilla repository; exact licence expression was not pinned for this record."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Berkeley Function Calling Leaderboard evaluation code and categories maintained inside the Gorilla repository."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: '1.3'
  tracked_majors:
  - major: "1"
    status: "current"
    released_at: null
fit:
  use_when:
    - {statement: "You compare models on function-calling accuracy including argument correctness, parallel/multiple calls, and multi-turn cases.", evidence_ids: ["ev-001"]}
    - {statement: "You debug tool-use failures by category rather than relying on a single aggregate agent score.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need end-to-end user-simulated task completion in a live environment; use an interactive agent benchmark for that.", evidence_ids: ["ev-001"]}
    - {statement: "You evaluate only a subset of IDs with partial evaluation and expect leaderboard-comparable numbers; subsets change scores.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Fine-grained, reproducible function-call categories, traded against synthetic APIs that may not match your production tools.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", conditions: "BFCL evaluation code inside the Gorilla repository is Python.", status: "verified", evidence_ids: ["ev-001"]}
  - {target_id: "resource:humaneval", relation: "alternative_to", conditions: "Both are benchmarks evaluated with executable scoring; BFCL tests function calling while HumanEval tests Python code generation from docstrings.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "resource:bigcodebench", relation: "alternative_to", conditions: "Both are code benchmarks with executable evaluation; BFCL focuses on function calling while BigCodeBench uses complex function-level instructions.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write"]
  trust_notes: "Run evaluation/model-generation code only in your chosen environment; keep provider API keys in environment variables and never expose real credentials to tool calls."
evidence:
  - {id: "ev-001", claim: "The BFCL README in the Gorilla repository documents running Berkeley Function Calling Leaderboard evaluations and partial-eval behaviour.", source_url: "https://github.com/ShishirPatil/gorilla/blob/main/berkeley-function-call-leaderboard/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official ShishirPatil/gorilla repository contains the berkeley-function-call-leaderboard evaluation subproject.", source_url: "https://github.com/ShishirPatil/gorilla", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official ShishirPatil/gorilla LICENSE file states the Apache-2.0 license terms.", "source_url": "https://raw.githubusercontent.com/ShishirPatil/gorilla/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Gorilla/BFCL repository is Apache-2.0 licensed, suitable for academic and commercial use, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/ShishirPatil/gorilla", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official ShishirPatil/gorilla release v1.3 confirms version 1.3 for the Gorilla repository hosting BFCL."
    source_url: "https://github.com/ShishirPatil/gorilla/releases/tag/v1.3"
    source_tier: "tier1_official_primary"
    version_scope: "1.3"
    observed_at: "2026-12-15"
unknowns:
  - "Exact licence expression for BFCL code/data was not pinned for this record on 2026-12-11; confirm in the Gorilla repository before redistributing data."
  - "Latest stable BFCL version/category set was not pinned for this record; cite the leaderboard version and categories you scored."
spec:
  resource_subtype: "benchmark"
  format: "Function-calling evaluation suite and leaderboard (test cases, ground-truth calls, Python evaluator) inside the Gorilla repository"
  intended_audience: "LLM/tool-use researchers, agent engineers, evaluation engineers"
  standard_body: "Gorilla/BFCL contributors"
---

# BFCL (Berkeley Function-Calling Leaderboard)
## Overview
BFCL, the Berkeley Function Calling Leaderboard, evaluates how accurately language models select functions and produce correct call arguments. Its test categories cover simple, parallel, and multiple calls plus multi-turn/agentic scenarios, with an official evaluator in the Gorilla repository's `berkeley-function-call-leaderboard` subproject. Category-level breakdowns make it useful for diagnosing tool-use errors, not just ranking models.

## When to use
- You compare models on function-calling accuracy including argument correctness, parallel/multiple calls, and multi-turn cases.
- You debug tool-use failures by category rather than relying on a single aggregate agent score.

## When to avoid
- You need end-to-end user-simulated task completion in a live environment; use an interactive agent benchmark for that.
- You evaluate only a subset of IDs with partial evaluation and expect leaderboard-comparable numbers; subsets change scores.

## Installation and setup
Clone the Gorilla repository and follow the BFCL subproject README for environment/model setup (Python required):

```bash
git clone https://github.com/ShishirPatil/gorilla.git
cd gorilla/berkeley-function-call-leaderboard
ls
```

## Configuration and usage
Generate model responses for the chosen BFCL categories, then run the official evaluator against ground-truth calls; the README warns that `--partial-eval` on a subset can produce scores differing from full-set leaderboard numbers:

```bash
# confirm exact generation/evaluation commands and flags in the BFCL README for your pinned commit
ls
```

Always report BFCL version, categories included, decoding settings, and whether evaluation was full or partial.

## Limitations and trade-offs
- Synthetic function schemas approximate, but do not replicate, your production APIs and their error behaviour.
- Exact-match/AST-style call scoring is sensitive to formatting choices across model providers.
- Leaderboard categories evolve; scores across BFCL versions are not directly comparable.

## Security and trust
- Generated tool calls must never execute against real systems with credentials during benchmarking; keep execution sandboxed or disabled.
- Protect provider API keys in environment variables and review evaluator dependencies before running them.

## Version notes
- No numbered latest_stable release is recorded; pin the Gorilla commit and BFCL category/version you scored.
- Licence expression was not pinned in this record; verify it in the repository before redistributing data.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | BFCL README documenting evaluations and partial-eval behaviour | github.com | 2026-12-11 |
| `ev-002` | Official Gorilla repository containing the BFCL subproject | github.com | 2026-12-11 |

**Unknowns:** Exact licence expression for BFCL code/data was not pinned for this record on 2026-12-11; confirm in the Gorilla repository before redistributing data. Latest stable BFCL version/category set was not pinned for this record; cite the leaderboard version and categories you scored.
