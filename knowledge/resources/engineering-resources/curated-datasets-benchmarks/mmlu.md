---
schema_version: "2.0.0"
id: "resource:mmlu"
record_revision: 2
kind: "engineering_resource"
name: "MMLU"
aliases: ["mmlu benchmark", "massive multitask language understanding"]
summary: "Benchmark of 57 tasks across STEM, humanities, and social sciences with multiple-choice questions measuring broad knowledge and reasoning of LLMs."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "reference"]
maintainer:
  name: "Dan Hendrycks"
  type: "individual"
  url: "https://people.eecs.berkeley.edu/~hendrycks/"
external_ids:
  github_repo: "hendrycks/test"
links:
  official_site: null
  repository: "https://github.com/hendrycks/test"
  documentation: https://arxiv.org/abs/2009.03300
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public benchmark repository; a single licence expression covering questions, answers, and code was not verified for this record."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "57-task multiple-choice benchmark across academic subjects; accuracy is the headline metric, with known contamination and prompt-format caveats."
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
    - {statement: "You compare models on broad academic multiple-choice knowledge with a fixed public accuracy metric.", evidence_ids: ["ev-002"]}
    - {statement: "You need a common baseline to sanity-check a new model's general knowledge before deeper evals.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You treat MMLU accuracy as proof of real-world job competence or coding ability.", evidence_ids: ["ev-002"]}
    - {statement: "You need production-task evidence where domain benchmarks or private evals represent your workload.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Broad, standardised academic accuracy from one dataset, traded against contamination risk and multiple-choice format limits.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - target_id: resource:mmlu-pro
    relation: alternative_to
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "resource:gpqa"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "MMLU and GPQA are both multiple-choice benchmarks; MMLU covers 57 broad subjects while GPQA focuses on graduate-level questions."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:huggingface"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The cais/mmlu dataset on Hugging Face Hub mirrors the MMLU benchmark for dataset loaders."
    status: "conditional"
    evidence_ids: ["ev-008"]
security:
  execution_model: "static_reference"
  permissions_required: ["filesystem_read", "dataset_download"]
  trust_notes: "Dataset downloads and scoring scripts are code and data from an external repo; pin a commit and review loaders before running them."
evidence:
  - {id: "ev-001", claim: "The official hendrycks/test repository contains the MMLU dataset (57 tasks) and supporting evaluation materials.", source_url: "https://github.com/hendrycks/test", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The MMLU paper and project materials describe the 57-task multiple-choice benchmark across STEM, humanities, and social sciences.", source_url: "https://people.eecs.berkeley.edu/~hendrycks/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official hendrycks/test LICENSE file is the MIT License text for the MMLU repository.", source_url: "https://raw.githubusercontent.com/hendrycks/test/master/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official repository is listed under the MIT license and states the test is available for download there, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/hendrycks/test", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official hendrycks/test README states the repository contains OpenAI API evaluation code and the test is available for download there."
    source_url: "https://raw.githubusercontent.com/hendrycks/test/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "The MMLU-Pro paper introduces an enhanced dataset designed to extend the MMLU benchmark with more challenging reasoning-focused questions."
    source_url: "https://arxiv.org/abs/2406.01574"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official idavidrein/gpqa repository is GPQA, a graduate-level Google-proof Q&A benchmark."
    source_url: "https://github.com/idavidrein/gpqa"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Hugging Face Hub dataset cais/mmlu presents the Measuring Massive Multitask Language Understanding dataset by Hendrycks and co-authors."
    source_url: "https://huggingface.co/datasets/cais/mmlu"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "A single licence expression covering questions, answer keys, and code was not verified for this record on 2026-12-11; confirm terms in the repository before redistributing data."
  - "The repository hosts several benchmarks besides MMLU; pin the exact dataset revision your scores cite."
spec:
  resource_subtype: "benchmark"
  format: "57 subject datasets of multiple-choice questions with answer keys (CSV/JSONL) in a Git repository"
  intended_audience: "LLM researchers, model evaluators, ML engineers"
  standard_body: "Dan Hendrycks and collaborators"
  spec_version: "MMLU (57 tasks)"
  last_major_update: null
---

# MMLU

## Overview
MMLU (Massive Multitask Language Understanding) measures broad knowledge and reasoning with multiple-choice questions drawn from 57 academic and professional subjects, from elementary mathematics to moral scenarios and professional medicine. Models score by accuracy at picking the correct option, making it a common first-pass capability yardstick.

## When to use
- You compare models on broad academic multiple-choice knowledge with a fixed public accuracy metric.
- You need a common baseline to sanity-check a new model's general knowledge before deeper evals.

## When to avoid
- You treat MMLU accuracy as proof of real-world job competence or coding ability.
- You need production-task evidence where domain benchmarks or private evals represent your workload.

## Installation and setup
Clone the benchmark repository and read its README for the data layout:
```bash
git clone https://github.com/hendrycks/test.git
cd test && ls
```

## Configuration and usage
Load a subject file and score model choices against the answer key; a typical manual step:
```bash
# data/<subject>/test.csv holds question, A-D choices, answer
head -n 3 data/abstract_algebra/test.csv
# score your model's chosen letter per row, then average per subject
```

## Limitations and trade-offs
- Public questions are broadly mirrored online, so contamination inflates modern scores.
- Multiple-choice format measures recognition, not generation, tool use, or long-horizon work.
- Prompt format and few-shot setup swing scores materially between harnesses.

## Security and trust
- Review dataset loader code before running it; pin the repository commit you scored against.
- Store downloaded datasets locally with the same care as any external data snapshot.

## Version notes
- No numbered latest_stable release is recorded; the repository and paper are the living references.
- Licence expression was not pinned in this record; verify in the repository before redistributing data.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official MMLU repository | github.com | 2026-12-11 |
| `ev-002` | Author project materials for MMLU | people.eecs.berkeley.edu | 2026-12-11 |

**Unknowns:** A single licence expression covering questions, answer keys, and code was not verified for this record on 2026-12-11; confirm terms in the repository before redistributing data. The repository hosts several benchmarks besides MMLU; pin the exact dataset revision your scores cite.
