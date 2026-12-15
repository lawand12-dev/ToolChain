---
schema_version: "2.0.0"
id: "resource:terminal-bench"
record_revision: 2
kind: "engineering_resource"
name: "Terminal-Bench"
aliases: ["terminal-bench", "t-bench"]
summary: "Benchmark evaluating AI agents on realistic terminal tasks — from shell scripting and debugging to builds — inside isolated Docker environments."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "containers", "coding-agent", "python"]
maintainer:
  name: "Laude Institute / Terminal-Bench contributors"
  type: "community"
  url: "https://github.com/laude-institute/terminal-bench"
external_ids:
  github_repo: "laude-institute/terminal-bench"
links:
  official_site: null
  documentation: "https://github.com/laude-institute/terminal-bench/blob/main/README.md"
  repository: "https://github.com/laude-institute/terminal-bench"
  changelog: "https://github.com/laude-institute/terminal-bench/releases"
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open benchmark repository; exact licence expression was not verified for this record."
  status: "unknown"
platforms: ["linux"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Agent benchmark of hand-written terminal tasks run in Docker; task tests verify outcomes after the agent finishes."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 4.0.0
  tracked_majors:
  - major: "4"
    status: "current"
    released_at: null
fit:
  use_when:
    - {statement: "You evaluate coding/terminal agents (scaffolds, models, Harnesses) on realistic shell, file, and build tasks end-to-end.", evidence_ids: ["ev-002"]}
    - {statement: "You want task/test/Docker-environment patterns to copy into private agent evaluations.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a pure model knowledge test without agent scaffolding, tools, or execution environments confounding scores.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot run Docker locally/CI, since tasks execute inside containers by design.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Realistic agentic terminal work with verifier tests, traded against scaffold sensitivity and Docker runtime cost per task.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:docker", relation: "requires", conditions: "Terminal-Bench tasks run inside Docker containers that isolate each task's filesystem and tooling.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:docker-compose", relation: "works_with", conditions: "Terminal-Bench tasks run in containerized environments that can be defined and launched with Docker tooling.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "resource:bigcodebench", relation: "alternative_to", conditions: "Both are executable-evaluation benchmarks; Terminal-Bench tests terminal agents in containerized tasks while BigCodeBench tests complex function-level code generation.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["docker_daemon", "filesystem_write"]
  trust_notes: "Agent-run commands execute inside task containers; still isolate the Docker host and never mount host secrets into task containers."
evidence:
  - {id: "ev-001", claim: "The official laude-institute/terminal-bench repository publishes Terminal-Bench tasks, the harness, and evaluation documentation.", source_url: "https://github.com/laude-institute/terminal-bench", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Terminal-Bench README documents installation, running agents against tasks, and contributing new tasks.", source_url: "https://github.com/laude-institute/terminal-bench/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official laude-institute/terminal-bench LICENSE file states the Apache-2.0 license terms.", "source_url": "https://raw.githubusercontent.com/laude-institute/terminal-bench/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official repository is listed under the Apache-2.0 license, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/laude-institute/terminal-bench", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official Harbor dataset page for terminal-bench lists version 4.0.0 as the latest dataset entry."
    source_url: "https://hub.harborframework.com/datasets/terminal-bench/terminal-bench/latest"
    source_tier: "tier1_official_primary"
    version_scope: "4.0.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number and CLI command surface were not pinned for this record on 2026-12-11; confirm against the repository README before scripting."
  - "Licence expression was not verified for this record; confirm in the repository LICENSE before redistributing tasks or results."
  - "Leaderboard methodology and task-count details change between benchmark versions; cite the version you ran."
spec:
  resource_subtype: "benchmark"
  format: "Task definitions (instructions, Docker environments, solution scripts, and pytest verifiers) with a Python harness"
  intended_audience: "Coding-agent builders, model evaluators, AI engineers"
  standard_body: "Laude Institute / Terminal-Bench contributors"
---

# Terminal-Bench

## Overview

Terminal-Bench evaluates AI agents on realistic terminal work: each task gives an agent a shell in a Docker container and a goal (fix a build, process data, configure a service), then verifies the final state with tests. Tasks target the messy, multi-step reality of command-line work rather than single-answer questions, making scaffold and tool-use choices measurable.

## When to use

- You evaluate coding/terminal agents (scaffolds, models, Harnesses) on realistic shell, file, and build tasks end-to-end.
- You want task/test/Docker-environment patterns to copy into private agent evaluations.

## When to avoid

- You need a pure model knowledge test without agent scaffolding, tools, or execution environments confounding scores.
- You cannot run Docker locally/CI, since tasks execute inside containers by design.

## Installation and setup

Clone the repository and install its harness per the README (Python/Docker required):

```bash
git clone https://github.com/laude-institute/terminal-bench.git
cd terminal-bench
pip install -e .
```

## Configuration and usage

Confirm the exact subcommand for your pinned version with `--help`, then run a task through the harness:

```bash
tb --help
# with your pinned version's documented run subcommand, e.g. an oracle baseline run of one task
```

Always confirm the exact subcommand for your pinned version with the CLI `--help` output before scripting CI runs.

## Limitations and trade-offs

- Scores entangle model, scaffold, tools, and container environment; report all four with any number.
- Docker-per-task execution is slow and disk-hungry across a full task suite.
- Public tasks invite overfitting; complement with held-out private terminal tasks.

## Security and trust

- Agents execute arbitrary shell commands inside containers; keep the Docker daemon isolated and unprivileged where possible.
- Never mount host credential directories into task containers, even for convenience.

## Version notes

- No numbered latest_stable is recorded; pin a commit or release in your own eval rig and cite it with results.
- Licence expression was not pinned in this record; verify in the repository LICENSE.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Terminal-Bench repository | github.com | 2026-12-11 |
| `ev-002` | Official Terminal-Bench README | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number and CLI command surface were not pinned for this record on 2026-12-11; confirm against the repository README before scripting. Licence expression was not verified for this record; confirm in the repository LICENSE before redistributing tasks or results. Leaderboard methodology and task-count details change between benchmark versions; cite the version you ran.
