---
schema_version: "2.0.0"
id: "resource:swe-bench-live"
record_revision: 2
kind: "engineering_resource"
name: "SWE-bench Live"
aliases: ["SWE-bench-Live", "SWE-bench live"]
summary: "Continuously updated live benchmark of real GitHub issue-resolution tasks, intended to reduce contamination and staleness of static SWE-bench-style evaluation sets."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "coding-agent", "llm"]
maintainer:
  name: "Microsoft"
  type: "company"
  url: "https://github.com/microsoft"
external_ids:
  github_repo: "microsoft/SWE-bench-Live"
links:
  official_site: "https://swe-bench-live.github.io/"
  documentation: "https://github.com/microsoft/SWE-bench-Live/blob/main/README.md"
  repository: "https://github.com/microsoft/SWE-bench-Live"
  changelog: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed official benchmark repository; model API usage for evaluated agents is billed by each provider."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["cross-platform"]
software_status:
  state: "active"
  note: "Live SWE-bench successor effort (NeurIPS 2025 Datasets & Benchmarks per repository) with a continuously refreshed task set and leaderboard."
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
    - {statement: "You evaluate coding agents on fresh real-world GitHub issue tasks less likely to be memorized from static benchmarks.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You complement fixed SWE-bench scores with a live task stream to detect contamination-driven inflation.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need a fixed historical comparison set; a continuously refreshed live benchmark changes over time unless you pin a dated snapshot.", evidence_ids: ["ev-001"]}
    - {statement: "You need agent training data; SWE-bench Live is an evaluation benchmark/leaderboard, not a training corpus.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Fresh, contamination-resistant tasks, traded against churn that makes scores non-comparable across time without a pinned snapshot.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:swe-bench", relation: "alternative_to", conditions: "SWE-bench-Live extends SWE-bench-style GitHub issue resolution with continuously updated live tasks; SWE-bench is the fixed static set.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
  - {target_id: "tech:python", relation: "works_with", conditions: "SWE-bench Live evaluation code in the official repository is Python.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "resource:paperbench", relation: "alternative_to", conditions: "Both evaluate coding agents end-to-end; SWE-bench Live resolves live GitHub issues while PaperBench replicates whole papers from scratch.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write", "outbound_network"]
  trust_notes: "Tasks execute repository code and tests; run them in isolated containers at a pinned snapshot/commit and keep provider keys out of task environments."
evidence:
  - {id: "ev-001", claim: "The official microsoft/SWE-bench-Live repository (MIT) publishes SWE-bench-Live, described as SWE-bench going live at NeurIPS 2025 Datasets & Benchmarks.", source_url: "https://github.com/microsoft/SWE-bench-Live", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official SWE-bench-Live homepage/leaderboard site presents the live benchmark and its continuously updated presentation.", source_url: "https://swe-bench-live.github.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official SWE-bench-Live README presents SWE-bench Live as a brand-new continuously updated benchmark.", source_url: "https://github.com/microsoft/SWE-bench-Live/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
unknowns:
  - "Exact task-source coverage, language mix, and snapshot/versioning policy were not pinned for this record; cite the dated snapshot/release you evaluated on."
  - "Leaderboard submission process lives outside the main repository; confirm the current submission route on the project site before submitting results."
spec:
  resource_subtype: "benchmark"
  format: "Live dataset/leaderboard of real GitHub issue-resolution tasks (issue, repository snapshot, tests) refreshed over time"
  intended_audience: "Coding-agent researchers, evaluation engineers tracking contamination-resistant SWE scores"
  standard_body: "SWE-bench-Live authors (Microsoft)"
---

# SWE-bench Live
## Overview
SWE-bench Live takes the SWE-bench idea — agents resolve real GitHub issues verified by tests — and makes the task set live and continuously updated instead of a single frozen release. The goal is to reduce the two known failure modes of static public benchmarks: training-data contamination once tasks are published, and staleness as repositories and issues age. The official microsoft/SWE-bench-Live repository is MIT-licensed and linked from the project homepage/leaderboard site.

## When to use
- You evaluate coding agents on fresh real-world GitHub issue tasks less likely to be memorized from static benchmarks.
- You complement fixed SWE-bench scores with a live task stream to detect contamination-driven inflation.

## When to avoid
- You need a fixed historical comparison set; a continuously refreshed live benchmark changes over time unless you pin a dated snapshot.
- You need agent training data; SWE-bench Live is an evaluation benchmark/leaderboard, not a training corpus.

## Installation and setup
Clone the official repository and follow its README for the current snapshot/data setup; pin the exact snapshot or commit before evaluating:

```bash
git clone https://github.com/microsoft/SWE-bench-Live.git
cd SWE-bench-Live
ls
```

Record the snapshot date/commit with every run; live task sets are not comparable across different snapshots.

## Configuration and usage
Treat each task as a GitHub issue plus repository snapshot and tests, run the agent in an isolated environment, and score by the benchmark's test outcome for your pinned snapshot:

```bash
# confirm exact dataset loading and evaluation entry points in the README for your pinned snapshot
ls
```

Report snapshot/date, task count, and harness version alongside resolve rates so later readers can tell whether score movement is model progress or benchmark churn.

## Limitations and trade-offs
- Fresh, contamination-resistant tasks, traded against churn that makes scores non-comparable across time without a pinned snapshot.
- Live collection depends on public GitHub activity, so task distribution shifts with ecosystem popularity and maintainer practices.
- Evaluation still inherits SWE-bench-style limits: test-verified issue resolution is a proxy for real software-engineering work, not the whole job.

## Security and trust
- Tasks execute repository code and tests; run them in isolated containers at a pinned snapshot/commit and keep provider keys out of task environments.
- Review environment/setup scripts for each task before execution and pin container images for reproducibility.
- Keep API keys in environment variables; agent trajectories may log prompts, issue text, and file contents.

## Version notes
- No numbered latest_stable release is recorded; cite the dated snapshot/commit you evaluated on.
- Code in the official repository is MIT-licensed per the repository licence.
- The separate leaderboard submission route was not pinned in this record; check the project site before submitting.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official microsoft/SWE-bench-Live repository (MIT) | github.com | 2026-12-11 |
| `ev-002` | Official SWE-bench-Live homepage/leaderboard site | swe-bench-live.github.io | 2026-12-11 |

**Unknowns:** Exact task-source coverage, language mix, and snapshot/versioning policy were not pinned for this record; cite the dated snapshot/release you evaluated on. Leaderboard submission process lives outside the main repository; confirm the current submission route on the project site before submitting results.
