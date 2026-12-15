---
schema_version: "2.0.0"
id: tech:superagi
record_revision: 2
kind: framework
name: SuperAGI
aliases: []
summary: "Open-source Python framework for building and running autonomous AI agents with tools, memory, workflows, and a graphical agent-management interface."
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags: [open-source, python, agent-framework, multi-agent, llm-sdk]
maintainer:
  name: TransformerOptimus
  type: community
  url: https://github.com/TransformerOptimus
external_ids:
  github_repo: TransformerOptimus/SuperAGI
links:
  official_site: https://superagi.com
  documentation: https://docs.superagi.com
  repository: https://github.com/TransformerOptimus/SuperAGI
  changelog: https://github.com/TransformerOptimus/SuperAGI/releases
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "MIT-licensed open-source framework is free to run with your own model provider keys and runtime."
  status: verified
platforms: [linux, macos, windows]
languages: ["Python", "TypeScript"]
software_status:
  state: maintenance
  replaced_by: null
  note: "Recorded as maintenance rather than active: ongoing release cadence was not pinned in this verification, so check the repository before committing to it."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.0.14"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-05-24"
fit:
  use_when:
  - statement: You are building Python autonomous agents that need tools, memory, and workflow orchestration managed as a service.
    evidence_ids: ["ev-002"]
  - statement: You want a graphical interface for creating, configuring, and observing agents and their toolkits.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a minimal embeddable agent loop inside an existing application rather than a hosted agent platform.
    evidence_ids: ["ev-002"]
  - statement: Your plan depends on frequent upstream releases; this record honestly marks maintenance state as not pinned as active.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Batteries-included agent platform with UI and toolkits, at the cost of adopting SuperAGI service architecture and extra runtime components.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:eliza
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both build autonomous tool-using agents; SuperAGI centres a Python platform with a management UI, ElizaOS centres persona-driven TypeScript agents.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:docker"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "SuperAGI local installation runs its services with Docker Compose per the README."
  status: "verified"
  evidence_ids: ["ev-004"]
- target_id: "tech:postgresql"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "The SuperAGI docker-compose stack includes a PostgreSQL 15 service that its backend services depend on."
  status: "verified"
  evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [llm_provider_api_keys, outbound_https]
  trust_notes: "Agents act with your provider and toolkit credentials; scope keys, review every toolkit before enabling it, and keep autonomous actions behind confirmations."
evidence:
- id: ev-001
  claim: TransformerOptimus/SuperAGI is licensed under MIT and provides the SuperAGI autonomous-agent framework.
  source_url: https://github.com/TransformerOptimus/SuperAGI/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official SuperAGI documentation describes building and managing autonomous agents with tools, memory, and workflows.
  source_url: https://docs.superagi.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official TransformerOptimus/SuperAGI GitHub release v0.0.14 confirms latest stable version 0.0.14."
  source_url: "https://github.com/TransformerOptimus/SuperAGI/releases/tag/v0.0.14"
  source_tier: "tier1_official_primary"
  version_scope: "0.0.14"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official SuperAGI README installation steps state to ensure Docker is installed and run docker compose -f docker-compose.yaml up --build."
  source_url: "https://github.com/TransformerOptimus/SuperAGI/blob/main/README.MD"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official SuperAGI docker-compose file defines a super__postgres service using the postgres:15 image, with backend services depending on super__postgres."
  source_url: "https://github.com/TransformerOptimus/SuperAGI/blob/main/docker-compose.yaml"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Upstream maintenance cadence was not pinned; software_status records maintenance rather than claiming active development.
spec:
  domain: autonomous_agent_framework
  primary_languages: [Python]
  rendering_or_execution_model: Autonomous agents executed as a Python service with toolkits and workflows
  install_command: git clone https://github.com/TransformerOptimus/SuperAGI.git
  routing_model: null
  deployment_targets: [local, cloud, self-hosted]
  built_in_capabilities: [tool_use, memory, workflows]
  starter_cli: null
---

# SuperAGI

## Overview
SuperAGI is an open-source Python framework and platform for building autonomous AI agents. Applications and operators define agents with goals and toolkits, and SuperAGI provides the runtime for tool execution, memory, and workflow steps, with a graphical interface for managing agents.

This record pins the TransformerOptimus/SuperAGI framework itself. Minimal agent SDKs you embed in your own service, and TypeScript persona frameworks such as ElizaOS, are separate choices.

## When to use
- You are building Python autonomous agents that need tools, memory, and workflow orchestration managed as a service.
- You want a graphical interface for creating, configuring, and observing agents and their toolkits.

## When to avoid
- You need a minimal embeddable agent loop inside an existing application rather than a hosted agent platform.
- Your plan depends on frequent upstream releases; this record honestly marks maintenance state as not pinned as active.

## Installation and setup
Clone the repository and follow the official Docker-based setup in its README:

```bash
git clone https://github.com/TransformerOptimus/SuperAGI.git
```

## Configuration and usage
Configure model providers and toolkits, define an agent and its goal, and start it through the SuperAGI interface or API per the official docs:

```text
# configure providers, toolkits, and the agent per official SuperAGI docs
```

## Limitations and trade-offs
- The platform model is opinionated; teams wanting a blank prompting loop may fight its service and UI structure.
- Maintenance state is recorded as `maintenance`, not `active`: verify current upstream release activity before committing a roadmap to it.

## Security and trust
- Agents act with your provider and toolkit credentials; scope keys, review every toolkit before enabling it, and keep autonomous actions behind confirmations.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | TransformerOptimus/SuperAGI is licensed under MIT and provides the Sup | Official primary source | 2026-12-11 |
| `ev-002` | Official SuperAGI documentation describes building and managing auton | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
