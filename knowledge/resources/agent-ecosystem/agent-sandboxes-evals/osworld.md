---
schema_version: "2.0.0"
id: resource:osworld
record_revision: 2
kind: engineering_resource
name: OSWorld
aliases:
- xlang-ai/OSWorld
summary: Benchmark for evaluating multimodal computer-use agents on real operating-system tasks across Ubuntu, macOS, and Windows environments.
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags:
- open-source
- benchmark
- evaluation
- python
- testing
maintainer:
  name: OSWorld maintainers
  type: community
  url: https://github.com/xlang-ai/OSWorld
external_ids:
  github_repo: xlang-ai/OSWorld
links:
  official_site: https://os-world.github.io/
  documentation: https://github.com/xlang-ai/OSWorld/blob/main/README.md
  repository: https://github.com/xlang-ai/OSWorld
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 licensed open-source benchmark; running agents and VMs may incur your own provider costs.
  status: verified
platforms:
- linux
- macos
- windows
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: Open benchmark repository for OS-level computer-use agent evaluation; exact task-set version was not pinned here.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: You are evaluating multimodal agents that must operate real desktop applications and operating systems.
    evidence_ids:
    - ev-002
  - statement: You need reproducible OSWorld tasks and setups to compare computer-use agents or models.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You are evaluating code-only software-engineering agents, where a repository-issue benchmark fits better.
    evidence_ids:
    - ev-002
  - statement: You need lightweight unit-test style evaluation without VM provisioning and model-call costs.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Real OS environments are faithful but expensive and slower to run than text-only benchmarks, so subsets and caching matter.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:swe-agent
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both evaluate agents; OSWorld uses desktop operating-system tasks, SWE-agent works on software-engineering issues in repositories.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: tech:python
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: OSWorld evaluation and task code in the official repository is Python.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: resource:mind2web
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both evaluate agents on real tasks; OSWorld uses full operating-system desktops while Mind2Web focuses on real websites.
  status: conditional
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - vm_or_sandbox_runtime
  - model_provider_api_keys
  trust_notes: Run OSWorld tasks only in isolated virtual machines, never on a host desktop with real credentials, and snapshot before each agent run.
evidence:
- id: ev-001
  claim: xlang-ai/OSWorld is licensed under Apache-2.0 and provides the OSWorld benchmark repository.
  source_url: https://github.com/xlang-ai/OSWorld/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official OSWorld site describes a benchmark for evaluating multimodal agents on real operating-system tasks.
  source_url: https://os-world.github.io/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: The official OSWorld README links the project website and presents the OSWorld benchmark repository.
  source_url: https://github.com/xlang-ai/OSWorld/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-15'
unknowns:
- Exact task count and benchmark version for the current release line were not pinned during this verification.
- Provider costs and VM image requirements for a full run were not pinned here.
spec:
  resource_subtype: benchmark
  format: Benchmark repository with OS task definitions, VM setup configurations, and evaluation scripts
  intended_audience: Researchers and engineers evaluating multimodal computer-use agents
  included_stack_ids: []
  spec_version: null
  standard_body: null
  last_major_update: null
---

# OSWorld

## Overview
OSWorld is a benchmark for multimodal computer-use agents. Tasks run inside real operating-system environments (Ubuntu, macOS, and Windows) where an agent must observe screens and operate applications with mouse and keyboard actions, and scoring checks the resulting system state.

It is an evaluation benchmark and harness, not an agent product to deploy for general automation.

## When to use
- You are evaluating multimodal agents that must operate real desktop applications and operating systems.
- You need reproducible OSWorld tasks and setups to compare computer-use agents or models.

## When to avoid
- You are evaluating code-only software-engineering agents, where a repository-issue benchmark fits better.
- You need lightweight unit-test style evaluation without VM provisioning and model-call costs.

## Installation and setup
Clone the benchmark repository and follow its setup for your VM provider and model endpoints:

```bash
git clone https://github.com/xlang-ai/OSWorld.git
```

## Configuration and usage
Configure the VM environment and the agent or model under test per the repository instructions, then run a chosen task subset:

```text
run OSWorld evaluation  # VM provider and model keys come from your environment config
```

## Limitations and trade-offs
- Full runs need VM infrastructure and per-step model calls, so cost and wall-clock time scale quickly.
- Desktop-task scores measure OSWorld's task distribution and may not transfer to your private workflows.

## Security and trust
- Run OSWorld tasks only in isolated virtual machines, never on a host desktop with real credentials, and snapshot before each agent run.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | xlang-ai/OSWorld is licensed under Apache-2.0 and provides the OSWorld b | Official primary source | 2026-12-11 |
| `ev-002` | Official OSWorld site describes a benchmark for evaluating multimodal ag | Official docs/site | 2026-12-11 |

**Unknowns:** Exact task count and benchmark version for the current release line were not pinned during this verification.
