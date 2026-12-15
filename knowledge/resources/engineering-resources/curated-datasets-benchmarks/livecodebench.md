---
schema_version: "2.0.0"
id: "resource:livecodebench"
record_revision: 2
kind: "engineering_resource"
name: "LiveCodeBench"
aliases: ["livecodebench", "lcb"]
summary: "Continuously updated code benchmark from recent contest problems (LeetCode, Codeforces, AtCoder) designed to resist contamination."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "coding-agent", "evaluation", "python"]
maintainer:
  name: "LiveCodeBench contributors"
  type: "community"
  url: "https://github.com/LiveCodeBench"
external_ids:
  github_repo: "LiveCodeBench/LiveCodeBench"
links:
  official_site: null
  documentation: "https://github.com/LiveCodeBench/LiveCodeBench/blob/main/README.md"
  repository: "https://github.com/LiveCodeBench/LiveCodeBench"
  changelog: "https://github.com/LiveCodeBench/LiveCodeBench/releases"
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public benchmark repository and leaderboard; exact licence expression was not verified for this record."
  status: "unknown"
platforms: ["linux", "macos"]
languages: ["Python", "C++", "Java"]
software_status:
  state: "active"
  note: "Rolling contest-problem benchmark releasing new problem windows over time to limit train/test contamination."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: release_v6
  tracked_majors:
    - major: "6"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You evaluate code generation/self-repair on recent contest problems not present in older training corpora.", evidence_ids: ["ev-002"]}
    - {statement: "You slice scores by problem date/source to check contamination-sensitive performance changes.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need repository-level issue repair; SWE-bench-style benchmarks measure codebase navigation instead.", evidence_ids: ["ev-002"]}
    - {statement: "You need a frozen, citable dataset forever; rolling releases change the problem window over time.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Fresh, contamination-resistant problems with date slices, traded against a moving target for longitudinal comparison.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", conditions: "LiveCodeBench evaluation code and many generation prompts/solutions are Python-centric.", status: "verified", evidence_ids: ["ev-001"]}
  - {target_id: "resource:swe-bench", relation: "works_with", conditions: "LiveCodeBench measures contest code generation, complementing SWE-bench's repository repair slice.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "resource:humaneval", relation: "alternative_to", conditions: "LiveCodeBench uses continuously updated contest problems while HumanEval uses a fixed set of Python function-generation tasks.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write", "network_access"]
  trust_notes: "Evaluation executes model-generated code against test cases; sandbox execution and enforce timeouts/resources per sample."
evidence:
  - {id: "ev-001", claim: "The official LiveCodeBench/LiveCodeBench repository publishes the LiveCodeBench dataset, evaluation code, and leaderboard documentation.", source_url: "https://github.com/LiveCodeBench/LiveCodeBench", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The LiveCodeBench README documents continuously updated contest problems, scenarios (generation/self-repair/execution), and evaluation slices.", source_url: "https://github.com/LiveCodeBench/LiveCodeBench/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official LiveCodeBench/LiveCodeBench LICENSE file states the MIT License terms for the benchmark repository.","source_url":"https://raw.githubusercontent.com/LiveCodeBench/LiveCodeBench/main/LICENSE","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official repository is listed under the MIT license, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/LiveCodeBench/LiveCodeBench", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official LiveCodeBench README describes release_v6 as the updated dataset release containing 1055 problems released between May 2023 and Apr 2025."
    source_url: "https://github.com/LiveCodeBench/LiveCodeBench/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "release_v6"
    observed_at: "2026-12-15"
unknowns:
  - "Exact licence expression for benchmark code and problem data was not verified for this record on 2026-12-11; confirm in the repository."
  - "Latest stable release and current problem-window dates were not pinned for this record; cite the release/window you evaluated."
spec:
  resource_subtype: "benchmark"
  format: "Rolling contest-problem dataset (prompts, tests, starter code) with Python evaluation harness and leaderboard"
  intended_audience: "Model evaluators, coding-agent builders, ML researchers"
  standard_body: "LiveCodeBench contributors"
---

# LiveCodeBench
## Overview
LiveCodeBench is a continuously updated benchmark built from recent competitive-programming problems sourced from platforms such as LeetCode, Codeforces, and AtCoder. Its defining feature is freshness: new problem windows are released over time so that a model's training cutoff can be compared against problems it could not have memorised. Scenarios include code generation, self-repair, and execution prediction, scored against hidden tests.

## When to use
- You evaluate code generation/self-repair on recent contest problems not present in older training corpora.
- You slice scores by problem date/source to check contamination-sensitive performance changes.

## When to avoid
- You need repository-level issue repair; SWE-bench-style benchmarks measure codebase navigation instead.
- You need a frozen, citable dataset forever; rolling releases change the problem window over time.

## Installation and setup
Clone the repository and follow its README for evaluation setup (Python required):

```bash
git clone https://github.com/LiveCodeBench/LiveCodeBench.git
cd LiveCodeBench
ls
```

## Configuration and usage
Confirm the exact evaluation commands and problem window for your pinned version in the README, then run a dated slice explicitly:

```bash
# with your pinned version's documented eval command from the README
# record model, scenario, problem window/date range, and release with every score
```

Always name the release/problem window beside any score; unwindowed LiveCodeBench numbers are not comparable over time.

## Limitations and trade-offs
- Contest problems measure algorithmic single-function coding, not production repository maintenance.
- The rolling window is a moving target; longitudinal charts must normalise by window.
- Even fresh problems leak once published; date slicing is mitigation, not elimination.

## Security and trust
- Execute model-generated code only in sandboxes with strict timeouts and no network by default unless the harness requires it.
- Treat downloaded problem/test data as untrusted input to your evaluation scripts.

## Version notes
- No numbered latest_stable release is recorded; cite the benchmark release and problem date window you ran.
- Licence expression was not pinned in this record; verify in the repository LICENSE/data notices.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official LiveCodeBench repository | github.com | 2026-12-11 |
| `ev-002` | Official LiveCodeBench README | github.com | 2026-12-11 |

**Unknowns:** Exact licence expression for benchmark code and problem data was not verified for this record on 2026-12-11; confirm in the repository. Latest stable release and current problem-window dates were not pinned for this record; cite the release/window you evaluated.
