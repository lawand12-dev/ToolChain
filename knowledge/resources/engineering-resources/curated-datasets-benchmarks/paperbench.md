---
schema_version: "2.0.0"
id: "resource:paperbench"
record_revision: 2
kind: "engineering_resource"
name: "PaperBench"
aliases: ["PaperBench benchmark"]
summary: "Benchmark where AI agents must replicate 20 ICML 2024 Spotlight and Oral papers from scratch, graded against 8,316 rubric tasks and an LLM judge benchmark."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "coding-agent", "llm", "python"]
maintainer:
  name: "OpenAI"
  type: "company"
  url: "https://openai.com"
external_ids:
  github_repo: "openai/frontier-evals"
links:
  official_site: "https://openai.com/index/paperbench/"
  documentation: "https://github.com/openai/frontier-evals/blob/main/project/paperbench/README.md"
  repository: "https://github.com/openai/frontier-evals"
  changelog: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed official frontier-evals repository; model API and compute costs for long-horizon replication runs are separate."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "PaperBench lives in project/paperbench of openai/frontier-evals (formerly openai/preparedness); each eval is an isolated uv project."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You evaluate AI agents on end-to-end replication of AI research papers, from understanding contributions to running experiments.", evidence_ids: ["ev-001"]}
    - {statement: "You compare research-agent scaffolds with hierarchical rubric grading (8,316 gradable subtasks) rather than a single pass/fail.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need a fast, deterministic test-based coding benchmark; PaperBench uses rubrics and an LLM judge and runs are long-horizon.", evidence_ids: ["ev-001"]}
    - {statement: "You need GitHub issue-resolution tasks with unit tests; that is SWE-bench-style evaluation, not paper replication from scratch.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Realistic research-replication measurement with author-reviewed rubrics, traded against high compute cost and LLM-judge grading variance.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:swe-bench-live", relation: "alternative_to", conditions: "Both evaluate coding agents end-to-end; PaperBench replicates whole papers from scratch, SWE-bench Live resolves real GitHub issues verified by tests.", status: "conditional", evidence_ids: ["ev-001", "ev-002"]}
  - {target_id: "tech:python", relation: "works_with", conditions: "PaperBench agent/codebase work and the frontier-evals harness are Python/uv projects.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "resource:swe-bench", relation: "alternative_to", conditions: "Both evaluate coding agents end-to-end by tests; PaperBench replicates whole papers while SWE-bench resolves GitHub issues in existing repositories.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write", "outbound_network"]
  trust_notes: "Agents develop and execute experiment codebases from scratch; run only in isolated, resource-capped environments with keys kept outside tasks."
evidence:
  - {id: "ev-001", claim: "OpenAI introduces PaperBench: agents replicate 20 ICML 2024 Spotlight and Oral papers from scratch, graded by rubrics totalling 8,316 tasks plus an LLM judge.", source_url: "https://openai.com/index/paperbench/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official openai/frontier-evals repository (MIT) contains PaperBench under project/paperbench and documents uv-based per-eval setup.", source_url: "https://github.com/openai/frontier-evals", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official frontier-evals PaperBench README states the repo contains the dataset and code for the PaperBench paper on replicating AI research.", source_url: "https://github.com/openai/frontier-evals/blob/main/project/paperbench/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
unknowns:
  - "Exact rubric and LLM-judge versions change over time and were not pinned for this record; cite the repository commit and judge configuration you evaluated with."
  - "Licence/access terms for the replicated papers' own artefacts are per original paper and were not pinned beyond the MIT code licence here."
spec:
  resource_subtype: "benchmark"
  format: "Paper-replication benchmark (20 ICML 2024 papers decomposed into 8,316 rubric-graded subtasks, graded by rubric/LLM judge)"
  intended_audience: "AI research-agent researchers, evaluation engineers studying long-horizon replication"
  standard_body: "OpenAI PaperBench authors"
  spec_version: null
  last_major_update: null
---

# PaperBench
## Overview
PaperBench evaluates whether AI agents can replicate state-of-the-art AI research. An agent is given an ICML 2024 Spotlight or Oral paper and must, from scratch, understand its contributions, develop a codebase, and successfully execute the experiments. Grading uses hierarchical rubrics, co-developed with each paper's authors, totalling 8,316 individually gradable tasks, and an automatically developed LLM-based judge with its own judge benchmark. OpenAI open-sources the code in the frontier-evals repository under project/paperbench.

## When to use
- You evaluate AI agents on end-to-end replication of AI research papers, from understanding contributions to running experiments.
- You compare research-agent scaffolds with hierarchical rubric grading (8,316 gradable subtasks) rather than a single pass/fail.

## When to avoid
- You need a fast, deterministic test-based coding benchmark; PaperBench uses rubrics and an LLM judge and runs are long-horizon.
- You need GitHub issue-resolution tasks with unit tests; that is SWE-bench-style evaluation, not paper replication from scratch.

## Installation and setup
Clone the official frontier-evals repository and work inside the PaperBench project, which the repository documents as an isolated uv project:

```bash
git clone https://github.com/openai/frontier-evals.git
cd frontier-evals/project/paperbench
uv sync
```

Follow that project's README for model/provider keys (environment variables), data setup, and runtime details for your pinned commit.

## Configuration and usage
Treat each replication as an agent task with a goal (reproduce the paper) plus rubric/LLM-judge grading of the produced codebase and experiment outputs. Confirm the exact run entry points in project/paperbench for your pinned version:

```bash
# confirm exact commands in project/paperbench/README.md for your pinned commit
uv sync
ls
```

Report paper set, rubric/judge configuration, model, scaffold, and compute budget with scores; judge and rubric versions affect comparability.

## Limitations and trade-offs
- Realistic research-replication measurement with author-reviewed rubrics, traded against high compute cost and LLM-judge grading variance.
- Only 20 papers, all ICML 2024 Spotlight/Oral, so results do not generalise to all of science or to routine software work.
- Human-baseline comparison in the paper shows frontier agents still trail expert humans, so absolute scores need careful interpretation.

## Security and trust
- Agents develop and execute experiment codebases from scratch; run only in isolated, resource-capped environments with keys kept outside tasks.
- Pin dependencies and review setup scripts before execution; replicated experiments can download data and execute arbitrary code.
- Keep API keys in environment variables; trajectories and logs may contain prompts, paper text, and generated code.

## Version notes
- No numbered latest_stable is recorded; PaperBench is the project/paperbench subproject of frontier-evals at a pinned commit.
- Code in the official repository is MIT-licensed per the repository licence; original-paper artefact terms are per paper.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official OpenAI PaperBench introduction: 20 papers, 8,316 rubric tasks, LLM judge | openai.com | 2026-12-11 |
| `ev-002` | Official openai/frontier-evals repository (MIT), project/paperbench | github.com | 2026-12-11 |

**Unknowns:** Exact rubric and LLM-judge versions change over time and were not pinned for this record; cite the repository commit and judge configuration you evaluated with. Licence/access terms for the replicated papers' own artefacts are per original paper and were not pinned beyond the MIT code licence here.
