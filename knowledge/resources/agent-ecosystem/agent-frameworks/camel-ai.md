---
schema_version: "2.0.0"
id: tech:camel-ai
record_revision: 2
kind: framework
name: CAMEL-AI
aliases:
- camel-ai/camel
summary: Multi-agent framework for communicative LLM agents that cooperate through role-playing conversations, tools, and shared environments to complete tasks.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- python
- agent-framework
- multi-agent
- llm-sdk
maintainer:
  name: CAMEL-AI
  type: community
  url: https://www.camel-ai.org
external_ids:
  github_repo: camel-ai/camel
  pypi_package: camel-ai
links:
  official_site: https://www.camel-ai.org
  documentation: https://docs.camel-ai.org
  repository: https://github.com/camel-ai/camel
  changelog: https://github.com/camel-ai/camel/releases
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source framework is free to run locally with your own model provider keys.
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
  note: Python multi-agent framework; exact latest version was not pinned during this verification.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.2.90"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-12-09"
fit:
  use_when:
  - statement: Your agents must cooperate through structured role-play conversations with tools, memory, and environment feedback.
    evidence_ids:
    - ev-002
  - statement: You want a research-oriented agent society with pluggable models, memory, and toolkits in Python.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a minimal single-agent loop and cannot justify conversation-management and memory infrastructure.
    evidence_ids:
    - ev-002
  - statement: Your production controls require deterministic workflows rather than open-ended agent-to-agent dialogue.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Rich multi-agent conversation features add configuration surface and make runaway dialogue cost a real risk.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:autogen
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both orchestrate communicating LLM agents; CAMEL-AI centers role-playing cooperative agents, AutoGen centers general conversational agents.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:ollama"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "CAMEL-AI integrates local models through Ollama, with documented Ollama-backed model examples."
  status: "verified"
  evidence_ids: ["ev-004"]
- target_id: "tech:crewai"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "CAMEL-AI and CrewAI both provide frameworks for orchestrating cooperating AI agents; CAMEL centres role-playing communicative agents while CrewAI centres crews and flows run in your own environment."
  status: "conditional"
  evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - llm_provider_api_keys
  - workspace_and_tool_permissions
  trust_notes: Tool-using agents inherit local permissions; sandbox toolkits, cap conversation steps and spend, and review agent outputs.
evidence:
- id: ev-001
  claim: camel-ai/camel is licensed under Apache-2.0 and provides the CAMEL-AI multi-agent framework.
  source_url: https://github.com/camel-ai/camel/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official CAMEL-AI documentation describes communicative agents that cooperate through role-playing conversations and tools.
  source_url: https://docs.camel-ai.org
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official camel-ai/camel release v0.2.90 publishes CAMEL-AI version 0.2.90."
  source_url: "https://github.com/camel-ai/camel/releases/tag/v0.2.90"
  source_tier: "tier1_official_primary"
  version_scope: "0.2.90"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official CAMEL-AI model documentation describes integrating local open-source models with Ollama, including creating a CAMEL model backed by Ollama."
  source_url: "https://docs.camel-ai.org/key_modules/models"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official CrewAI site describes CrewAI as a runtime for building and running AI agents and crews in your own environment."
  source_url: "https://crewai.com/"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Supported model providers, toolkits, and deployment options beyond local Python were not pinned here.
spec:
  domain: multi_agent_framework
  primary_languages:
  - Python
  rendering_or_execution_model: Role-playing communicative multi-agent conversations with tools and memory in Python
  install_command: pip install camel-ai
  routing_model: null
  deployment_targets:
  - local
  built_in_capabilities:
  - multi_agent_roles
  - tool_use
  - memory
  starter_cli: null
---

# CAMEL-AI

## Overview
CAMEL-AI is a Python framework for building communicative multi-agent systems. Agents adopt roles and cooperate through structured conversations, with pluggable model backends, memory, and toolkits, aimed at task completion and multi-agent research.

## When to use
- Your agents must cooperate through structured role-play conversations with tools, memory, and environment feedback.
- You want a research-oriented agent society with pluggable models, memory, and toolkits in Python.

## When to avoid
- You need a minimal single-agent loop and cannot justify conversation-management and memory infrastructure.
- Your production controls require deterministic workflows rather than open-ended agent-to-agent dialogue.

## Installation and setup
```bash
pip install camel-ai
```

## Configuration and usage
Configure a model backend and provider key, create role-playing agents with their tools and memory, then run their conversation to a step limit:

```text
pip install camel-ai  # then configure model and toolkits per docs.camel-ai.org
```

## Limitations and trade-offs
- Open-ended agent dialogue needs explicit step, token, and spend budgets plus transcript review to stay predictable in production.

## Security and trust
- Tool-using agents inherit local permissions; sandbox toolkits, cap conversation steps and spend, and review agent outputs.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | camel-ai/camel is licensed under Apache-2.0 and provides the CAMEL-AI multi-ag | Official primary source | 2026-12-11 |
| `ev-002` | Official CAMEL-AI documentation describes communicative agents that cooperate | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
