---
schema_version: 2.0.0
id: tech:agno
record_revision: 2
kind: framework
name: Agno
aliases:
- agno-agi/agno
summary: Apache-2.0 Python framework for building, running, and managing tool-using AI agents with memory, knowledge, and multi-agent teams.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- python
- agent-framework
- multi-agent
- workflows
- rag
- llm-sdk
- extensible
maintainer:
  name: Agno
  type: company
  url: https://www.agno.com
external_ids:
  github_repo: agno-agi/agno
  pypi_package: agno
links:
  official_site: https://www.agno.com
  documentation: https://docs.agno.com
  repository: https://github.com/agno-agi/agno
  changelog: https://github.com/agno-agi/agno/releases
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: Apache-2.0 Python framework is free to self-host; model-provider and infrastructure usage are billed separately.
  status: verified
  evidence_ids: ["ev-001"]
platforms:
- linux
- macos
- windows
- cloud
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: Actively developed agent framework; managed agent-platform services are separate from the open-source SDK.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "3.3.3"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2026-08-24"}]
fit:
  use_when:
  - statement: You are building Python agents and want tools, memory, knowledge, and multi-agent teams in one framework.
    evidence_ids: ["ev-002"]
  - statement: You need to run and manage agents with sessions and long-term memory rather than stateless one-off calls.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a typed/injected Python agent stack with minimal framework surface (consider PydanticAI).
    evidence_ids: ["ev-002"]
  - statement: You need explicit cyclic state-graph control with durable checkpoint replay (consider LangGraph).
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Framework-managed memory and knowledge stores add operational surface that must be provisioned and secured by you.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:langgraph
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Agno emphasizes managed agents, memory, and teams; LangGraph emphasizes explicit cyclic state graphs and checkpoints.
  status: verified
  evidence_ids: ["ev-002"]
- target_id: tech:crewai
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both support multi-agent Python systems; Agno also covers running/managing agents and knowledge/memory infrastructure.
  status: verified
  evidence_ids: ["ev-002"]
- target_id: tech:pydantic-ai
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Agno is a broader agent platform/framework; PydanticAI is a leaner typed Python agent library.
  status: verified
  evidence_ids: ["ev-002"]
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required: ["llm_provider_api_keys", "optional_database_and_vector_store"]
  trust_notes: Agent tools execute with your process privileges; restrict tool access, sandbox untrusted code, and keep provider keys in the environment.
evidence:
- id: ev-001
  claim: agno-agi/agno is the Apache-2.0 self-managing agent platform repository.
  source_url: https://github.com/agno-agi/agno
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Agno setup docs install the SDK with pip install -U agno openai (or uv pip).
  source_url: https://docs.agno.com/sdk/setup
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official agno-agi/agno release v3.3.3 confirms Agno version 3.3.3."
  source_url: "https://github.com/agno-agi/agno/releases/tag/v3.3.3"
  source_tier: "tier1_official_primary"
  version_scope: "3.3.3"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official agno-agi/agno releases page lists versioned releases with publication dates, supporting the tracked-major release dates (3.x)."
  source_url: "https://github.com/agno-agi/agno/releases"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Exact latest stable Agno version was not pinned during this verification; check PyPI or GitHub releases before pinning a deployment.
- Managed Agno platform pricing and limits are separate from the Apache-2.0 SDK and were not verified here.
spec:
  domain: python_agent_framework
  primary_languages: ["Python"]
  rendering_or_execution_model: Python agent runtime with tools, memory, knowledge base, sessions, and multi-agent teams
  install_command: pip install -U agno
  routing_model: null
  deployment_targets: ["python_service", "docker", "cloud"]
  built_in_capabilities: ["agents", "teams", "tools", "memory", "knowledge", "sessions"]
  starter_cli: null
---

# Agno

## Overview
Agno is an Apache-2.0 Python framework described by its maintainers as a self-managing agent platform. It provides agents with tools, memory, knowledge/retrieval, sessions, and multi-agent teams, aiming to cover both building agents and running/managing them.

## When to use
- Python teams building tool-using agents that need memory and knowledge rather than stateless chat calls.
- Multi-agent systems where specialist agents collaborate under one framework.

## When to avoid
- Very small typed Python agents where a lean library such as PydanticAI carries less machinery.
- Workflows that need explicit cyclic graph/checkpoint control (LangGraph) rather than managed-agent abstractions.

## Installation and setup
Install the SDK with pip (uv pip is also documented):

```bash
pip install -U agno openai
```

## Configuration and usage
Create an agent, give it tools or knowledge, and run it from Python. Keep provider keys in environment variables (for example OPENAI_API_KEY for the OpenAI example in official setup docs), and configure persistent memory/knowledge stores explicitly for production.

```text
from agno.agent import Agent
agent = Agent(name="researcher", instructions="Answer with sources.")
agent.print_response("Summarize the release notes.")
```

## Limitations and trade-offs
- Managed-agent conveniences hide session, memory, and tool-execution details you still own operationally.
- Knowledge and memory backends (databases/vector stores) are extra infrastructure to provision and secure.

## Security and trust
- Tools run with your process privileges; allowlist tools and sandbox untrusted code execution.
- Scope provider and database credentials to least privilege and never commit keys.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check PyPI (`agno`) or GitHub releases for the current exact release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 agno-agi/agno repository | GitHub agno-agi/agno | 2026-12-11 |
| `ev-002` | pip install -U agno openai per official setup docs | docs.agno.com/sdk/setup | 2026-12-11 |

**Unknowns:** Exact latest stable version and managed-platform pricing were not pinned here.
