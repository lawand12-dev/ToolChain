---
schema_version: "2.0.0"
id: "resource:big-bench"
record_revision: 2
kind: "engineering_resource"
name: "BIG-Bench"
aliases: ["BIG-bench", "Beyond the Imitation Game benchmark"]
summary: "Collaborative benchmark of diverse tasks from linguistics, math, reasoning, biology, physics, and software development, designed to probe capability limits of language models."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "llm", "reference"]
maintainer:
  name: "BIG-bench contributors"
  type: "community"
  url: "https://github.com/google"
external_ids:
  github_repo: "google/BIG-bench"
links:
  official_site: null
  documentation: "https://github.com/google/BIG-bench/blob/HEAD/README.md"
  repository: "https://github.com/google/BIG-bench"
  changelog: null
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public collaborative benchmark repository; per-task licence terms vary and were not pinned for this record."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Beyond the Imitation Game collaborative benchmark; paper reports 204 tasks contributed across many institutions with human-rater baselines."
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
    - {statement: "You probe broad language-model capabilities and failure modes across many diverse task types, beyond any one narrow metric.", evidence_ids: ["ev-002"]}
    - {statement: "You study how performance scales and where breakthrough versus gradual-improvement behaviour appears across tasks.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a single production-readiness score; BIG-bench aggregates heterogeneous tasks with different metrics and difficulties.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot check per-task terms and scoring; contributed tasks vary in format, metric, and licence.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Unusually broad task coverage with human baselines, traded against heterogeneous quality, metrics, and aggregate-score meaning.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", conditions: "BIG-bench task scoring/generation code in the repository is Python.", status: "conditional", evidence_ids: ["ev-001"]}
  - target_id: "resource:math-benchmark"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "BIG-bench and MATH are both capability benchmarks; BIG-bench spans many task types while MATH focuses on mathematical problem solving."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-005"]
  - target_id: "tech:huggingface"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "BIG-bench tasks and scoring code can be loaded alongside Hugging Face datasets in Python evaluation harnesses."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write"]
  trust_notes: "Scoring code is contributed task code: review loaders/metrics before running, pin the repository commit, and keep API keys in environment variables."
evidence:
  - {id: "ev-001", claim: "The official google/BIG-bench repository publishes the Beyond the Imitation Game collaborative benchmark for measuring language-model capabilities.", source_url: "https://github.com/google/BIG-bench", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The BIG-bench paper describes 204 tasks across linguistics, math, reasoning, biology, physics, software development, and more, with human-rater baselines.", source_url: "https://arxiv.org/abs/2206.04615", source_tier: "tier1_official_primary", version_scope: "paper", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official google/BIG-bench LICENSE file is the Apache License, Version 2.0 text.", source_url: "https://raw.githubusercontent.com/google/BIG-bench/main/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official repository is listed under the Apache-2.0 license, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/google/BIG-bench", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official hendrycks/math repository publishes the MATH benchmark of mathematics problems.", source_url: "https://github.com/hendrycks/math", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-006", claim: "Official Hugging Face site presents the Hub for publishing and sharing machine-learning models and datasets.", source_url: "https://huggingface.co/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Licence terms vary per contributed task and were not pinned for this record on 2026-12-11; confirm per task before redistributing items."
  - "Latest stable task subset/commit was not pinned for this record; cite the exact BIG-bench tasks and commit you scored."
spec:
  resource_subtype: "benchmark"
  format: "Collaborative task suite (204 tasks in the paper) with task definitions and scoring code, plus human-rater baselines"
  intended_audience: "LLM researchers, evaluation engineers, capability/scaling researchers"
  standard_body: "BIG-bench contributors"
---

# BIG-Bench
## Overview
BIG-bench (Beyond the Imitation Game) is a collaborative benchmark for measuring and extrapolating the capabilities of language models. The paper reports 204 tasks contributed by authors across many institutions, spanning linguistics, childhood development, math, common-sense reasoning, biology, physics, social bias, software development, and beyond. It focuses on tasks believed to be beyond current model capabilities and includes human expert raters performing all tasks as a baseline.

## When to use
- You probe broad language-model capabilities and failure modes across many diverse task types, beyond any one narrow metric.
- You study how performance scales and where breakthrough versus gradual-improvement behaviour appears across tasks.

## When to avoid
- You need a single production-readiness score; BIG-bench aggregates heterogeneous tasks with different metrics and difficulties.
- You cannot check per-task terms and scoring; contributed tasks vary in format, metric, and licence.

## Installation and setup
Clone the official repository and follow its README for task/scoring setup (Python required):

```bash
git clone https://github.com/google/BIG-bench.git
cd BIG-bench
ls
```

Pin the repository commit; task definitions and metrics evolve as contributors add tasks.

## Configuration and usage
Select tasks explicitly, run your model through each task metric (generation, multiple-choice, or scoring as the task defines), and report per-task results rather than only an aggregate:

```bash
# confirm exact generation/scoring entry points in the README for your pinned commit
ls
```

Disclose task subset, prompt format, and metric per task; a single BIG-bench average hides exactly the capability differences the benchmark was built to expose.

## Limitations and trade-offs
- Heterogeneity is the point and the cost: tasks differ in quality, metric, and difficulty, so aggregate scores have limited meaning.
- Many targeting-beyond-current-capability tasks saturate or break differently as models scale; re-check task difficulty over time.
- Per-task licences and contamination risk vary; wide public reuse needs per-task verification.

## Security and trust
- Review contributed scoring/loader code before running it; pin commits and run generation in environments without unnecessary credentials.
- Keep prompts/logs free of secrets, especially when calling external model APIs.
- Do not train on benchmark tasks unless your protocol explicitly allows and discloses it.

## Version notes
- No numbered latest_stable release is recorded; pin the repository commit and task subset you evaluated.
- Licence terms vary per task and were not pinned in this record; verify per task before redistribution.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official BIG-bench repository | github.com | 2026-12-11 |
| `ev-002` | BIG-bench paper describing scope and 204 tasks | arxiv.org | 2026-12-11 |

**Unknowns:** Licence terms vary per contributed task and were not pinned for this record on 2026-12-11; confirm per task before redistributing items. Latest stable task subset/commit was not pinned for this record; cite the exact BIG-bench tasks and commit you scored.
