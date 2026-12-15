---
schema_version: "2.0.0"
id: "resource:humaneval"
record_revision: 2
kind: "engineering_resource"
name: "HumanEval"
aliases: ["human-eval", "humaneval benchmark"]
summary: "Code-generation benchmark of 164 hand-written Python programming problems with unit tests, used to measure functional correctness of LLM-generated code."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "python", "reference"]
maintainer:
  name: "OpenAI"
  type: "company"
  url: "https://openai.com"
external_ids:
  github_repo: "openai/human-eval"
links:
  official_site: null
  documentation: "https://github.com/openai/human-eval/blob/master/README.md"
  repository: "https://github.com/openai/human-eval"
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public benchmark repository; a single licence expression covering code, prompts, and tests was not verified for this record."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Canonical pass@k code-generation benchmark from the Codex paper; small, public, and now heavily represented in training data."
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
    - {statement: "You compare code-generation models on a small public pass@k problem set with unit-test verification.", evidence_ids: ["ev-002"]}
    - {statement: "You need a reproducible functional-correctness harness for Python function synthesis experiments.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need evidence about real-repository coding ability, where larger agentic benchmarks represent work better.", evidence_ids: ["ev-002"]}
    - {statement: "You cite HumanEval scores as capability proof despite likely training-data contamination.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Tiny, exact, reproducible correctness measurement, traded against saturation and contamination in modern model training data.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - target_id: tech:python
    relation: requires
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: resource:bigcodebench
    relation: alternative_to
    conditions: "Both evaluate generated code against tests; HumanEval uses short docstring tasks while BigCodeBench uses complex instructions and diverse function calls."
    status: conditional
    evidence_ids: ["ev-001"]
  - target_id: resource:gpqa
    relation: alternative_to
    conditions: "Both are benchmark datasets with automated scoring; HumanEval tests code generation while GPQA tests graduate-level science questions."
    status: conditional
    evidence_ids: ["ev-001"]
security:
  execution_model: "static_reference"
  permissions_required: ["filesystem_read", "code_execution_sandbox"]
  trust_notes: "HumanEval scoring executes model-generated code against tests; run it only in a sandbox with no network or credentials."
evidence:
  - {id: "ev-001", claim: "The official openai/human-eval repository contains the HumanEval dataset, prompts, tests, and the pass@k evaluation harness.", source_url: "https://github.com/openai/human-eval", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official HumanEval README documents the 164-problem dataset, canonical solutions, and functional-correctness evaluation.", source_url: "https://github.com/openai/human-eval/blob/master/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official openai/human-eval LICENSE file states the MIT license terms.", "source_url": "https://raw.githubusercontent.com/openai/human-eval/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official repository is listed under the MIT license (About > Resources), per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/openai/human-eval", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official openai/human-eval README instructs users to use Python 3.7 or later for the evaluation harness."
    source_url: "https://raw.githubusercontent.com/openai/human-eval/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "A single licence expression covering benchmark code, problem statements, and tests was not verified for this record on 2026-12-11; confirm terms in the repository before redistributing data."
  - "Exact latest stable release number was not pinned; dataset revisions are tracked in the repository rather than numbered releases."
spec:
  resource_subtype: "benchmark"
  format: "164 Python problems (prompt, canonical solution, unit tests) plus a pass@k evaluation harness"
  intended_audience: "LLM and code-generation researchers, evaluation engineers"
  standard_body: "OpenAI"
  spec_version: "HumanEval (Codex paper)"
  last_major_update: null
---

# HumanEval

## Overview
HumanEval is a benchmark of 164 hand-written Python programming problems, each with a function signature and docstring prompt, a canonical solution, and unit tests. Models generate a function body; the harness checks functional correctness and reports pass@k, the fraction of problems solved within k samples.

## When to use
- You compare code-generation models on a small public pass@k problem set with unit-test verification.
- You need a reproducible functional-correctness harness for Python function synthesis experiments.

## When to avoid
- You need evidence about real-repository coding ability, where larger agentic benchmarks represent work better.
- You cite HumanEval scores as capability proof despite likely training-data contamination.

## Installation and setup
Clone the benchmark repository; nothing is published as a package service:
```bash
git clone https://github.com/openai/human-eval.git
cd human-eval
```

## Configuration and usage
Feed completions through the provided correctness harness, for example:
```python
from human_eval.evaluation import evaluate_functional_correctness

result = evaluate_functional_correctness(
    sample_file="samples.jsonl", k=[1, 10, 100])
print(result["pass@1"])
```

## Limitations and trade-offs
- 164 problems is small: score differences are noisy and task diversity is limited.
- Contamination is a first-order concern because the public set is widely mirrored in training corpora.
- Python function synthesis does not represent repository-level software engineering work.

## Security and trust
- Evaluation executes untrusted model output; sandbox it with no network, no credentials, and resource limits.
- Treat sample files as untrusted input to the harness and validate them before scoring.

## Version notes
- No numbered latest_stable release is recorded; the repository is the living reference for dataset revisions.
- Licence expression was not pinned in this record; verify in the repository before redistributing the dataset.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official HumanEval repository | github.com | 2026-12-11 |
| `ev-002` | Official HumanEval README | github.com | 2026-12-11 |

**Unknowns:** A single licence expression covering benchmark code, problem statements, and tests was not verified for this record on 2026-12-11; confirm terms in the repository before redistributing data. Exact latest stable release number was not pinned; dataset revisions are tracked in the repository rather than numbered releases.
