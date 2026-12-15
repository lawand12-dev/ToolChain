---
schema_version: "2.0.0"
id: tech:voltagent
record_revision: 2
kind: framework
name: VoltAgent
aliases: []
summary: "Open-source TypeScript framework for building AI agents with tools, memory, workflows, and observability for JavaScript and TypeScript applications."
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags: [open-source, typescript, agent-framework, workflows, llm-sdk]
maintainer:
  name: VoltAgent
  type: company
  url: https://voltagent.dev
external_ids:
  github_repo: VoltAgent/voltagent
  npm_package: "@voltagent/core"
links:
  official_site: https://voltagent.dev
  documentation: https://voltagent.dev/docs/
  repository: https://github.com/VoltAgent/voltagent
  changelog: https://github.com/VoltAgent/voltagent/releases
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "MIT-licensed open-source framework is free to run with your own model provider keys."
  status: verified
platforms: [linux, macos, windows]
languages: ["TypeScript"]
software_status:
  state: active
  replaced_by: null
  note: "TypeScript agent framework from VoltAgent; exact latest version was not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "2.11.1"
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
fit:
  use_when:
  - statement: You are building TypeScript agents and want tools, memory, multi-agent workflows, and tracing in one framework.
    evidence_ids: ["ev-002"]
  - statement: You need agents as first-class TypeScript objects inside an existing Node.js application.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Your stack is Python-only and cannot run a TypeScript agent service.
    evidence_ids: ["ev-002"]
  - statement: You want a hosted no-code agent builder rather than a developer framework you embed.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: A batteries-included TypeScript agent stack speeds delivery, at the cost of adopting VoltAgent memory, workflow, and observability conventions.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:openai-agents-sdk
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both build tool-using agents; VoltAgent centres a TypeScript agent/workflow stack, the OpenAI Agents SDK centres a Python agent loop.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:langgraph"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "VoltAgent and LangGraph are both agent frameworks, with VoltAgent centred on TypeScript workflows and LangGraph on graph-based agent state."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "tech:crewai"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "VoltAgent and CrewAI are both multi-agent frameworks, with VoltAgent TypeScript-first and CrewAI Python-based."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [llm_provider_api_keys, outbound_https]
  trust_notes: "Agents and tools act with your provider keys; scope credentials, review tool definitions, and trace runs before production use."
evidence:
- id: ev-001
  claim: VoltAgent/voltagent is licensed under MIT and provides the VoltAgent TypeScript agent framework.
  source_url: https://github.com/VoltAgent/voltagent/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official VoltAgent documentation describes building AI agents with tools, memory, workflows, and observability in TypeScript.
  source_url: https://voltagent.dev/docs/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official VoltAgent/voltagent release @voltagent/core@2.11.1 confirms latest stable version 2.11.1 of the core package."
  source_url: "https://github.com/VoltAgent/voltagent/releases/tag/%40voltagent%2Fcore%402.11.1"
  source_tier: "tier1_official_primary"
  version_scope: "2.11.1"
  observed_at: "2026-12-15"
unknowns:
- Additional plan, pricing, and limit details were not pinned here.
spec:
  domain: typescript_agent_framework
  primary_languages: [TypeScript]
  rendering_or_execution_model: Tool-using agents and workflows executed in TypeScript
  install_command: npm install @voltagent/core
  routing_model: null
  deployment_targets: [local, cloud]
  built_in_capabilities: [tool_use, memory, workflow_orchestration, observability]
  starter_cli: null
---

# VoltAgent

## Overview
VoltAgent is an open-source TypeScript framework for building AI agents. Applications define agents with models, tools, memory, and instructions, compose multi-agent workflows, and observe runs, all inside a JavaScript/TypeScript codebase rather than a separate Python service.

This record pins the VoltAgent/voltagent framework itself. Hosted model inference and any VoltAgent hosted offerings are separate from the open-source framework.

## When to use
- You are building TypeScript agents and want tools, memory, multi-agent workflows, and tracing in one framework.
- You need agents as first-class TypeScript objects inside an existing Node.js application.

## When to avoid
- Your stack is Python-only and cannot run a TypeScript agent service.
- You want a hosted no-code agent builder rather than a developer framework you embed.

## Installation and setup
Install the core package from npm into your TypeScript project environment:

```bash
npm install @voltagent/core
```

## Configuration and usage
Configure a model provider, define the agent and its tools per the official docs, then run your application:

```text
// configure providers, agents, and tools per official VoltAgent docs
```

## Limitations and trade-offs
- TypeScript-first: Python teams must adopt a Node service boundary to use it natively.
- Framework conventions for memory and workflows take learning time compared with a minimal calling SDK.

## Security and trust
- Agents and tools act with your provider keys; scope credentials, review tool definitions, and trace runs before production use.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | VoltAgent/voltagent is licensed under MIT and provides the VoltAgent Ty | Official primary source | 2026-12-11 |
| `ev-002` | Official VoltAgent documentation describes building AI agents with too | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
