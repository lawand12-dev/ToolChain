---
schema_version: "2.0.0"
id: "resource:mmlu-pro"
record_revision: 2
kind: "engineering_resource"
name: "MMLU-Pro"
aliases: ["MMLU-Pro benchmark", "MMLU Pro"]
summary: "More robust and challenging successor to MMLU with reasoning-focused questions expanded from four to ten answer options and trivial, noisy items removed."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "llm", "reference"]
maintainer:
  name: "TIGER-AI-Lab contributors"
  type: "community"
  url: "https://github.com/TIGER-AI-Lab"
external_ids:
  github_repo: "TIGER-AI-Lab/MMLU-Pro"
links:
  official_site: null
  documentation: "https://github.com/TIGER-AI-Lab/MMLU-Pro/blob/main/README.md"
  repository: "https://github.com/TIGER-AI-Lab/MMLU-Pro"
  changelog: null
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public benchmark repository; exact dataset access and licence terms were not pinned for this record."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "NeurIPS 2024 enhanced MMLU benchmark; designed to remain discriminative as MMLU scores plateau."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You compare frontier models where original MMLU accuracy has plateaued and no longer discriminates well.", evidence_ids: ["ev-002"]}
    - {statement: "You need a multiple-choice benchmark with greater stability under prompt-style variation than MMLU.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You compare MMLU-Pro scores directly with MMLU scores; harder questions and ten options change the scale.", evidence_ids: ["ev-002"]}
    - {statement: "You treat multiple-choice accuracy as proof of production job competence or agentic coding ability.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "More challenging, prompt-stable discrimination between strong models, traded against no direct comparability with MMLU numbers.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:mmlu", relation: "alternative_to", conditions: "MMLU-Pro extends MMLU with more reasoning-focused questions, ten options instead of four, and trivial/noisy items removed.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:python", relation: "works_with", conditions: "MMLU-Pro evaluation code in the official repository is Python.", status: "verified", evidence_ids: ["ev-001"]}
  - {target_id: "resource:paperbench", relation: "alternative_to", conditions: "Both are LLM benchmarks; MMLU-Pro measures multiple-choice knowledge and reasoning while PaperBench measures replicating whole research papers.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write"]
  trust_notes: "Dataset loaders/evaluation code are external code/data: pin the repository commit, review loaders before running them, and keep benchmark data out of training corpora."
evidence:
  - {id: "ev-001", claim: "The official TIGER-AI-Lab/MMLU-Pro repository publishes the code and data for the MMLU-Pro NeurIPS 2024 benchmark.", source_url: "https://github.com/TIGER-AI-Lab/MMLU-Pro", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The MMLU-Pro paper expands options from four to ten, adds reasoning-focused questions, removes trivial/noisy MMLU items, and reports greater prompt stability.", source_url: "https://arxiv.org/abs/2406.01574", source_tier: "tier1_official_primary", version_scope: "paper", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official MMLU-Pro LICENSE file is the Apache License Version 2.0.", source_url: "https://github.com/TIGER-AI-Lab/MMLU-Pro/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official repository (code and data) is listed under the Apache-2.0 license, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/TIGER-AI-Lab/MMLU-Pro", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Exact dataset access terms and licence expression for data and code were not pinned for this record on 2026-12-11; confirm in the repository before redistributing items."
  - "Latest stable dataset revision and exact prompt/split configuration were not pinned for this record; cite the configuration you scored."
spec:
  resource_subtype: "benchmark"
  format: "Multiple-choice question dataset (ten options) extending MMLU with reasoning-focused questions, with Python evaluation code"
  intended_audience: "LLM researchers, model evaluators, ML engineers"
  standard_body: "TIGER-AI-Lab and MMLU-Pro authors"
---

# MMLU-Pro
## Overview
MMLU-Pro is an enhanced version of the Massive Multitask Language Understanding benchmark, designed because model performance on MMLU had begun to plateau. It integrates more challenging, reasoning-focused questions, expands the choice set from four to ten options, and eliminates trivial and noisy questions from MMLU. The paper reports a significant accuracy drop versus MMLU alongside greater stability under varying prompts.

## When to use
- You compare frontier models where original MMLU accuracy has plateaued and no longer discriminates well.
- You need a multiple-choice benchmark with greater stability under prompt-style variation than MMLU.

## When to avoid
- You compare MMLU-Pro scores directly with MMLU scores; harder questions and ten options change the scale.
- You treat multiple-choice accuracy as proof of production job competence or agentic coding ability.

## Installation and setup
Clone the official repository and follow its README for dataset/evaluation setup (Python required):

```bash
git clone https://github.com/TIGER-AI-Lab/MMLU-Pro.git
cd MMLU-Pro
ls
```

Pin the repository commit and dataset revision you score against.

## Configuration and usage
Run the released evaluation with a fixed prompt format across compared models, keeping answer extraction (ten-option choice) identical:

```bash
# confirm exact evaluation entry points/flags in the README for your pinned commit
ls
```

Report prompt style, few-shot/direct-answer versus chain-of-thought setting, and split alongside every score; the paper shows prompt style materially affects MMLU-family results.

## Limitations and trade-offs
- Multiple-choice scoring measures option selection, not free-form derivation, tool use, or long-horizon task completion.
- Scores are not comparable with original MMLU numbers because difficulty and option count deliberately changed.
- Public items face contamination over time; treat saturated frontier scores cautiously.

## Security and trust
- Review dataset loader/evaluation code before running it and pin the scored commit.
- Keep API keys in environment variables; evaluation scripts call the model endpoints you configure.
- Keep benchmark items out of fine-tuning data unless your protocol explicitly allows and discloses it.

## Version notes
- No numbered latest_stable release is recorded; pin the repository commit and dataset revision you evaluated.
- Licence/access terms were not pinned in this record; verify them in the repository before redistributing items.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official MMLU-Pro code and data repository | github.com | 2026-12-11 |
| `ev-002` | MMLU-Pro paper describing ten-option robust benchmark | arxiv.org | 2026-12-11 |

**Unknowns:** Exact dataset access terms and licence expression for data and code were not pinned for this record on 2026-12-11; confirm in the repository before redistributing items. Latest stable dataset revision and exact prompt/split configuration were not pinned for this record; cite the configuration you scored.
