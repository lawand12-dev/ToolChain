---
schema_version: "2.0.0"
id: "resource:sci-code"
record_revision: 2
kind: "engineering_resource"
name: "SciCode"
aliases: ["SciCode benchmark"]
summary: "Research-coding benchmark of 338 scientist-decomposed subproblems from 80 real scientific problems, testing LLM code generation for numerical methods, simulation, and scientific calculation."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "coding-agent", "llm", "python"]
maintainer:
  name: "SciCode benchmark authors"
  type: "community"
  url: "https://github.com/scicode-bench/SciCode"
external_ids:
  github_repo: "scicode-bench/SciCode"
links:
  official_site: "https://scicode-bench.github.io/"
  documentation: "https://github.com/scicode-bench/SciCode/blob/main/README.md"
  repository: "https://github.com/scicode-bench/SciCode"
  changelog: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed official evaluation repository per its licence; model API costs for evaluated models are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "NeurIPS 2024 Datasets and Benchmarks paper; dataset also released via Hugging Face Datasets (2025-02 per repository)."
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
    - {statement: "You evaluate LLMs on realistic scientific research coding, where problems factorise into subproblems needing knowledge recall, reasoning, and code synthesis.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You must separate a model's scientific-knowledge gaps from pure coding ability by toggling scientist-annotated background descriptions.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need GitHub issue-resolution evaluation with repository context; SciCode problems are standalone scientific coding tasks, not repo issues.", evidence_ids: ["ev-001"]}
    - {statement: "You need everyday data-science library snippets (NumPy/pandas-style questions); that is DS-1000's scope, not research-level simulation code.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Scientist-curated, research-grade problems with gold solutions/tests, traded against hard, narrow problems where even strong models solve few main problems.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:swe-bench", relation: "alternative_to", conditions: "Both score generated code by tests; SciCode decomposes real scientific problems into subproblems, SWE-bench uses GitHub issues in existing repositories.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:python", relation: "works_with", conditions: "SciCode evaluation/generation code in the official repository is Python (pip install -e .).", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "resource:ds1000", relation: "alternative_to", conditions: "Both score generated code by execution; SciCode decomposes scientific research problems while DS-1000 covers data-science library snippets.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write", "outbound_network"]
  trust_notes: "Generated scientific code is executed for evaluation; run it in an isolated sandbox and do not expose provider keys inside task environments."
evidence:
  - {id: "ev-001", claim: "The official scicode-bench/SciCode repository (Apache-2.0) contains evaluation code for SciCode, 338 subproblems decomposed from 80 main problems.", source_url: "https://github.com/scicode-bench/SciCode", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official SciCode project site presents scientist-curated research problems across natural-science subfields, with optional background and gold tests.", source_url: "https://scicode-bench.github.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official SciCode README states the repository contains evaluation code for the SciCode research coding benchmark paper.", source_url: "https://github.com/scicode-bench/SciCode/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
unknowns:
  - "Exact subfield/domain counts are stated inconsistently across the project site and repository; cite the dataset version you evaluated on rather than a domain count."
  - "Numeric test data are distributed separately (repository instructions/Hugging Face); confirm its current access terms and file placement for your pinned version."
spec:
  resource_subtype: "benchmark"
  format: "Scientist-curated research coding problems decomposed into 338 subproblems from 80 main problems, with gold solutions and test cases"
  intended_audience: "Scientific-AI researchers, LLM evaluation engineers, research software teams"
  standard_body: "SciCode authors"
  spec_version: null
  last_major_update: null
---

# SciCode
## Overview
SciCode is a benchmark of language models generating code for realistic scientific research problems, curated by scientists. Problems are drawn from real research workflows (numerical methods, simulation of systems, scientific calculation) and naturally factorise into subproblems, giving 338 subproblems decomposed from 80 main problems across natural-science subfields. It offers optional scientist-annotated background descriptions, gold-standard solutions, and test cases. The official scicode-bench/SciCode repository holds the evaluation code under Apache-2.0.

## When to use
- You evaluate LLMs on realistic scientific research coding, where problems factorise into subproblems needing knowledge recall, reasoning, and code synthesis.
- You must separate a model's scientific-knowledge gaps from pure coding ability by toggling scientist-annotated background descriptions.

## When to avoid
- You need GitHub issue-resolution evaluation with repository context; SciCode problems are standalone scientific coding tasks, not repo issues.
- You need everyday data-science library snippets (NumPy/pandas-style questions); that is DS-1000's scope, not research-level simulation code.

## Installation and setup
Clone the official repository, install the package, and place the numeric test results file where your pinned version expects it, per its README:

```bash
git clone https://github.com/scicode-bench/SciCode.git
cd SciCode
pip install -e .
ls eval
```

Dataset/test-data access details change between releases (repository instructions, project site download, and Hugging Face release); confirm the current route before downloading.

## Configuration and usage
The repository recommends evaluating via its inspect_ai integration, and warns that the older two-step scripts are deprecated. Confirm the exact commands for your pinned version:

```bash
# outline from the README; confirm paths and model names for your pinned version
cd eval/inspect_ai
inspect eval scicode.py --model openai/gpt-4o --temperature 0
```

Always state whether background descriptions were provided and whether solutions carry over between subproblems; difficulty changes materially between settings.

## Limitations and trade-offs
- Scientist-curated, research-grade problems with gold solutions/tests, traded against hard, narrow problems where even strong models solve few main problems.
- Subproblem scores inflate perceived ability: report main-problem resolve rate alongside subproblem accuracy.
- Optional background descriptions change what is being measured (knowledge recall versus coding), so settings are not interchangeable.

## Security and trust
- Generated scientific code is executed for evaluation; run it in an isolated sandbox and do not expose provider keys inside task environments.
- Review numeric test-data files and setup scripts before running them, and cap runtime/memory for simulation code.
- Keep model-provider keys in environment variables; outputs may log prompts, scientific background text, and generated code.

## Version notes
- No numbered latest_stable is recorded; cite the repository commit and dataset release (including the Hugging Face release) you used.
- Code in the official repository is Apache-2.0-licensed per the repository licence.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official SciCode repository (Apache-2.0), 338 subproblems / 80 main problems | github.com | 2026-12-11 |
| `ev-002` | Official SciCode project site: scientist-curated problems, optional background, gold tests | scicode-bench.github.io | 2026-12-11 |

**Unknowns:** Exact subfield/domain counts are stated inconsistently across the project site and repository; cite the dataset version you evaluated on rather than a domain count. Numeric test data are distributed separately (repository instructions/Hugging Face); confirm its current access terms and file placement for your pinned version.
