---
schema_version: "2.0.0"
id: "tech:swe-agent"
record_revision: 2
kind: "developer_tool"
name: "SWE-agent"
aliases: ["SWE-agent framework", "sweagent"]
summary: "MIT-licensed open-source framework for running autonomous software-engineering agents on benchmark tasks, with configurable agent-computer interfaces and containerized evaluation."
primary_category: "agent-ecosystem"
subcategory: "agent-sandboxes-evals"
tags: ["open-source", "benchmark", "coding-agent", "evaluation", "python", "containers"]
maintainer:
  name: "SWE-agent Contributors (Princeton NLP et al.)"
  type: "community"
  url: "https://github.com/SWE-agent"
external_ids:
  github_repo: "SWE-agent/SWE-agent"
  purl: "pkg:pypi/sweagent"
  context7_id: "/swe-agent/swe-agent"
links:
  official_site: "https://swe-agent.com/latest/"
  documentation: "https://github.com/SWE-agent/SWE-agent/blob/main/README.md"
  repository: "https://github.com/SWE-agent/SWE-agent"
  changelog: "https://github.com/SWE-agent/SWE-agent/releases"
  security_advisories: "https://github.com/SWE-agent/SWE-agent/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source framework; model provider API usage for agent runs is billed separately by the chosen vendor."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained (moved from princeton-nlp/SWE-agent to SWE-agent/SWE-agent); v1.1.0 verified on 2026-12-11 via GitHub releases."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 120
versions:
  scheme: "semver"
  latest_stable: "1.1.0"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You are benchmarking coding agents or scaffolds on SWE-bench-style tasks and need a reference agent-computer interface plus evaluation runner."
      evidence_ids: ["ev-002"]
    - statement: "You want to reproduce published SWE-agent results or adapt its agent loop (reviewer, edit/search commands, execution) to private repo tasks."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need a production coding assistant for daily interactive development rather than an evaluation harness."
      evidence_ids: ["ev-002"]
    - statement: "Your tasks are not repository-issue resolution shaped (no test-suite oracle to score outcomes)." 
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Research-grade configurability of agents, models, and environments trades off against a learning curve and fast-moving config surface between releases."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "resource:swe-bench"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "SWE-agent is a reference scaffold evaluated on SWE-bench datasets inside per-task containers."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "requires"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "Benchmark environments build and run per-instance Docker images for scored evaluations."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "SWE-agent is a Python application installed and run with Python tooling in containerized environments."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["docker_daemon", "filesystem_write", "outbound_https"]
  trust_notes: "Agent runs execute model-generated shell commands inside containers; never run SWE-agent against a host checkout with production credentials present."
evidence:
  - id: "ev-001"
    claim: "SWE-agent v1.1.0 is published on GitHub under MIT at SWE-agent/SWE-agent."
    source_url: "https://github.com/SWE-agent/SWE-agent/releases/tag/v1.1.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.1.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The SWE-agent repository documents its agent-computer interface, model/environment configuration, and SWE-bench evaluation workflow."
    source_url: "https://github.com/SWE-agent/SWE-agent"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for SWE-agent lists versioned releases and changes."
    source_url: "https://github.com/SWE-agent/SWE-agent/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official security page for SWE-agent provides the project vulnerability reporting and advisory channel."
    source_url: "https://github.com/SWE-agent/SWE-agent/security/advisories"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
unknowns:
  - "Config keys and model-provider string formats change between SWE-agent minors; pin v1.1.0 config examples from its release docs when scripting batches."
spec:
  interface: "cli"
  install_methods: ["pip", "docker"]
  primary_workflows: ["agent_benchmarking", "issue_resolution_runs", "trajectory_generation"]
  config_files: ["sweagent.yaml"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# SWE-agent

## Overview
SWE-agent is an MIT-licensed research framework that turns a language model into a software-engineering agent with a purpose-built agent-computer interface (ACI): shell commands for viewing/editing files, searching the codebase, and running tests, designed so models make fewer mistakes than with a raw terminal. It ships as the reference open-source scaffold evaluated on SWE-bench, with pluggable models, environments (local, Docker, cloud sandboxes), and trajectory recording for training and analysis. Teams use it to benchmark scaffolds and to generate solution trajectories on private tasks.

## When to use
- Reproducing or beating published SWE-agent SWE-bench results with your own models/prompts.
- Comparing agent-computer interfaces, reviewer loops, or tool sets under a fixed model.
- Generating verified fix trajectories from your own repository issues for fine-tuning data.

## When to avoid
- Day-to-day interactive coding assistance; use an IDE/terminal agent product instead.
- Tasks without a deterministic test oracle (SWE-agent scoring assumes fail-to-pass tests).

## Installation and setup
Install the pinned framework from PyPI and confirm the CLI entry point:

```bash
pip install sweagent==1.1.0
sweagent --help
```

Docker is required for SWE-bench-style scored runs; each task instance builds its own environment image.

## Configuration and usage
Run one agent episode against a local repository checkout with a problem statement:

```bash
sweagent run \
  --agent.model.name=openai:gpt-5 \
  --env.repo=/path/to/repo \
  --problem_statement.source="Fix the failing test in tests/test_auth.py"
```

For benchmarks, point `--problem_statement.source` at a SWE-bench dataset split and let the harness score the produced patch with `FAIL_TO_PASS` / `PASS_TO_PASS` tests inside containers. Trajectories (actions, observations, costs) are written per instance for later analysis.

## Limitations and trade-offs
- Research codebase: configuration surface (Hydra-style overrides) is powerful but churns between releases.
- Full Verified-set runs need substantial Docker disk/CPU; budget for per-instance image builds.
- Scaffold results do not transfer automatically to IDE agents with different tool interfaces.

## Security and trust
- Always run instances in Docker with a clean environment: no host SSH keys, cloud credentials, or production `.env` files inside the container.
- Treat benchmark repos and issue text as untrusted input to the agent; disable or proxy outbound network where possible.
- Review generated patches like any external contribution before merging trajectory data into training sets.

## Version notes
- `v1.1.0` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest` at SWE-agent/SWE-agent, MIT).
- The project moved organizations (`princeton-nlp/SWE-agent` redirects to `SWE-agent/SWE-agent`); update remotes and docs links accordingly.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v1.1.0` and `MIT` license | GitHub release + license | 2026-12-11 |
| `ev-002` | ACI design, model/env config, SWE-bench evaluation | SWE-agent repository | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Security advisories | Security advisories | 2026-12-11 |

**Unknowns:** Exact config-key spellings for a given model provider should be taken from the v1.1.0 release documentation.
