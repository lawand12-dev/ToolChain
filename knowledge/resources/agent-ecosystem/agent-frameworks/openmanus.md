---
schema_version: "2.0.0"
id: tech:openmanus
record_revision: 2
kind: framework
name: OpenManus
aliases: []
summary: "Open-source autonomous AI agent framework and application that plans and executes multi-step tasks with tools, inspired by Manus."
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags: [open-source, python, agent-framework, multi-agent]
maintainer:
  name: FoundationAgents
  type: community
  url: https://github.com/FoundationAgents
external_ids:
  github_repo: FoundationAgents/OpenManus
links:
  official_site: https://openmanus.github.io
  documentation: https://github.com/FoundationAgents/OpenManus/blob/HEAD/README.md
  repository: https://github.com/FoundationAgents/OpenManus
  changelog: https://github.com/FoundationAgents/OpenManus/releases
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "MIT licensed open-source project is free to run locally with your own LLM provider keys."
  status: verified
platforms: [linux, macos, windows]
languages: ["Python"]
software_status:
  state: active
  replaced_by: null
  note: "Open-source autonomous-agent project from FoundationAgents; exact latest version was not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.3.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2025-04-10"
fit:
  use_when:
  - statement: You want an open-source autonomous agent that plans and executes multi-step browser, code, and tool tasks.
    evidence_ids: ["ev-002"]
  - statement: You need a runnable general-agent application you can study and self-host, not only an SDK.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a small, typed SDK to embed in an existing product rather than a standalone agent application.
    evidence_ids: ["ev-002"]
  - statement: Your task must stay inside a tightly controlled sandbox with no autonomous tool execution.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: A complete autonomous agent out of the box trades against operating its browsers, tools, and provider costs yourself.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:openhands
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are open-source autonomous agents; OpenManus targets general tasks, OpenHands targets software-development tasks in repositories.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:autogen"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are open-source autonomous agent frameworks; OpenManus pursues Manus-style multi-step task automation."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "tech:crewai"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are open-source multi-agent frameworks for automating multi-step tasks."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [llm_provider_api_keys, outbound_https, browser_session_access]
  trust_notes: "An autonomous agent executes tools and visits arbitrary pages with your credentials; run it sandboxed, scope API keys, and review actions before consequential steps."
evidence:
- id: ev-001
  claim: FoundationAgents/OpenManus is licensed under MIT and provides the OpenManus autonomous agent project.
  source_url: https://github.com/FoundationAgents/OpenManus/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official OpenManus repository and site describe an open-source autonomous AI agent for multi-step tasks.
  source_url: https://openmanus.github.io
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official FoundationAgents/OpenManus release v0.3.0 publishes OpenManus version 0.3.0."
  source_url: "https://github.com/FoundationAgents/OpenManus/releases/tag/v0.3.0"
  source_tier: "tier1_official_primary"
  version_scope: "0.3.0"
  observed_at: "2026-12-15"
unknowns:
- Additional plan, pricing, and limit details were not pinned here.
spec:
  domain: autonomous_agent_framework
  primary_languages: [Python]
  rendering_or_execution_model: Autonomous LLM agents executing tool tasks in Python
  install_command: git clone https://github.com/FoundationAgents/OpenManus.git
  routing_model: null
  deployment_targets: [local, cloud]
  built_in_capabilities: [tool_use, multi_agent, workflow_orchestration]
  starter_cli: null
---

# OpenManus

## Overview
OpenManus is an open-source autonomous AI agent project from FoundationAgents, inspired by Manus. It plans multi-step tasks and executes them with tools and browsers, and is released as a runnable application you configure with your own model providers and API keys.

This record pins the FoundationAgents/OpenManus project as a framework/application to self-host and extend, not Manus the commercial product.

## When to use
- You want an open-source autonomous agent that plans and executes multi-step browser, code, and tool tasks.
- You need a runnable general-agent application you can study and self-host, not only an SDK.

## When to avoid
- You need a small, typed SDK to embed in an existing product rather than a standalone agent application.
- Your task must stay inside a tightly controlled sandbox with no autonomous tool execution.

## Installation and setup
Clone the repository and follow its setup (copy the example config and install dependencies) in your own environment:

```bash
git clone https://github.com/FoundationAgents/OpenManus.git
```

## Configuration and usage
Copy the example configuration, add your provider keys, then run the agent with a task goal per the official README:

```text
python main.py "example task goal"  # after configuring config.toml per official docs
```

## Limitations and trade-offs
- Running a general autonomous agent means operating its browser and tool execution surface and paying your own provider costs.
- Autonomy needs sandboxing and step review; it is not a deterministic workflow engine.

## Security and trust
- An autonomous agent executes tools and visits arbitrary pages with your credentials; run it sandboxed, scope API keys, and review actions before consequential steps.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | FoundationAgents/OpenManus is licensed under MIT and provides the OpenMa | Official primary source | 2026-12-11 |
| `ev-002` | Official OpenManus repository and site describe an open-source autonomou | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
