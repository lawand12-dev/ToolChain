---
schema_version: "2.0.0"
id: "resource:mbpp"
record_revision: 2
kind: "engineering_resource"
name: "MBPP"
aliases: ["MBPP benchmark", "Mostly Basic Python Problems"]
summary: "Code-generation benchmark of 974 crowd-sourced Python problems (427-task sanitized subset), each with a description, canonical solution, and three automated tests."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "python", "reference"]
maintainer:
  name: "Google Research Datasets"
  type: "company"
  url: "https://huggingface.co/google-research-datasets"
external_ids: {}
links:
  official_site: null
  documentation: "https://huggingface.co/datasets/google-research-datasets/mbpp"
  repository: "https://github.com/google-research/google-research/tree/master/mbpp"
  changelog: null
license:
  spdx: "CC-BY-4.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "CC-BY-4.0 dataset release published by Google Research Datasets on Hugging Face."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Dataset card presents full (974 rows) and sanitized (427 rows) configurations from Austin et al. 2021."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
    - {statement: "You compare code-generation models on a public entry-level Python problem set scored by unit tests (pass@k).", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You need a reproducible functional-correctness dataset with canonical solutions for small Python synthesis experiments.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need evidence about real-repository coding ability; entry-level single-function problems do not represent SWE agent work.", evidence_ids: ["ev-001"]}
    - {statement: "You cite raw MBPP scores without naming full vs sanitized config; the two configurations differ in size and verification.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Large, public, exactly test-scored Python problem set, traded against entry-level difficulty, saturation, and contamination in training data.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:humaneval", relation: "alternative_to", conditions: "Both are pass@k Python code-generation benchmarks; MBPP is crowd-sourced entry-level (974 full / 427 sanitized), HumanEval is 164 hand-written problems.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
  - target_id: "resource:swe-bench"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both evaluate coding models with automated tests; MBPP uses entry-level single-function Python problems while SWE-bench uses real GitHub issues and repositories."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - {target_id: "tech:python", relation: "works_with", conditions: "Every MBPP problem asks for or contains Python code with Python assert tests.", status: "verified", evidence_ids: ["ev-001"]}
security:
  execution_model: "static_reference"
  permissions_required: ["filesystem_read", "code_execution_sandbox"]
  trust_notes: "Scoring executes model-generated Python against test asserts; run it only in a sandbox with no network or credentials."
evidence:
  - {id: "ev-001", claim: "The Google Research Datasets Hugging Face page presents MBPP full (974 rows) and sanitized (427 rows), CC-BY-4.0, each problem with description, code, and 3 tests.", source_url: "https://huggingface.co/datasets/google-research-datasets/mbpp", source_tier: "tier1_official_primary", version_scope: "current dataset card", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The paper Program Synthesis with Large Language Models (arXiv:2108.07732, Austin et al. 2021) introduced MBPP as a crowd-sourced code-generation benchmark.", source_url: "https://arxiv.org/abs/2108.07732", source_tier: "tier1_official_primary", version_scope: "paper", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official google-research mbpp README presents the Mostly Basic Python Problems benchmark with three automated tests per problem.", source_url: "https://github.com/google-research/google-research/tree/master/mbpp", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact split/config (full vs sanitized) and dataset revision must be cited with any score; they were not pinned to one revision for this record."
  - "Terms beyond the dataset-card CC-BY-4.0 licence were not pinned; confirm on the dataset page before redistributing a derived copy."
spec:
  resource_subtype: "benchmark"
  format: "Dataset of Python problems (full 974 / sanitized 427: task text, canonical code, 3 assert tests) distributed via Hugging Face"
  intended_audience: "Code-generation researchers, LLM evaluation engineers"
  standard_body: "Google Research (Austin et al.)"
---

# MBPP
## Overview
MBPP (Mostly Basic Python Problems) is a code-generation benchmark of crowd-sourced Python programming problems designed to be solvable by entry-level programmers. Each problem consists of a task description, a canonical code solution, and three automated test cases. The Google Research Datasets release provides a full configuration of 974 problems and a hand-verified sanitized subset of 427, introduced in Austin et al. 2021, "Program Synthesis with Large Language Models."

## When to use
- You compare code-generation models on a public entry-level Python problem set scored by unit tests (pass@k).
- You need a reproducible functional-correctness dataset with canonical solutions for small Python synthesis experiments.

## When to avoid
- You need evidence about real-repository coding ability; entry-level single-function problems do not represent SWE agent work.
- You cite raw MBPP scores without naming full vs sanitized config; the two configurations differ in size and verification.

## Installation and setup
Load the dataset with the Hugging Face `datasets` library; confirm exact config names on the dataset card for your revision:

```python
from datasets import load_dataset

ds = load_dataset("google-research-datasets/mbpp", "sanitized")
print(ds)
```

No benchmark server is published; scoring code (pass@k over generated completions) is supplied by your evaluation harness.

## Configuration and usage
Generate a solution per task text, then execute it against the problem's assert tests in a sandbox and aggregate pass@k. Always name the configuration you used:

```text
full       974 problems — broad crowd-sourced set
sanitized  427 problems — hand-verified subset
pass@k     fraction solved within k sampled completions (harness-defined)
```

Report config, split, k, and sampling/decoding settings with any MBPP score; full and sanitized numbers are not interchangeable.

## Limitations and trade-offs
- Large, public, exactly test-scored Python problem set, traded against entry-level difficulty, saturation, and contamination in training data.
- Problems are single-function/entry-level, so MBPP does not measure repository navigation, multi-file edits, or tool use.
- Three tests per problem is a thin specification; passing tests is evidence of correctness on those cases, not proof of a correct program.

## Security and trust
- Scoring executes model-generated Python against test asserts; run it only in a sandbox with no network or credentials.
- Treat downloaded dataset rows and generated completions as untrusted code input to your harness.
- Keep provider API keys in environment variables; evaluation harnesses often log prompts and completions.

## Version notes
- No numbered latest_stable release is recorded; cite the dataset configuration and revision you used.
- Dataset card licence is CC-BY-4.0 for the Google Research Datasets Hugging Face release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | HF dataset card: 974 full / 427 sanitized, CC-BY-4.0, 3 tests each | huggingface.co | 2026-12-11 |
| `ev-002` | Austin et al. 2108.07732 introduced MBPP | arxiv.org | 2026-12-11 |

**Unknowns:** Exact split/config (full vs sanitized) and dataset revision must be cited with any score; they were not pinned to one revision for this record. Terms beyond the dataset-card CC-BY-4.0 licence were not pinned; confirm on the dataset page before redistributing a derived copy.
