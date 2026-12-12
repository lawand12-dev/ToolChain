---
schema_version: 2.0.0
id: resource:swe-bench
record_revision: 1
kind: engineering_resource
name: SWE-bench & SWE-bench Verified
aliases:
  - SWE-bench
  - SWE-bench Verified
  - SWE-bench Multilingual
summary: Open-source software engineering benchmark evaluating AI coding agents on real GitHub repository issues using deterministic Docker test-suite harnesses.
primary_category: engineering-resources
subcategory: curated-datasets-benchmarks
tags:
  - open-source
  - benchmark
  - testing
  - containers
  - python
  - evidence-first
maintainer:
  name: Princeton NLP / SWE-bench Authors
  type: community
  url: https://www.swebench.com
external_ids:
  context7_id: /swe-bench/swe-bench
  github_repo: SWE-bench/SWE-bench
  purl: pkg:pypi/swebench
  pypi_package: swebench
links:
  official_site: https://www.swebench.com
  documentation: https://www.swebench.com/SWE-bench/
  repository: https://github.com/SWE-bench/SWE-bench
  changelog: https://github.com/SWE-bench/SWE-bench/releases
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed evaluation harness and public Hugging Face benchmark datasets.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - cloud
languages:
  - Python
software_status:
  state: active
  replaced_by: null
  note: De facto public benchmark suite for evaluating coding agents and models (includes SWE-bench Verified and Multilingual variants).
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 120
versions:
  scheme: unversioned
  latest_stable: Verified
  tracked_majors: [{"major": "5", "status": "current", "released_at": "2026-08-17"}]
  lts: null
  tracked_majors: [{"major": "5", "status": "current", "released_at": "2026-08-17"}]
fit:
  use_when:
    - statement: You are evaluating or comparing coding agents, prompt scaffolds, or open-weight coding models on reproducible real-world bug-fix tasks.
      evidence_ids:
        - ev-001
    - statement: You want a containerized test harness pattern (`FAIL_TO_PASS` and `PASS_TO_PASS` tests) to inspire private internal agent evals.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You assume high public SWE-bench scores automatically guarantee performance on your proprietary TypeScript/Go/Rust codebase without building internal evals.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Public Python repositories in classic SWE-bench face benchmark saturation and training-data contamination risks; pair with SWE-bench Multilingual and private repo evals.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:docker
    relation: requires
    source_version_range: null
    target_version_range: null
    conditions: SWE-bench runs every candidate patch inside an isolated Docker container per task instance.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:python
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: The SWE-bench evaluation harness and datasets are implemented in Python.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:swe-agent
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: SWE-agent is a reference scaffold evaluated on SWE-bench datasets inside per-task Docker containers.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required:
    - docker_daemon
    - filesystem_write
  trust_notes: Execute agent-generated patches strictly inside network-isolated containers because untrusted patches run arbitrary pytest/build scripts.
evidence:
  - id: ev-001
    claim: SWE-bench (MIT) provides real GitHub issue datasets and a Dockerized evaluation harness measuring deterministic FAIL_TO_PASS test resolution.
    source_url: https://www.swebench.com
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-002
    claim: Official changelog or releases page for SWE-bench & SWE-bench Verified lists versioned releases and changes.
    source_url: https://github.com/SWE-bench/SWE-bench/releases
    source_tier: tier1_official_primary
    version_scope: Verified
    observed_at: 2026-12-11
  - id: ev-003
    claim: Official documentation for SWE-bench & SWE-bench Verified describes setup, features, and usage workflows.
    source_url: https://www.swebench.com/SWE-bench/
    source_tier: tier1_official_primary
    version_scope: Verified
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official repository for SWE-bench & SWE-bench Verified contains source code, README, and project documentation.
    source_url: https://github.com/SWE-bench/SWE-bench
    source_tier: tier1_official_primary
    version_scope: Verified
    observed_at: 2026-12-11
  - id: ev-005
    claim: "Tracked majors (5) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (5) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - Leaderboard rankings change weekly as new models and agent scaffolds are submitted; always inspect date, scaffold, and cost per resolved instance.
spec:
  resource_subtype: benchmark
  format: Hugging Face dataset + Dockerized Python harness
  intended_audience: AI engineers, coding-agent builders, model evaluators
  standard_body: Princeton NLP / SWE-bench Contributors
---

# SWE-bench & SWE-bench Verified

## Overview
SWE-bench is the primary open-source benchmark for evaluating autonomous coding agents and LLMs on real-world software engineering tasks. Each instance pairs a historical GitHub issue and repository commit with isolated Docker test suites that verify whether a generated git patch fixes failing tests without breaking existing passing tests.

## When to use
- Benchmarking coding-agent scaffolds, context-retrieval strategies, or fine-tuned open-weight models using deterministic Docker pass/fail verification.
- Adopting the `FAIL_TO_PASS` / `PASS_TO_PASS` container harness pattern to create private company-specific agent benchmarks.

## When to avoid
- Treating leaderboard percentages as the sole decision criterion when choosing models for frontend UI, greenfield architecture, or non-Python stacks.

## Installation and setup
```bash
pip install swebench
```

## Configuration and usage
```bash
python -m swebench.harness.run_evaluation \
  --dataset_name princeton-nlp/SWE-bench_Verified \
  --predictions_path ./predictions.jsonl \
  --max_workers 4 \
  --run_id baseline-eval
```

## Limitations and trade-offs
- Evaluating all 500 Verified instances requires substantial Docker disk space (100+ GB) and compute time.
- Classic Python-only splits can suffer from memorization or test-suite overfitting; complement with Multilingual and held-out private repository issues.

## Security and trust
- Always disable outbound container networking during harness execution so model-generated patches cannot exfiltrate environment variables or download external code during `pytest`.

## Version notes
- `SWE-bench Verified` and `SWE-bench Multilingual` suites (verified 2026-12-01 via `https://www.swebench.com`).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT Dockerized coding-agent benchmark and Verified split | swebench.com / GitHub | 2026-12-01 |
| `ev-002` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-003` | Official documentation | Official docs | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Leaderboard rankings change weekly as new models and agent scaffolds are submitted; always inspect date, scaffold, and cost per resolved instance.
