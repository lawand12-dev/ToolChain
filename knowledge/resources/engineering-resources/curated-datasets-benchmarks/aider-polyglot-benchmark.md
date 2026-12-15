---
schema_version: "2.0.0"
id: "resource:aider-polyglot-benchmark"
record_revision: 2
kind: "engineering_resource"
name: "Aider Polyglot Benchmark"
aliases: ["aider polyglot", "polyglot benchmark"]
summary: "Aider's polyglot coding benchmark of Exercism-derived exercises across many languages, evaluating LLM code editing with test pass rates."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "coding-agent", "evaluation", "python", "llm"]
maintainer:
  name: "Aider contributors (Paul Gauthier)"
  type: "community"
  url: "https://aider.chat"
external_ids:
  github_repo: "Aider-AI/aider"
links:
  official_site: "https://aider.chat"
  documentation: "https://aider.chat/docs/leaderboards/"
  repository: https://github.com/Aider-AI/aider
  changelog: "https://github.com/Aider-AI/aider/releases"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open-source Aider repository, which contains the polyglot benchmark harness and exercised languages."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Python", "JavaScript", "Go", "Rust", "Java", "C++"]
software_status:
  state: "active"
  note: "Polyglot Exercism-derived benchmark (225 exercises in recent descriptions) measuring LLM edit-and-test ability across languages."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.86.0"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-06-07"
fit:
  use_when:
    - {statement: "You compare LLMs/agents on polyglot code editing where exercises span Python, JS, Go, Rust, Java, and C++.", evidence_ids: ["ev-002"]}
    - {statement: "You track published leaderboard methodology for edit-format plus test-pass scoring across models.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need real-repository issue repair; SWE-bench-style tasks measure multi-file codebase work instead.", evidence_ids: ["ev-002"]}
    - {statement: "Your selection criteria are single-file algorithmic puzzles only; LiveCodeBench-style contest tasks fit better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Broad language coverage with uniform test scoring, traded against small standalone exercises unlike real repos.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", conditions: "Aider and its benchmark harness are Python, and Python is one of the benchmark's exercise languages.", status: "verified", evidence_ids: ["ev-001"]}
  - {target_id: "resource:swe-bench", relation: "works_with", conditions: "Polyglot benchmark scores complement SWE-bench: editing exercises versus real-repository issue repair.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The polyglot benchmark includes Go exercises among its language tracks."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write", "network_access"]
  trust_notes: "Benchmark runs execute model-generated edits and exercise tests locally; run in a sandbox workspace without host credentials."
evidence:
  - {id: "ev-001", claim: "The official Aider-AI/aider repository publishes Aider and its polyglot benchmark under the Apache-2.0 licence.", source_url: "https://github.com/Aider-AI/aider", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Aider leaderboards documentation describes the polyglot benchmark, scoring, and model results across languages.", source_url: "https://aider.chat/docs/leaderboards/", source_tier: "tier1_official_primary", version_scope: "current docs", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official Aider-AI/aider release v0.86.0 confirms latest Aider release 0.86.0 for this benchmark record.", source_url: "https://github.com/Aider-AI/aider/releases/tag/v0.86.0", source_tier: "tier1_official_primary", version_scope: "0.86.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Aider-AI/aider repository publishes Aider and its polyglot benchmark harness."
    source_url: "https://github.com/Aider-AI/aider"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Aider-AI/aider releases page publishes versioned Aider releases."
    source_url: "https://github.com/Aider-AI/aider/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Aider leaderboards page states the polyglot benchmark tests LLMs on Exercism exercises across C++, Go, Java, JavaScript, Python, and Rust."
    source_url: "https://aider.chat/docs/leaderboards/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable release, exercise count, and exact benchmark runner commands were not pinned for this record on 2026-12-11; cite the harness version you ran."
spec:
  resource_subtype: "benchmark"
  format: "Exercism-derived polyglot exercise suite (stubs, tests, instructions) with Aider/Python benchmark harness"
  intended_audience: "Coding-agent builders, model evaluators, benchmarking engineers"
  standard_body: "Aider contributors"
---

# Aider Polyglot Benchmark
## Overview
The Aider Polyglot Benchmark measures how well LLMs edit code across many programming languages. Drawing exercises from Exercism, it asks models/agents to implement solutions in languages such as Python, JavaScript, Go, Rust, Java, and C++, then scores test pass rates (Aider's leaderboards also track edit-format and two-attempt metrics). Because exercises are small and uniform, it isolates language/editing ability from large-repository navigation.

## When to use
- You compare LLMs/agents on polyglot code editing where exercises span Python, JS, Go, Rust, Java, and C++.
- You track published leaderboard methodology for edit-format plus test-pass scoring across models.

## When to avoid
- You need real-repository issue repair; SWE-bench-style tasks measure multi-file codebase work instead.
- Your selection criteria are single-file algorithmic puzzles only; LiveCodeBench-style contest tasks fit better.

## Installation and setup
Clone the Aider repository, which contains the benchmark harness, and follow its benchmark documentation (Python required):

```bash
git clone https://github.com/Aider-AI/aider.git
cd aider
ls benchmark
```

## Configuration and usage
Confirm the exact benchmark runner invocation for your pinned version in the repository/README before running a slice:

```bash
# with your pinned version's documented benchmark command from the repo
# record model, edit format, language slice, attempts, and commit with every score
```

Always confirm exact subcommands and exercise counts for your pinned version; leaderboard methodology changes between harness versions.

## Limitations and trade-offs
- Small exercises under-represent codebase-scale reasoning, dependency wiring, and ambiguous real issues.
- Scores entangle model, edit format, and test-loop retries; report attempts and harness version with numbers.
- Public exercises invite training contamination; complement with private polyglot tasks for procurement.

## Security and trust
- Benchmark runs execute model edits and exercise tests on your machine; sandbox the workspace and use throwaway clones.
- Keep API keys scoped to the benchmark process environment only.

## Version notes
- No numbered latest_stable benchmark release is recorded; pin an Aider commit/harness version with any reported result.
- Aider repository code is Apache-2.0 licensed; exercise provenance follows Exercism terms in the repo.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Aider repository and Apache-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official Aider polyglot leaderboards documentation | aider.chat | 2026-12-11 |

**Unknowns:** Latest stable release, exercise count, and exact benchmark runner commands were not pinned for this record on 2026-12-11; cite the harness version you ran.
