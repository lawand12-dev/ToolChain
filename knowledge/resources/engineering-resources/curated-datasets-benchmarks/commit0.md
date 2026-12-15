---
schema_version: "2.0.0"
id: "resource:commit0"
record_revision: 2
kind: "engineering_resource"
name: "Commit0"
aliases: ["commit0", "commit-0"]
summary: "Benchmark evaluating LLM agents that build Python libraries from scratch given specifications and tests, scored by unit-test pass rate."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "python", "coding-agent", "evaluation", "unit-testing"]
maintainer:
  name: "Commit0 contributors"
  type: "community"
  url: "https://github.com/commit0"
external_ids:
  github_repo: "commit0/commit0"
links:
  official_site: null
  documentation: "https://github.com/commit0/commit0/blob/main/README.md"
  repository: "https://github.com/commit0/commit0"
  changelog: "https://github.com/commit0/commit0/releases"
license:
  spdx: MIT
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-style permission license in the official commit-0/commit0 repository LICENSE grants use and distribution free of charge."
  status: "unknown"
  evidence_ids: ["ev-003"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Repository licensed for free use, copying, modification and distribution per its LICENSE.
platforms: ["linux", "macos"]
languages: ["Python"]
software_status:
  state: "active"
  note: "From-scratch library-generation benchmark: agents receive specs/skeletons and must pass the library's own test suite."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 0.1.8
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You evaluate agents on building whole Python libraries from specifications, not patching a single issue.", evidence_ids: ["ev-002"]}
    - {statement: "You want unit-test pass-rate scoring across many library-generation tasks with a shared harness.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need issue-repair evaluation in existing codebases; SWE-bench-style benchmarks fit that slice instead.", evidence_ids: ["ev-002"]}
    - {statement: "Your agents cannot run multi-step shell/test loops; Commit0 tasks assume iterative implementation against tests.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Long-horizon generation measured by real test suites, traded against high runtime cost per library task.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", conditions: "Commit0 tasks ask agents to implement Python libraries whose pytest suites verify the result.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "resource:terminal-bench", relation: "works_with", conditions: "Both benchmark long-horizon agent work end-to-end (shell, files, tests) rather than single-answer generation.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "resource:swe-bench", relation: "alternative_to", conditions: "Commit0 asks agents to implement libraries from scratch while SWE-bench asks agents to repair existing repositories.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write", "network_access"]
  trust_notes: "Agent runs execute discovered test commands in the workspace; isolate runs in containers/VMs and pin dependencies per task."
evidence:
  - {id: "ev-001", claim: "The official commit0/commit0 repository publishes the Commit0 benchmark tasks, harness, and documentation.", source_url: "https://github.com/commit0/commit0", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The Commit0 README documents building Python libraries from scratch against specifications/tests and scoring by unit tests.", source_url: "https://github.com/commit0/commit0/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/commit-0/commit0). Official Commit0 repository (commit-0/commit0, found by GitHub search; record lists commit0/commit0 which 404s) LICENSE g…","source_url":"https://github.com/commit-0/commit0","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
  - id: "ev-004"
    claim: "Official commit-0/commit0 LICENSE file contains MIT license permission text granting use, copying, modification, and distribution free of charge."
    source_url: "https://raw.githubusercontent.com/commit-0/commit0/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official commit-0/commit0 repository publishes the Commit0 library-generation challenge code and documentation."
    source_url: "https://github.com/commit-0/commit0"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact licence expression for benchmark code and task data was not verified for this record on 2026-12-11; confirm in the repository."
  - "Latest stable release, task count, and exact harness commands were not pinned for this record; cite the version you ran."
spec:
  resource_subtype: "benchmark"
  format: "Library-generation tasks (specifications/skeletons, reference tests) with a Python agent-evaluation harness"
  intended_audience: "Coding-agent builders, model evaluators, research engineers"
  standard_body: "Commit0 contributors"
---

# Commit0
## Overview
Commit0 evaluates coding agents on a long-horizon generation task: given a specification and skeleton for a Python library, the agent must implement the library from scratch until its unit tests pass. Unlike issue-repair benchmarks that start from a working codebase with one bug, Commit0 starts from (near-)empty implementations, so scores reflect sustained multi-file implementation, API inference from tests, and iterative debugging.

## When to use
- You evaluate agents on building whole Python libraries from specifications, not patching a single issue.
- You want unit-test pass-rate scoring across many library-generation tasks with a shared harness.

## When to avoid
- You need issue-repair evaluation in existing codebases; SWE-bench-style benchmarks fit that slice instead.
- Your agents cannot run multi-step shell/test loops; Commit0 tasks assume iterative implementation against tests.

## Installation and setup
Clone the repository and follow its README for harness installation (Python required):

```bash
git clone https://github.com/commit0/commit0.git
cd commit0
ls
```

## Configuration and usage
Confirm the exact agent/runner commands for your pinned version in the README, then run one library task end-to-end before scaling to a suite:

```bash
# with your pinned version's documented run command from the README
# record model, scaffold, task/library name, and commit with every score
```

Always confirm exact subcommands with the CLI `--help`/README for your pinned version before scripting CI runs.

## Limitations and trade-offs
- Full-library runs are long and expensive; budget tokens/time per task and report both.
- Test-pass rates entangle specification completeness with agent ability; inspect failures before ranking scaffolds.
- Public tasks invite memorisation of popular libraries; complement with held-out private from-scratch tasks.

## Security and trust
- Agents write and execute arbitrary code during implementation loops; run tasks in isolated containers/VMs.
- Never run Commit0 harnesses with host cloud credentials present in the workspace environment.

## Version notes
- No numbered latest_stable release is recorded; pin a commit/dataset revision with any reported result.
- Licence expression was not pinned in this record; verify in the repository LICENSE/data notices.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Commit0 repository | github.com | 2026-12-11 |
| `ev-002` | Official Commit0 README | github.com | 2026-12-11 |

**Unknowns:** Exact licence expression for benchmark code and task data was not verified for this record on 2026-12-11; confirm in the repository. Latest stable release, task count, and exact harness commands were not pinned for this record; cite the version you ran.
