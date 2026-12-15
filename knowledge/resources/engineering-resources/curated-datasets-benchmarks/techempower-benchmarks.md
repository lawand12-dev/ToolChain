---
schema_version: "2.0.0"
id: "resource:techempower-benchmarks"
record_revision: 3
kind: "engineering_resource"
name: "TechEmpower Framework Benchmarks"
aliases: ["TechEmpower Benchmarks", "FrameworkBenchmarks", "Round 23"]
summary: "Community-run benchmark suite measuring HTTP request throughput and latency across dozens of web frameworks in plaintext, JSON, DB, ORM, and template tests."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["open-source", "benchmark", "evidence-first", "reference", "ci-cd"]
maintainer:
  name: "TechEmpower, Inc. and FrameworkBenchmarks contributors"
  type: "company"
  url: "https://www.techempower.com/benchmarks/"
external_ids:
  github_repo: "TechEmpower/FrameworkBenchmarks"
  context7_id: "/techempower/frameworkbenchmarks"
links:
  official_site: "https://www.techempower.com/benchmarks/"
  documentation: "https://github.com/TechEmpower/FrameworkBenchmarks/wiki"
  repository: "https://github.com/TechEmpower/FrameworkBenchmarks"
  changelog: "https://github.com/TechEmpower/FrameworkBenchmarks/releases"
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-003"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source benchmark harness and published results; running your own rounds costs only your hardware."
  status: "verified"
  evidence_ids: ["ev-003"]
platforms: ["linux", "cloud"]
languages: ["Go", "Python", "Java", "Rust", "C#", "JavaScript"]
software_status:
  state: "archived"
  replaced_by: null
  note: "Repository archived on GitHub; Round 23 (Feb 2025, release R23) is the latest published round and is treated as the final canonical dataset."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "date_based"
  latest_stable: "R23"
  lts: null
  tracked_majors: [{"major": "23", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You need comparable, reproducible throughput/latency numbers across many web frameworks under identical hardware and load profiles."
      evidence_ids: ["ev-002"]
    - statement: "You are validating a framework upgrade locally with the same tfb harness the published rounds used."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need current-framework rankings; results frozen at Round 23 (2025-02) predate newer framework releases."
      evidence_ids: ["ev-001"]
    - statement: "Your workload is not HTTP-request-shaped (batch, streaming, queues); use ClickBench-style or domain benchmarks instead."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Breadth and methodological transparency across dozens of frameworks, traded against dated results and synthetic test shapes."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "resource:swe-bench"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are curated public benchmarks; SWE-bench measures coding-agent issue resolution, TechEmpower measures web framework throughput."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:fastapi"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "FastAPI implementations are measured in the FrameworkBenchmarks matrix across plaintext/JSON/DB test types."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:hono"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Hono and other micro-frameworks appear in the published result matrix for cross-framework comparison."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:spring-boot"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Spring Boot implementations are part of the measured framework matrix in each round."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: 2.1
  permissions_required: ["filesystem_read", "filesystem_write"]
  trust_notes: "The harness runs framework code locally (verify mode builds containers); run untrusted framework submissions only in disposable VMs and pin the R23 tag."
evidence:
  - id: "ev-001"
    claim: "FrameworkBenchmarks release R23 (2025-03-03) is the latest GitHub release and marks the Round 23 published results."
    source_url: "https://github.com/TechEmpower/FrameworkBenchmarks/releases/tag/R23"
    source_tier: "tier1_official_primary"
    version_scope: "R23"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official benchmark site publishes Round 23 results measuring web frameworks across plaintext, JSON serialization, database, ORM, template, and XSS tests."
    source_url: "https://www.techempower.com/benchmarks/"
    source_tier: "tier1_official_primary"
    version_scope: "R23"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "The repository LICENSE file is the BSD 3-clause license (copyright TechEmpower, Inc.), verified from the raw LICENSE text."
    source_url: "https://github.com/TechEmpower/FrameworkBenchmarks/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "R23"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "The TechEmpower/FrameworkBenchmarks repository contains the benchmark harness (tfb tooling, framework implementations, and result configuration)."
    source_url: "https://github.com/TechEmpower/FrameworkBenchmarks"
    source_tier: "tier1_official_primary"
    version_scope: "R23"
    observed_at: "2026-12-11"
unknowns:
  - "Whether a successor maintainer publishes post-Round-23 results under the same methodology should be checked on techempower.com before citing rankings as current."
spec:
  resource_subtype: "benchmark"
  format: "Containerized framework implementations + tfb harness + published results matrix (Round 23)"
  intended_audience: "backend engineers, framework maintainers, technology evaluators"
  included_stack_ids: ["tech:fastapi", "tech:hono", "tech:spring-boot"]
  spec_version: "R23"
  standard_body: "TechEmpower, Inc. / FrameworkBenchmarks contributors"
  last_major_update: "2025-03-03"
---

# TechEmpower Framework Benchmarks

## Overview
The TechEmpower Framework Benchmarks are a long-running, community-maintained benchmark suite that measures web application frameworks under identical conditions. Each round runs implementations across many languages (Go, Python, Java, Rust, C#, JavaScript, and more) through standardized test types — plaintext responses, JSON serialization, database reads/writes via ORM, collections, sorting, server-side templates, and XSS counter-measures — and publishes requests/second, latency, and error data in a public results matrix. Round 23 (February 2025) is the latest published round; the GitHub repository is now archived.

## When to use
- Comparing framework throughput/latency characteristics before standardizing a stack, with full methodology and raw configs inspectable.
- Reproducing published numbers locally with the same `tfb` harness to validate framework upgrades.
- Citing a dated, transparent baseline in architecture documents (with the round date stated).

## When to avoid
- Treating Round 23 rankings as current for frameworks released after early 2025.
- Workloads dominated by non-HTTP patterns (job queues, streaming, batch analytics), which the suite does not model.

## Installation and setup
Clone the pinned Round 23 release and verify one framework locally:

```bash
git clone --branch R23 --depth 1 https://github.com/TechEmpower/FrameworkBenchmarks.git
cd FrameworkBenchmarks
docker --version   # verify mode builds framework containers
```

## Configuration and usage
Run a single framework in verify mode, then a benchmark round segment:

```bash
./tfb --mode verify --test-types plaintext --test fastapi
./tfb --mode benchmark --test-types json,plaintext --workers 4
```

Framework implementations live under `frameworks/<language>/<framework>/` with their own `benchmark_config.json`; add yours following the neighboring implementations.

## Limitations and trade-offs
- Results are frozen: Round 23 numbers predate newer runtimes and framework releases.
- Synthetic test shapes (tiny plaintext/JSON payloads) optimize for framework overhead, not real application profiles.
- Full-round reproduction needs serious hardware; verify mode is the practical local subset.

## Security and trust
- `tfb` builds and runs third-party framework code in containers; use disposable VMs for untrusted submissions.
- Pin the `R23` tag — the archived default branch should not drift under you.

## Version notes
- `R23` (release 2025-03-03, Round 23 results Feb 2025) is the latest verified dataset as of 2026-12-11; the repository is archived and BSD-3-Clause licensed.
- Cite results as "TechEmpower Round 23" with its date rather than as timeless rankings.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `R23` is the latest round | GitHub release | 2026-12-11 |
| `ev-002` | Test types and published results matrix | techempower.com/benchmarks | 2026-12-11 |
| `ev-003` | `BSD-3-Clause` license text | Repository LICENSE | 2026-12-11 |
| `ev-004` | Harness and implementations repository | GitHub repository | 2026-12-11 |

**Unknowns:** Whether a successor maintainer publishes post-Round-23 results under the same methodology should be checked on techempower.com before citing rankings as current.
