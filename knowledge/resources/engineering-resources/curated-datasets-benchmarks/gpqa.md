---
schema_version: "2.0.0"
id: "resource:gpqa"
record_revision: 2
kind: "engineering_resource"
name: "GPQA"
aliases: ["GPQA", "Graduate-Level Google-Proof Q&A Benchmark"]
summary: "Graduate-level multiple-choice science benchmark across biology, physics, and chemistry, designed to be difficult for non-expert humans and web search."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "llm"]
maintainer:
  name: "GPQA authors"
  type: "community"
  url: "https://github.com/idavidrein"
external_ids:
  github_repo: "idavidrein/gpqa"
links:
  official_site: null
  documentation: https://arxiv.org/abs/2311.12022
  repository: "https://github.com/idavidrein/gpqa"
  changelog: null
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public research benchmark repository; exact dataset access and licence terms were not pinned for this record."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Expert-written Google-proof graduate science questions used to probe frontier model knowledge and reasoning."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors:
  - major: "0"
    status: "current"
    released_at: null
fit:
  use_when:
    - {statement: "You evaluate frontier-model graduate science knowledge with expert-written, search-resistant multiple-choice questions.", evidence_ids: ["ev-002"]}
    - {statement: "You compare models on hard biology/physics/chemistry reasoning where easy web lookup should not trivially solve items.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need open-ended scientific problem solving or lab/data-analysis tasks; GPQA items are multiple-choice questions.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot obtain/understand the dataset access terms for your setting; confirm access conditions before scoring claims.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "High-difficulty expert items with human baselines, traded against narrow multiple-choice format and small item count.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", conditions: "GPQA baseline/evaluation code in the repository is Python notebooks and scripts.", status: "verified", evidence_ids: ["ev-001"]}
  - {target_id: "resource:humaneval", relation: "alternative_to", conditions: "Both are published benchmarks with scripted evaluation; GPQA tests graduate science questions while HumanEval tests Python code generation.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "resource:bigcodebench", relation: "alternative_to", conditions: "Both are downloadable benchmark datasets scored by automated harnesses; GPQA covers science questions while BigCodeBench covers complex programming tasks.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write"]
  trust_notes: "Evaluation code runs locally against model APIs you configure; keep API keys in environment variables and benchmark data out of training corpora."
evidence:
  - {id: "ev-001", claim: "The official idavidrein/gpqa repository publishes the GPQA graduate-level Google-proof Q&A benchmark and baselines.", source_url: "https://github.com/idavidrein/gpqa", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The GPQA paper describes expert-written graduate-level multiple-choice questions in biology, physics, and chemistry.", source_url: "https://arxiv.org/abs/2311.12022", source_tier: "tier1_official_primary", version_scope: "paper", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official idavidrein/gpqa LICENSE file states the MIT license terms.", "source_url": "https://raw.githubusercontent.com/idavidrein/gpqa/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official repository is listed under the MIT license, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/idavidrein/gpqa", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official idavidrein/gpqa repository publishes the GPQA benchmark data, paper materials, and evaluation code."
    source_url: "https://github.com/idavidrein/gpqa"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact dataset access terms and licence expression were not pinned for this record on 2026-12-11; confirm in the repository before redistributing items."
  - "Latest stable dataset release/variant names and sizes were not pinned for this record; cite the GPQA variant you scored."
spec:
  resource_subtype: "benchmark"
  format: "Multiple-choice question dataset (graduate biology/physics/chemistry) with Python baseline/evaluation code"
  intended_audience: "LLM researchers, evaluation engineers, model-comparison teams"
  standard_body: "GPQA authors"
---

# GPQA
## Overview
GPQA is a benchmark of graduate-level, multiple-choice science questions across biology, physics, and chemistry. Domain experts wrote questions intended to be hard even with web access, and the paper reports baselines comparing frontier models with skilled non-expert humans. The public repository at idavidrein/gpqa publishes the benchmark material and baseline code.

## When to use
- You evaluate frontier-model graduate science knowledge with expert-written, search-resistant multiple-choice questions.
- You compare models on hard biology/physics/chemistry reasoning where easy web lookup should not trivially solve items.

## When to avoid
- You need open-ended scientific problem solving or lab/data-analysis tasks; GPQA items are multiple-choice questions.
- You cannot obtain/understand the dataset access terms for your setting; confirm access conditions before scoring claims.

## Installation and setup
Clone the official repository and follow its README for dataset access and baseline setup (Python required):

```bash
git clone https://github.com/idavidrein/gpqa.git
cd gpqa
ls
```

## Configuration and usage
Run or adapt the released baselines against your model endpoints per the repository documentation, keeping prompts, answer extraction, and the GPQA variant fixed across compared systems:

```bash
# confirm exact baseline commands/entry points in the README for your pinned commit
ls
```

Report variant, prompt format, and any tool/web access alongside every score; GPQA numbers are not comparable across different evaluation setups.

## Limitations and trade-offs
- Multiple-choice scoring measures selection among options, not free-form scientific derivation quality.
- Small expert item sets carry noticeable sampling noise; avoid ranking on tiny score gaps.
- Public items risk training-data contamination over time; treat saturated scores cautiously.

## Security and trust
- Keep benchmark items out of fine-tuning/training data unless your protocol explicitly allows it, and disclose any exposure.
- Evaluation scripts call external model APIs you configure; protect API keys and log prompts without secrets.

## Version notes
- No numbered latest_stable release is recorded; pin the repository commit and GPQA variant you evaluated.
- Licence/access terms were not pinned in this record; verify them in the repository before redistributing items.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official GPQA repository and baselines | github.com | 2026-12-11 |
| `ev-002` | GPQA paper describing the graduate-level benchmark | arxiv.org | 2026-12-11 |

**Unknowns:** Exact dataset access terms and licence expression were not pinned for this record on 2026-12-11; confirm in the repository before redistributing items. Latest stable dataset release/variant names and sizes were not pinned for this record; cite the GPQA variant you scored.
