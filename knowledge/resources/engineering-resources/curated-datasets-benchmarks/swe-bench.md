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
  - target_id: tech:beautifulsoup4
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:chardet
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:gitpython
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:typer
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:tenacity
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:tiktoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:anthropic-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:jedi
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:peft
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:flash-attention
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:mkdocs-material
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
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
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:beautifulsoup4 for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: beautifulsoup4 (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:chardet for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: chardet (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:datasets for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: datasets (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:gitpython for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: GitPython (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:python-dotenv for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: python-dotenv (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: PyYAML (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:requests for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: requests (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:rich for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: rich (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:typer for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: typer (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:tenacity for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: tenacity (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:tqdm for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: tqdm (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:protobuf for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: protobuf; extra == "datasets" (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:tiktoken for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: tiktoken; extra == "datasets" (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:transformers for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: transformers; extra == "datasets" (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:openai-api for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: openai; extra == "datasets" (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:anthropic-api for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: anthropic; extra == "datasets" (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:jedi for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: jedi; extra == "datasets" (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:pytorch for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: torch>=2.0.0; extra == "inference" (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:peft for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: peft; extra == "inference" (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:flash-attention for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: flash_attn>=2.0.0; extra == "inference" (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:pytest for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: pytest; extra == "test" (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: pytest-cov; extra == "test" (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:mkdocs-material for resource:swe-bench: PyPI requires_dist of swebench@5.0.2: mkdocs-material; extra == "docs" (source: https://pypi.org/pypi/swebench/json).'
    source_url: https://pypi.org/pypi/swebench/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
