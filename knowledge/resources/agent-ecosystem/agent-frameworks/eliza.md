---
schema_version: "2.0.0"
id: tech:eliza
record_revision: 2
kind: framework
name: ElizaOS
aliases: []
summary: "Open-source TypeScript framework for building autonomous AI agents with character personas, plugins, memory, and multi-platform integrations."
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags: [open-source, typescript, agent-framework, multi-agent, llm-sdk]
maintainer:
  name: ElizaOS
  type: community
  url: https://elizaos.ai
external_ids:
  github_repo: elizaOS/eliza
  npm_package: "@elizaos/core"
links:
  official_site: https://elizaos.ai
  documentation: https://docs.elizaos.ai
  repository: https://github.com/elizaOS/eliza
  changelog: https://github.com/elizaOS/eliza/releases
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
languages: ["TypeScript"]
software_status:
  state: active
  replaced_by: null
  note: "TypeScript autonomous-agent framework from ElizaOS; exact latest version was not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "2.0.5"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2026-11-11"}]
fit:
  use_when:
  - statement: You are building a long-running autonomous TypeScript agent defined by a character/persona with memory and plugins.
    evidence_ids: ["ev-002"]
  - statement: You need one agent runtime that can connect to social, chat, or chain/service integrations through plugins.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You want a minimal LLM-calling SDK and will build prompting, tools, and memory yourself.
    evidence_ids: ["ev-002"]
  - statement: Your stack is Python-only and cannot run its TypeScript agent runtime as a service.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Character-plus-plugin architecture ships batteries-included agents, at the cost of adopting ElizaOS concepts and plugin surface.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:openai-agents-sdk
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both build tool-using agents; ElizaOS centres persona-driven autonomous agents in TypeScript, the OpenAI Agents SDK centres a general agent loop.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:typescript"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "ElizaOS is a TypeScript framework for building AI agents."
  status: "verified"
  evidence_ids: ["ev-005"]
- target_id: "tech:langgraph"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both build AI agents; ElizaOS is a TypeScript agent framework with characters and plugins while LangGraph orchestrates agents as graphs of shared state, nodes, and edges."
  status: "conditional"
  evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [llm_provider_api_keys, outbound_https]
  trust_notes: "Agents act with your provider and plugin credentials; scope keys, review plugins before installing them, and keep autonomous actions behind confirmations."
evidence:
- id: ev-001
  claim: elizaOS/eliza is licensed under MIT and provides the ElizaOS framework for autonomous AI agents.
  source_url: https://github.com/elizaOS/eliza/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official ElizaOS documentation describes building agents with characters, plugins, memory, and actions in TypeScript.
  source_url: https://docs.elizaos.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official elizaOS/eliza release v2.0.5 confirms latest stable version 2.0.5."
  source_url: "https://github.com/elizaOS/eliza/releases/tag/v2.0.5"
  source_tier: "tier1_official_primary"
  version_scope: "2.0.5"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official elizaOS/eliza releases page publishes the 2.x release history used for tracked majors."
  source_url: "https://github.com/elizaOS/eliza/releases"
  source_tier: "tier1_official_primary"
  version_scope: "2.x"
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official ElizaOS documentation describes ElizaOS as the TypeScript framework for building AI agents."
  source_url: "https://docs.elizaos.ai"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-006"
  claim: "Official LangGraph documentation describes LangGraph as a low-level orchestration framework and runtime for long-running, stateful agents."
  source_url: "https://docs.langchain.com/oss/python/langgraph/overview"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Additional plan, pricing, and limit details were not pinned here.
spec:
  domain: autonomous_agent_framework
  primary_languages: [TypeScript]
  rendering_or_execution_model: Persona-driven autonomous agents executed in TypeScript
  install_command: npm install @elizaos/core
  routing_model: null
  deployment_targets: [local, cloud]
  built_in_capabilities: [tool_use, memory, plugin_extensibility]
  starter_cli: null
---

# ElizaOS

## Overview
ElizaOS is an open-source TypeScript framework for building autonomous AI agents. Applications define an agent through a character/persona configuration, attach plugins for models, memory, and external services, and run the agent as a long-lived service that can converse and act across integrated platforms.

This record pins the elizaOS/eliza framework itself. Hosted agent services that run ElizaOS for you, and minimal LLM SDKs, are separate choices.

## When to use
- You are building a long-running autonomous TypeScript agent defined by a character/persona with memory and plugins.
- You need one agent runtime that can connect to social, chat, or chain/service integrations through plugins.

## When to avoid
- You want a minimal LLM-calling SDK and will build prompting, tools, and memory yourself.
- Your stack is Python-only and cannot run its TypeScript agent runtime as a service.

## Installation and setup
Install the core package from npm into your TypeScript project environment, then scaffold or configure an agent per the official docs:

```bash
npm install @elizaos/core
```

## Configuration and usage
Define the character file, configure model providers and plugins, and start the agent runtime per the official quickstart:

```text
# configure character, providers, and plugins per official ElizaOS docs
```

## Limitations and trade-offs
- The persona/plugin model is opinionated; teams wanting a blank prompting loop may fight the framework's structure.
- Plugin quality and credentials vary by plugin; every enabled plugin widens what the agent can do.

## Security and trust
- Agents act with your provider and plugin credentials; scope keys, review plugins before installing them, and keep autonomous actions behind confirmations.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | elizaOS/eliza is licensed under MIT and provides the ElizaOS framework | Official primary source | 2026-12-11 |
| `ev-002` | Official ElizaOS documentation describes building agents with character | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
