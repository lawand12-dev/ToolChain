---
schema_version: "2.0.0"
id: "resource:bigcodebench"
record_revision: 2
kind: "engineering_resource"
name: "BigCodeBench"
aliases: ["BigCodeBench benchmark"]
summary: "Function-level code-generation benchmark of practical, challenging Python tasks requiring diverse library calls, scored by executing generated code against unit tests."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "coding-agent", "llm", "python", "testing"]
maintainer:
  name: "BigCode Project"
  type: "community"
  url: "https://github.com/bigcode-project/bigcodebench"
external_ids:
  github_repo: "bigcode-project/bigcodebench"
links:
  official_site: null
  documentation: https://bigcode-bench.github.io/
  repository: "https://github.com/bigcode-project/bigcodebench"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public benchmark repository; a single licence expression covering code, tasks, and tests was not pinned for this record."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "archived"
  replaced_by: null
  note: "GitHub marks the official repository archived and read-only (2026-07-20); remote evaluation is offered via the project evaluator endpoints."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 0.2.4
  tracked_majors:
  - major: "0"
    status: "current"
    released_at: null
fit:
  use_when:
    - {statement: "You evaluate whether LLMs can solve practical function-level Python tasks that require composing diverse library calls, not toy algorithmic prompts.", evidence_ids: ["ev-001"]}
    - {statement: "You want unit-test-verified code generation with a remote evaluation endpoint instead of trusting model-reported pass rates.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need repository-level agent evaluation across many files and languages; BigCodeBench tasks are single-function Python specifications.", evidence_ids: ["ev-001"]}
    - {statement: "You require deterministic greedy scores without controlling the evaluator backend; batch inference results vary by batch size and version.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Richer, more realistic library-use tasks than HumanEval-style prompts, traded against evaluator-backend variance and an archived upstream repository.", evidence_ids: ["ev-001"]}
relationships:
  - {target_id: "resource:humaneval", relation: "alternative_to", conditions: "BigCodeBench keeps the HumanEval-like function-level shape but uses much more complex instructions and diverse function calls.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "resource:bfcl", relation: "alternative_to", conditions: "Both are code benchmarks with executable evaluation; BigCodeBench tests complex function-level generation while BFCL tests function calling.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "resource:terminal-bench", relation: "alternative_to", conditions: "Both evaluate model-generated work with automated scoring; BigCodeBench focuses on function-level code tasks while Terminal-Bench tests full terminal-agent workflows.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_write", "outbound_network", "code_execution_sandbox"]
  trust_notes: "Evaluation executes model-generated code; run it in a sandbox with no credentials, and note the official repository is archived/read-only."
evidence:
  - {id: "ev-001", claim: "The official bigcode-project/bigcodebench repository defines BigCodeBench as function-level tasks with complex instructions and diverse function calls, with remote evaluation.", source_url: "https://github.com/bigcode-project/bigcodebench", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-002", "claim": "Official bigcode-project/bigcodebench LICENSE file states the Apache-2.0 license terms.", "source_url": "https://raw.githubusercontent.com/bigcode-project/bigcodebench/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official repository is listed under the Apache-2.0 license, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/bigcode-project/bigcodebench", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official bigcode-project/bigcodebench repository publishes the BigCodeBench dataset tasks and evaluation harness."
    source_url: "https://github.com/bigcode-project/bigcodebench"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official bigcode-project/bigcodebench release v0.2.4 confirms BigCodeBench version 0.2.4."
    source_url: "https://github.com/bigcode-project/bigcodebench/releases/tag/v0.2.4"
    source_tier: "tier1_official_primary"
    version_scope: "0.2.4"
    observed_at: "2026-12-15"
unknowns:
  - "A licence expression covering benchmark code, task data, and tests was not pinned in this record; confirm terms in the repository before redistributing data."
  - "The official repository was archived (read-only) in 2026; confirm which dataset mirror and evaluator endpoint remain authoritative for your run."
spec:
  resource_subtype: "benchmark"
  format: "Function-level Python tasks with complex instructions and diverse library calls, scored by unit-test execution via local or remote evaluation"
  intended_audience: "LLM code-generation researchers, evaluation engineers, model-comparison teams"
  standard_body: "BigCode Project"
  spec_version: null
  last_major_update: null
---

# BigCodeBench

## Overview
BigCodeBench is a benchmark for solving practical and challenging tasks via code, designed to evaluate the true programming capabilities of LLMs in a more realistic setting. It keeps the HumanEval-like function-level shape but uses much more complex instructions and diverse function calls spanning many libraries. Generated code is scored by execution against unit tests, with a remote evaluation path so submitters do not have to trust locally reported results. The official GitHub repository is now archived and read-only.

## When to use
- You evaluate whether LLMs can solve practical function-level Python tasks that require composing diverse library calls, not toy algorithmic prompts.
- You want unit-test-verified code generation with a remote evaluation endpoint instead of trusting model-reported pass rates.

## When to avoid
- You need repository-level agent evaluation across many files and languages; BigCodeBench tasks are single-function Python specifications.
- You require deterministic greedy scores without controlling the evaluator backend; batch inference results vary by batch size and version.

## Installation and setup
Clone the official (now archived) repository and follow its README for the evaluator you will use:
```bash
git clone https://github.com/bigcode-project/bigcodebench.git
cd bigcodebench
```

## Configuration and usage
The project supports remote evaluation: batch inference is the default, while `--bs 1` gives more deterministic results for greedy decoding, per the repository README. Pin the dataset revision and evaluator backend, generate completions for the task split, submit them to the remote evaluator (or run the local harness in a sandbox), and report backend, batch size, and decoding settings with every score. Confirm exact flags in the pinned README before a run.

## Limitations and trade-offs
- Richer, more realistic library-use tasks than HumanEval-style prompts, traded against evaluator-backend variance and an archived upstream repository.
- Single-function tasks do not measure repository navigation, multi-file editing, or long-horizon agent behaviour.
- Results can vary between evaluator versions and batch sizes; greedy comparisons need `--bs 1` discipline.

## Security and trust
- Evaluation executes model-generated code; run it only in an isolated sandbox with no network credentials or provider keys.
- The official repository is archived/read-only: verify you are using the intended dataset mirror and evaluator endpoint.
- Treat downloaded task data and completion files as untrusted input to the harness.

## Version notes
- No numbered latest_stable is recorded in this record (null per policy); cite the dataset revision and evaluator version used.
- Upstream status: repository archived on GitHub in 2026; plan for mirror-based data access rather than new upstream releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official repository: tasks, remote evaluation, archived status | github.com | 2026-12-11 |

**Unknowns:** A licence expression covering benchmark code, task data, and tests was not pinned in this record; confirm terms in the repository before redistributing data. The official repository was archived (read-only) in 2026; confirm which dataset mirror and evaluator endpoint remain authoritative for your run.
