---
schema_version: "2.0.0"
id: tech:atomic-agents
record_revision: 2
kind: framework
name: Atomic Agents
aliases: []
summary: Lightweight Python framework for building modular LLM agents from reusable schemas, tools, and prompts with predictable structured outputs.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- python
- agent-framework
- llm-sdk
- extensible
maintainer:
  name: Atomic Agents contributors
  type: community
  url: https://github.com/AtomicBot-ai/Atomic-Agents
external_ids:
  github_repo: AtomicBot-ai/Atomic-Agents
  pypi_package: atomic-agents
links:
  official_site: null
  documentation: https://github.com/AtomicBot-ai/Atomic-Agents/blob/master/README.md
  repository: https://github.com/AtomicBot-ai/Atomic-Agents
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source framework.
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
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "2.16.2"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2025-07-31"}]
fit:
  use_when:
  - statement: You build Python agents and want small modular components with typed schemas for predictable structured outputs.
    evidence_ids:
    - ev-002
  - statement: You prefer an embeddable in-process framework over running a separate agent server.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a hosted agent platform, persistent server-side memory, or managed multi-agent operations.
    evidence_ids:
    - ev-002
  - statement: Your stack is TypeScript-first rather than Python.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Lightweight in-process design means you supply your own hosting, persistence, observability, and deployment.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:langgraph
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both build Python agents; Atomic Agents emphasizes modular schemas/tools, LangGraph emphasizes durable state-graph orchestration.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: tech:pydantic-ai
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both offer typed Python agent abstractions with structured outputs; Atomic Agents uses its own schema/tool composition model.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:pydantic"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Atomic Agents README states it is built on Instructor and Pydantic for structured outputs."
  status: "verified"
  evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - llm_provider_api_keys
  trust_notes: Runs locally.
evidence:
- id: ev-001
  claim: AtomicBot-ai/Atomic-Agents repository is licensed under MIT and provides the Atomic Agents Python framework.
  source_url: https://github.com/AtomicBot-ai/Atomic-Agents/blob/master/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Atomic Agents README describes a lightweight framework for modular agents built from schemas, tools, and predictable structured outputs.
  source_url: https://github.com/AtomicBot-ai/Atomic-Agents/blob/master/README.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official eigenwise/atomic-agents release v2.16.2 confirms latest stable version 2.16.2."
  source_url: "https://github.com/eigenwise/atomic-agents/releases/tag/v2.16.2"
  source_tier: "tier1_official_primary"
  version_scope: "2.16.2"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official eigenwise/atomic-agents releases page publishes the 2.x release history used for tracked majors."
  source_url: "https://github.com/eigenwise/atomic-agents/releases"
  source_tier: "tier1_official_primary"
  version_scope: "2.x"
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official Atomic Agents README states the framework is built on Instructor and Pydantic and is installed with pip."
  source_url: "https://raw.githubusercontent.com/eigenwise/atomic-agents/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Exact upstream package name/versioning on PyPI was not pinned beyond the official repository at verification time.
spec:
  domain: modular_agent_framework
  primary_languages:
  - Python
  rendering_or_execution_model: In-process Python agents composed from schemas, tools, and system prompts returning structured outputs
  install_command: pip install atomic-agents
  routing_model: null
  deployment_targets:
  - in_process
  - python_service
  built_in_capabilities:
  - agents
  - tools
  - structured_output
  starter_cli: null
---

# Atomic Agents

## Overview
Atomic Agents is a lightweight Python framework for building AI agents from modular, reusable components. Its design centers on typed input/output schemas, tools, and system prompts so agent outputs stay structured and composable.

## When to use
- You build Python agents and want small modular components with typed schemas for predictable structured outputs.
- You prefer an embeddable in-process framework over running a separate agent server.

## When to avoid
- You need a hosted agent platform, persistent server-side memory, or managed multi-agent operations.
- Your stack is TypeScript-first rather than Python.

## Installation and setup
```bash
pip install atomic-agents
```

## Configuration and usage
Compose an agent from a base agent with input/output schemas, a system prompt, and tools; keep provider keys in environment variables.

```text
pip install atomic-agents  # see repository README/docs for the current API
```

## Limitations and trade-offs
- It is a library, not a hosted platform: persistence, deployment, and observability are your responsibility.

## Security and trust
- Runs locally.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | AtomicBot-ai/Atomic-Agents repository is licensed under MIT and provides the Ato | Official primary source | 2026-12-11 |
| `ev-002` | Atomic Agents README describes a lightweight framework for modular agents built  | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
