---
schema_version: "2.0.0"
id: tech:letta
record_revision: 2
kind: framework
name: Letta
aliases:
- letta-ai/letta
summary: Python framework and platform for building stateful LLM agents with persistent memory managed as tiers of context the agent can read and edit.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- python
- agent-framework
- llm-sdk
- self-hosted
maintainer:
  name: Letta
  type: company
  url: https://www.letta.com
external_ids:
  context7_id: "/letta-ai/letta"
  github_repo: letta-ai/letta
  pypi_package: letta-client
links:
  official_site: https://www.letta.com
  documentation: https://docs.letta.com
  repository: https://github.com/letta-ai/letta
  changelog: https://github.com/letta-ai/letta/releases
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source server/client is free to self-host; hosted Letta Cloud terms are separate.
  status: verified
platforms:
- linux
- macos
- windows
languages:
- Python
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "1.12.1"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2025-11-19"}]
fit:
  use_when:
  - statement: You need agents with long-running persistent memory that survives across sessions, not just in-context history.
    evidence_ids:
    - ev-002
  - statement: You want a self-hostable agent server plus Python/TypeScript clients rather than embedding agent logic in your own app process only.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You only need short-lived stateless LLM calls or a simple tool loop with no cross-session memory.
    evidence_ids:
    - ev-002
  - statement: You cannot accept operating an additional agent-server process or Letta Cloud dependency.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Memory-as-context design adds server/database operational surface compared with an in-process library.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:langgraph
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both orchestrate stateful agents; Letta centers persistent memory tiers, LangGraph centers explicit state graphs.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: tech:mastra
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are agent frameworks; Letta is Python/hosted-memory focused, Mastra is TypeScript application-framework focused.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:docker"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Letta documentation documents deploying a Letta server with Docker for self-hosting."
  status: "verified"
  evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - llm_provider_api_keys
  - agent_server_database_and_storage
  trust_notes: Runs locally.
evidence:
- id: ev-001
  claim: letta-ai/letta is licensed under Apache-2.0 and provides the Letta server and client libraries for stateful agents.
  source_url: https://github.com/letta-ai/letta/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Letta docs describe building stateful agents with persistent memory and running the Letta server locally or via Letta Cloud.
  source_url: https://docs.letta.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official letta-ai/letta releases page lists versioned releases."
  source_url: "https://github.com/letta-ai/letta/releases"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official letta-ai/letta releases page publishes the versioned release history used for tracked majors."
  source_url: "https://github.com/letta-ai/letta/releases"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official Letta documentation page titled Deploy a Letta server with Docker covers managing your own Letta server using Docker."
  source_url: "https://docs.letta.com/v1-sdk/docker"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Hosted Letta Cloud pricing/plan limits were not pinned here.
spec:
  domain: stateful_agent_framework
  primary_languages:
  - Python
  - TypeScript
  rendering_or_execution_model: Agent server with persistent memory tiers managed by the agent, accessed via Python/TypeScript clients
  install_command: pip install letta-client
  routing_model: null
  deployment_targets:
  - local_server
  - cloud
  built_in_capabilities:
  - persistent_memory
  - tools
  - agent_server
  starter_cli: letta
---

# Letta

## Overview
Letta is a framework/platform for stateful LLM agents whose memory is a managed tiered context the agent can read and edit. It ships an agent server with Python and TypeScript clients, so agents can persist knowledge across sessions instead of relying only on the prompt window.

## When to use
- You need agents with long-running persistent memory that survives across sessions, not just in-context history.
- You want a self-hostable agent server plus Python/TypeScript clients rather than embedding agent logic in your own app process only.

## When to avoid
- You only need short-lived stateless LLM calls or a simple tool loop with no cross-session memory.
- You cannot accept operating an additional agent-server process or Letta Cloud dependency.

## Installation and setup
Install the official client (or run the server per Letta docs) and keep provider keys in environment variables:

```bash
pip install letta-client
```

## Configuration and usage
Create an agent through the client/server API, grant it tools and memory blocks, and let it edit its own memory over time. Pin the server/client versions together.

```text
pip install letta-client  # server deployment per docs.letta.com
```

## Limitations and trade-offs
- Operating the Letta server (including its database) is extra infrastructure versus an in-process agent library; memory quality and provider costs need monitoring.

## Security and trust
- Runs locally.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | letta-ai/letta is licensed under Apache-2.0 and provides the Letta server and cl | Official primary source | 2026-12-11 |
| `ev-002` | Official Letta docs describe building stateful agents with persistent memory and | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
