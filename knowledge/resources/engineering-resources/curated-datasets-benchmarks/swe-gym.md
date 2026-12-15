---
schema_version: "2.0.0"
id: "resource:swe-gym"
record_revision: 2
kind: "engineering_resource"
name: "SWE-Gym"
aliases: ["SWE-Gym", "SWE Gym"]
summary: "Training environment of 2,438 real-world Python software-engineering tasks with executable runtimes and tests for training SWE agents and verifiers."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "llm", "python", "coding-agent", "fine-tuning"]
maintainer:
  name: "SWE-Gym authors"
  type: "community"
  url: "https://github.com/SWE-Gym"
external_ids:
  github_repo: "SWE-Gym/SWE-Gym"
links:
  official_site: null
  documentation: https://arxiv.org/abs/2412.21139
  repository: "https://github.com/SWE-Gym/SWE-Gym"
  changelog: null
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public research code/data release; exact dataset access and licence terms were not pinned for this record."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "ICML 2025 open environment for training software-engineering agents and verifiers on executable Python tasks."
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
    - {statement: "You train a software-engineering agent on executable real-world Python tasks with runtimes and unit tests, not just issue text.", evidence_ids: ["ev-002"]}
    - {statement: "You train verifiers on agent trajectories for inference-time best-of-n selection over candidate patches.", evidence_ids: ["ev-001", "ev-002"]}
  avoid_when:
    - {statement: "You need a held-out evaluation benchmark only; SWE-Gym is a training environment, so use an evaluation set such as SWE-bench for scoring.", evidence_ids: ["ev-001"]}
    - {statement: "Your tasks are not Python or cannot run in isolated executable environments; SWE-Gym instances are Python tasks with codebases and tests.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Executable trajectories with verifiers for agent training, traded against Python-only tasks and environment/container overhead.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", conditions: "SWE-Gym task instances are real-world Python software-engineering tasks.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "resource:swe-bench", relation: "alternative_to", conditions: "SWE-Gym provides training tasks/trajectories and verifiers; SWE-bench is the evaluation benchmark the paper measures gains on.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
  - {target_id: "resource:commit0", relation: "alternative_to", conditions: "SWE-Gym provides training tasks with verifiers while Commit0 benchmarks implementing libraries from scratch.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write"]
  trust_notes: "Task environments execute repository code and tests; run them in isolated containers, pin the repository commit, and keep dataset code out of training claims you do not disclose."
evidence:
  - {id: "ev-001", claim: "The official SWE-Gym/SWE-Gym repository publishes code for the paper Training Software Engineering Agents and Verifiers with SWE-Gym.", source_url: "https://github.com/SWE-Gym/SWE-Gym", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The SWE-Gym paper describes 2,438 real-world Python task instances, each with a codebase, executable runtime, unit tests, and a natural-language task.", source_url: "https://arxiv.org/abs/2412.21139", source_tier: "tier1_official_primary", version_scope: "paper", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official SWE-Gym/SWE-Gym LICENSE file states the Apache License 2.0 terms for the repository.","source_url":"https://raw.githubusercontent.com/SWE-Gym/SWE-Gym/HEAD/LICENSE","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official repository is listed under the Apache-2.0 license, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/SWE-Gym/SWE-Gym", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official SWE-Gym README documents SWE-Gym training tasks and verifiers for software engineering agents."
    source_url: "https://github.com/SWE-Gym/SWE-Gym/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact dataset access terms and licence expression were not pinned for this record on 2026-12-11; confirm in the repository before redistributing tasks."
  - "Latest stable dataset revision/split names were not pinned for this record; cite the SWE-Gym split and commit you trained or evaluated on."
spec:
  resource_subtype: "benchmark"
  format: "Training environment/dataset of Python SWE tasks (codebase, executable runtime, tests, natural-language issue) with agent trajectories and verifier training code"
  intended_audience: "SWE-agent researchers, LLM fine-tuning engineers, evaluation engineers"
  standard_body: "SWE-Gym authors"
---

# SWE-Gym
## Overview
SWE-Gym is an open environment for training software-engineering agents and verifiers. It contains 2,438 real-world Python task instances, each comprising a codebase with an executable runtime environment, unit tests, and a task specified in natural language. The paper reports training agents and verifiers on trajectories sampled from SWE-Gym and measuring gains on SWE-bench, rather than presenting SWE-Gym primarily as a held-out test set.

## When to use
- You train a software-engineering agent on executable real-world Python tasks with runtimes and unit tests, not just issue text.
- You train verifiers on agent trajectories for inference-time best-of-n selection over candidate patches.

## When to avoid
- You need a held-out evaluation benchmark only; SWE-Gym is a training environment, so use an evaluation set such as SWE-bench for scoring.
- Your tasks are not Python or cannot run in isolated executable environments; SWE-Gym instances are Python tasks with codebases and tests.

## Installation and setup
Clone the official repository and follow its README for environment/data setup (Python and container tooling per pinned version):

```bash
git clone https://github.com/SWE-Gym/SWE-Gym.git
cd SWE-Gym
ls
```

Pin the repository commit before building task environments; container images and task data can drift between revisions.

## Configuration and usage
Treat each instance as: issue text + codebase at a base commit + executable environment + tests to pass. Sample or train agent trajectories inside that environment, and train/select verifiers from trajectory outcomes per the repository documentation:

```bash
# confirm exact data-loading, environment, and training entry points in the README for your pinned commit
ls
```

Report the SWE-Gym split/commit and the external evaluation set separately; training-set resolve rates are not comparable to held-out SWE-bench scores.

## Limitations and trade-offs
- Python-only task distribution limits claims about agents in other languages or stacks.
- Executable environments are heavy: building/running thousands of repo environments costs time and infrastructure.
- Training on public GitHub issues carries contamination and licence heterogeneity across source repositories.

## Security and trust
- Run task code and agent-generated patches only in isolated containers with no host credentials mounted.
- Review environment build scripts before execution and pin commits/images for reproducibility.
- Keep API keys in environment variables; agent trajectories may log prompts and file contents.

## Version notes
- No numbered latest_stable release is recorded; pin the repository commit and dataset split you used.
- Licence/access terms were not pinned in this record; verify them in the repository before redistributing tasks.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official SWE-Gym repository and paper code | github.com | 2026-12-11 |
| `ev-002` | SWE-Gym paper describing 2,438 executable Python tasks | arxiv.org | 2026-12-11 |

**Unknowns:** Exact dataset access terms and licence expression were not pinned for this record on 2026-12-11; confirm in the repository before redistributing tasks. Latest stable dataset revision/split names were not pinned for this record; cite the SWE-Gym split and commit you trained or evaluated on.
