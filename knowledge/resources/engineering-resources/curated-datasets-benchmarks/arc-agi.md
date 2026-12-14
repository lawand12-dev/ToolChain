---
schema_version: "2.0.0"
id: "resource:arc-agi"
record_revision: 1
kind: "engineering_resource"
name: "ARC-AGI"
aliases: ["ARC-AGI", "Abstraction and Reasoning Corpus"]
summary: "Benchmark of grid-transformation tasks from the Abstraction and Reasoning Corpus, measuring fluid generalization to novel visual patterns from few examples."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "llm"]
maintainer:
  name: "ARC Prize Foundation"
  type: "foundation"
  url: "https://arcprize.org"
external_ids:
  github_repo: "arcprize/ARC-AGI"
links:
  official_site: "https://arcprize.org/"
  documentation: https://arcprize.org/guide
  repository: "https://github.com/arcprize/ARC-AGI"
  changelog: null
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public benchmark dataset repository; exact licence/access terms for each ARC-AGI version were not pinned for this record."
  status: "unknown"
platforms: ["cross-platform"]
software_status:
  state: "active"
  note: "Grid ARC tasks used by the ARC Prize to measure generalization beyond memorised task patterns."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 0.9.6
  tracked_majors: []
fit:
  use_when:
    - {statement: "You measure fluid visual generalization: inferring a transformation rule from a few grid examples and applying it to new grids.", evidence_ids: ["ev-001"]}
    - {statement: "You test reasoning systems (LLM, program synthesis, search) on novel tasks where memorisation is the failure mode to guard against.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need natural-language or coding ability scores; ARC-AGI tasks are coloured-grid transformations, not text/code problems.", evidence_ids: ["ev-001"]}
    - {statement: "You cannot state which ARC-AGI version/split and attempt budget you used; scores are not comparable across setups.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Strong test of novel-pattern generalization, traded against narrow grid format and high variance across solver approaches.", evidence_ids: ["ev-001", "ev-002"]}
relationships: []
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write"]
  trust_notes: "Treat task JSON as inert data; run solvers in a sandbox with bounded compute and keep evaluation grids out of solver training data."
evidence:
  - {id: "ev-001", claim: "The official arcprize/ARC-AGI repository publishes ARC-AGI grid task data for evaluation.", source_url: "https://github.com/arcprize/ARC-AGI", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The ARC Prize website presents ARC-AGI as the benchmark/prize for measuring generalisation on ARC tasks.", source_url: "https://arcprize.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms arcprize/ARC-AGI license MIT (accessed 2026-12-12).","source_url":"https://github.com/arcprize/ARC-AGI/releases/latest","source_tier":"tier2_registry_advisory","version_scope":null,"observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: ARC-AGI Toolkit repo states it is an open-sourced Python interface and is licensed under the MIT License, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/arcprize/ARC-AGI", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to resource:arc-agi: links.documentation (source: https://arcprize.org/guide).'
    source_url: https://arcprize.org/guide
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to resource:arc-agi: versions.latest_stable (source: https://github.com/arcprize/ARC-AGI/releases/tag/v0.9.6).'
    source_url: https://github.com/arcprize/ARC-AGI/releases/tag/v0.9.6
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact licence/access terms and current ARC-AGI version naming were not pinned for this record on 2026-12-11; confirm in the repository before redistributing tasks."
  - "Latest stable dataset revision was not pinned for this record; cite the ARC-AGI version, split, and attempt budget you scored."
spec:
  resource_subtype: "benchmark"
  format: "Grid-transformation task dataset (example input/output pairs plus test inputs) in JSON form"
  intended_audience: "AI researchers, reasoning-system builders, evaluation engineers"
  standard_body: "ARC Prize Foundation"
---

# ARC-AGI
## Overview
ARC-AGI is the Abstraction and Reasoning Corpus benchmark promoted by the ARC Prize. Each task shows a few example coloured-grid transformations and a test input; a solver must infer the underlying rule and produce the correct output grid. Because test tasks are novel, ARC-AGI probes generalization rather than recall of known problems, formats, or solution templates.

## When to use
- You measure fluid visual generalization: inferring a transformation rule from a few grid examples and applying it to new grids.
- You test reasoning systems (LLM, program synthesis, search) on novel tasks where memorisation is the failure mode to guard against.

## When to avoid
- You need natural-language or coding ability scores; ARC-AGI tasks are coloured-grid transformations, not text/code problems.
- You cannot state which ARC-AGI version/split and attempt budget you used; scores are not comparable across setups.

## Installation and setup
Clone the official dataset repository and load task JSON for the ARC-AGI version you intend to score:

```bash
git clone https://github.com/arcprize/ARC-AGI.git
cd ARC-AGI
ls
```

## Configuration and usage
Feed each task's examples plus test input to your solver under a fixed attempt/compute budget, then compare predicted grids exactly against references:

```bash
# confirm the versioned data layout and any evaluator entry points in the repository for your pinned commit
ls
```

Report ARC-AGI version, split (training/evaluation/private as applicable), attempts allowed per task, and solver class (LLM, search, program synthesis) with every score.

## Limitations and trade-offs
- Grid-only format says little about language, coding, or real-world professional competence.
- Scores are extremely solver- and budget-sensitive; unlimited search and two-attempt LLM setups are different measurements.
- Public tasks risk contamination for models trained on web data; private/held-out sets exist for serious claims.

## Security and trust
- Load task files as data only; bound solver runtime/memory and sandbox any generated program execution.
- Keep evaluation tasks out of parameter training unless contamination is an explicitly declared part of the experiment.

## Version notes
- No numbered latest_stable release is recorded in this record; pin the ARC-AGI version/commit and split you scored.
- Licence/access terms were not pinned in this record; verify them per version in the repository before redistributing tasks.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official ARC-AGI dataset repository | github.com | 2026-12-11 |
| `ev-002` | ARC Prize website presenting ARC-AGI | arcprize.org | 2026-12-11 |

**Unknowns:** Exact licence/access terms and current ARC-AGI version naming were not pinned for this record on 2026-12-11; confirm in the repository before redistributing tasks. Latest stable dataset revision was not pinned for this record; cite the ARC-AGI version, split, and attempt budget you scored.
