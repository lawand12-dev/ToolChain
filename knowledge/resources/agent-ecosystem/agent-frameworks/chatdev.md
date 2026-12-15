---
schema_version: "2.0.0"
id: tech:chatdev
record_revision: 2
kind: framework
name: ChatDev
aliases:
- FoundationAgents/ChatDev
summary: Multi-agent framework that simulates a software company whose CEO, programmer, tester, and other agents chat through phases to produce runnable software.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- python
- agent-framework
- multi-agent
- llm-sdk
maintainer:
  name: FoundationAgents
  type: community
  url: https://github.com/FoundationAgents/ChatDev
external_ids:
  github_repo: FoundationAgents/ChatDev
links:
  official_site: null
  documentation: https://github.com/FoundationAgents/ChatDev/blob/main/README.md
  repository: https://github.com/FoundationAgents/ChatDev
  changelog: https://github.com/FoundationAgents/ChatDev/releases
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source framework is free to run locally with your own LLM provider keys.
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
  note: Python multi-agent research framework; exact latest version and supported model matrix were not pinned here.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "2.2.0"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: You want a chat-driven multi-agent simulation of a software company that designs, codes, and tests a program from one request.
    evidence_ids:
    - ev-002
  - statement: You are researching multi-agent collaboration patterns and want inspectable inter-agent chat and phase artifacts.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a production agent runtime with deterministic tool control, retries, and observability built in.
    evidence_ids:
    - ev-002
  - statement: Your task is a single-domain job that one agent with tools can finish without role simulation overhead.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Free-form agent chat is expressive but harder to bound for cost, latency, and failure recovery than explicit workflows.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:autogen
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both run cooperating LLM agents; ChatDev simulates software-company roles and phases, AutoGen provides general conversational agents.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:crewai"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both orchestrate cooperating LLM agents, with ChatDev simulating software-company roles and CrewAI providing role-based agent crews."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "tech:langgraph"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both build multi-agent LLM workflows, with ChatDev using software-company role phases and LangGraph using explicit graph state machines."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - llm_provider_api_keys
  - workspace_filesystem
  trust_notes: Agent-written code must be reviewed and executed only in a sandbox; keep provider keys out of committed config.
evidence:
- id: ev-001
  claim: FoundationAgents/ChatDev is licensed under Apache-2.0 and provides the ChatDev multi-agent framework.
  source_url: https://github.com/FoundationAgents/ChatDev/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official ChatDev repository describes agents in software-company roles chatting through design, coding, and testing phases.
  source_url: https://github.com/FoundationAgents/ChatDev
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Latest stable version 2.2.0 confirmed via Official ChatDev GitHub repository is now OpenBMB/ChatDev (the catalog's FoundationAgents/ChatDev URL returns 404); its latest release is v2.2.0 ('v2.2.0:Latest' on the repo page). (accessed 2026-12-12)."
  source_url: https://github.com/OpenBMB/ChatDev/releases/tag/v2.2.0
  source_tier: tier1_official_primary
  version_scope: "2.2.0"
  observed_at: '2026-12-12'
unknowns:
- Supported models, runtime environment setup, and phase configuration details were not pinned here.
spec:
  domain: multi_agent_framework
  primary_languages:
  - Python
  rendering_or_execution_model: Chat-based multi-agent software-company simulation across design, code, and test phases
  install_command: git clone https://github.com/FoundationAgents/ChatDev.git
  routing_model: null
  deployment_targets:
  - local
  built_in_capabilities:
  - multi_agent_roles
  - software_generation
  - agent_chat_transcripts
  starter_cli: null
---

# ChatDev

## Overview
ChatDev is a Python framework that simulates a software company with LLM agents in roles such as CEO, chief product officer, programmer, reviewer, and tester. The agents chat through design, coding, and testing phases to turn a short request into a runnable program and its artifacts.

## When to use
- You want a chat-driven multi-agent simulation of a software company that designs, codes, and tests a program from one request.
- You are researching multi-agent collaboration patterns and want inspectable inter-agent chat and phase artifacts.

## When to avoid
- You need a production agent runtime with deterministic tool control, retries, and observability built in.
- Your task is a single-domain job that one agent with tools can finish without role simulation overhead.

## Installation and setup
Clone the repository and install its Python environment per the official README:

```bash
git clone https://github.com/FoundationAgents/ChatDev.git
cd ChatDev
pip install -r requirements.txt
```

## Configuration and usage
Set your LLM provider configuration, then start a chat company run from a task description and review the phase transcript and generated files:

```text
python run.py --task "<software request>"  # entry point and flags per the repository README
```

## Limitations and trade-offs
- Research-oriented simulation means cost, latency, and recovery behaviour need your own guardrails before any production use.

## Security and trust
- Agent-written code must be reviewed and executed only in a sandbox; keep provider keys out of committed config.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | FoundationAgents/ChatDev is licensed under Apache-2.0 and provides the ChatDev | Official primary source | 2026-12-11 |
| `ev-002` | Official ChatDev repository describes agents in software-company roles chattin | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
