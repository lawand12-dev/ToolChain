---
schema_version: "2.0.0"
id: "resource:multi-swe-bench"
record_revision: 2
kind: "engineering_resource"
name: "Multi-SWE-bench"
aliases: ["multi-swe-bench", "multiswebench"]
summary: "Multilingual extension of SWE-bench evaluating coding agents on real GitHub issues across languages including Java, Go, Rust, and C/C++."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "coding-agent", "evaluation", "java", "go", "rust", "python"]
maintainer:
  name: "Multi-SWE-bench contributors"
  type: "community"
  url: "https://github.com/multi-swe-bench"
external_ids:
  github_repo: "multi-swe-bench/multi-swe-bench"
links:
  official_site: null
  documentation: "https://github.com/multi-swe-bench/multi-swe-bench/blob/main/README.md"
  repository: "https://github.com/multi-swe-bench/multi-swe-bench"
  changelog: "https://github.com/multi-swe-bench/multi-swe-bench/releases"
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public benchmark repository; exact licence expression was not verified for this record."
  status: "unknown"
platforms: ["linux"]
languages: ["Python", "Java", "Go", "Rust", "C", "C++"]
software_status:
  state: "active"
  note: "Multilingual SWE-bench-style benchmark mined from real PRs/issues across several ecosystems, beyond Python-only SWE-bench."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.0.0"
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2025-06-05"
fit:
  use_when:
    - {statement: "You evaluate coding agents on real multilingual issues (Java, Go, Rust, C/C++, JS/TS) rather than Python alone.", evidence_ids: ["ev-002"]}
    - {statement: "You compare agent scaffolds across toolchains where compile/test commands differ per language.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need Python-only SWE-bench comparability; use the original SWE-bench numbers for that slice.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot run per-language Docker environments locally/CI for multi-ecosystem instances.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Real multilingual repair tasks with FAIL_TO_PASS tests, traded against heavy per-language environment setup.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:swe-bench", relation: "works_with", conditions: "Multi-SWE-bench extends the SWE-bench instance/evaluation format to additional languages and repositories.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:docker", relation: "requires", conditions: "Instances run in per-repository/language Docker environments that install toolchains and execute tests.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The benchmark evaluation harness is run as a Python module per the official README."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["docker_daemon", "filesystem_write", "network_access"]
  trust_notes: "Evaluation builds and tests arbitrary repository code in containers; isolate the Docker host and never mount host credentials."
evidence:
  - {id: "ev-001", claim: "The official multi-swe-bench/multi-swe-bench repository publishes the multilingual benchmark datasets and evaluation harness.", source_url: "https://github.com/multi-swe-bench/multi-swe-bench", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The Multi-SWE-bench README documents multilingual issue instances, Docker environments, and running agents against the benchmark.", source_url: "https://github.com/multi-swe-bench/multi-swe-bench/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official multi-swe-bench/multi-swe-bench release v1.0.0 confirms latest stable version 1.0.0.", source_url: "https://github.com/multi-swe-bench/multi-swe-bench/releases/tag/v1.0.0", source_tier: "tier1_official_primary", version_scope: "1.0.0", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo states data, code and container images are fully open source and the project is licensed under Apache License 2.0, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/multi-swe-bench/multi-swe-bench", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official multi-swe-bench/multi-swe-bench releases page publishes versioned benchmark releases."
    source_url: "https://github.com/multi-swe-bench/multi-swe-bench/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Multi-SWE-bench README runs evaluation through the Python harness (python -m multi_swe_bench.harness.run_evaluation)."
    source_url: "https://raw.githubusercontent.com/multi-swe-bench/multi-swe-bench/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact licence expression for benchmark code and per-language data was not verified for this record on 2026-12-11; confirm in the repository."
  - "Latest stable release, instance counts per language, and harness command surface were not pinned for this record; cite the version you ran."
spec:
  resource_subtype: "benchmark"
  format: "Multilingual SWE-bench-style instances (issues/PRs, Docker environments, FAIL_TO_PASS/PASS_TO_PASS tests) with evaluation harness"
  intended_audience: "Coding-agent builders, model evaluators, polyglot-tooling engineers"
  standard_body: "Multi-SWE-bench contributors"
---

# Multi-SWE-bench
## Overview
Multi-SWE-bench extends SWE-bench beyond Python. It mines real GitHub issues and pull requests from popular repositories across languages such as Java, Go, Rust, C/C++, and JavaScript/TypeScript, packaging each instance with a Docker environment and FAIL_TO_PASS/PASS_TO_PASS test lists. This makes agent scaffolds measurable on the compile/test rituals of each ecosystem, not just Python pytest workflows.

## When to use
- You evaluate coding agents on real multilingual issues (Java, Go, Rust, C/C++, JS/TS) rather than Python alone.
- You compare agent scaffolds across toolchains where compile/test commands differ per language.

## When to avoid
- You need Python-only SWE-bench comparability; use the original SWE-bench numbers for that slice.
- You cannot run per-language Docker environments locally/CI for multi-ecosystem instances.

## Installation and setup
Clone the repository and follow its README for harness installation (Python/Docker required):

```bash
git clone https://github.com/multi-swe-bench/multi-swe-bench.git
cd multi-swe-bench
ls
```

## Configuration and usage
Confirm the exact subcommand for your pinned version with `--help`, then run an instance through the harness per the README:

```bash
# with your pinned version's documented evaluation command from the README
# select language/instance split explicitly and record model + scaffold + commit
```

Always record language split, dataset commit, agent scaffold, and Docker image alongside any score you publish.

## Limitations and trade-offs
- Per-language environments are heavy: full-suite runs are slow and disk-hungry.
- Scores entangle model, scaffold, and toolchain familiarity; report slices per language, not just one aggregate.
- Public instances invite contamination; complement with private multilingual tasks for procurement decisions.

## Security and trust
- Agents and builds execute arbitrary repository code inside containers; keep the Docker host isolated.
- Dataset environments may fetch network dependencies; pin images and audit setup scripts before CI use.

## Version notes
- No numbered latest_stable release is recorded; pin a commit/dataset revision with any reported result.
- Licence expression was not pinned in this record; verify in the repository LICENSE/data notices.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Multi-SWE-bench repository | github.com | 2026-12-11 |
| `ev-002` | Official Multi-SWE-bench README | github.com | 2026-12-11 |

**Unknowns:** Exact licence expression for benchmark code and per-language data was not verified for this record on 2026-12-11; confirm in the repository. Latest stable release, instance counts per language, and harness command surface were not pinned for this record; cite the version you ran.
