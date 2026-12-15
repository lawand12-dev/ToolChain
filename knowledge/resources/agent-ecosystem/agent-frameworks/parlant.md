---
schema_version: "2.0.0"
id: tech:parlant
record_revision: 2
kind: framework
name: Parlant
aliases: []
summary: "Python framework for building controlled customer-experience and support agents with explicit conversational guidance and tool use."
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags: [open-source, python, agent-framework, llm-sdk]
maintainer:
  name: Emcie
  type: company
  url: https://www.parlant.io
external_ids:
  github_repo: emcie-co/parlant
  pypi_package: parlant
links:
  official_site: https://www.parlant.io
  documentation: https://parlant.io/docs
  repository: https://github.com/emcie-co/parlant
  changelog: https://github.com/emcie-co/parlant/releases
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache-2.0 licensed open-source framework is free to run with your own LLM provider keys."
  status: verified
platforms: [linux, macos, windows]
languages: ["Python"]
software_status:
  state: active
  replaced_by: null
  note: "Python CX-agent framework from Emcie; exact latest version was not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "4.0.9"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2024-10-26"
    - major: '1'
      status: unknown
      released_at: "2024-12-05"
    - major: '2'
      status: unknown
      released_at: "2025-04-09"
    - major: '3'
      status: unknown
      released_at: "2025-08-15"
    - major: '4'
      status: current
      released_at: "2026-11-02"
fit:
  use_when:
  - statement: You are building a customer-support or CX agent whose replies must follow explicit conversational guidance.
    evidence_ids: ["ev-002"]
  - statement: You need a Python framework that structures agent behaviour, journeys, and tools instead of a free-form prompt loop.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a general-purpose multi-agent orchestration graph rather than a customer-facing conversational agent.
    evidence_ids: ["ev-002"]
  - statement: Your stack is TypeScript-first and cannot run its agent service from Python.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Guideline-driven control improves predictability for support conversations, at the cost of modelling your conversational rules explicitly.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:openai-agents-sdk
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both build tool-using LLM agents in Python; Parlant centres controlled CX conversations, the OpenAI Agents SDK centres a general agent loop.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:python"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "Parlant is installed with pip and used from Python via parlant.sdk."
  status: "verified"
  evidence_ids: ["ev-004"]
- target_id: "tech:langgraph"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Parlant and LangGraph both build tool-using LLM agents in Python; Parlant centres controlled CX conversations while LangGraph is a general stateful agent orchestration framework."
  status: "conditional"
  evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [llm_provider_api_keys, outbound_https]
  trust_notes: "Agent guidelines and tools act with your provider keys; keep customer data handling reviewed, scope tool credentials, and test conversations before production use."
evidence:
- id: ev-001
  claim: emcie-co/parlant is licensed under Apache-2.0 and provides the Parlant Python framework.
  source_url: https://github.com/emcie-co/parlant/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Parlant repository and documentation describe building and operating reliable CX and support agents.
  source_url: https://parlant.io/docs
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official emcie-co/parlant release v4.0.9 confirms latest stable version 4.0.9."
  source_url: "https://github.com/emcie-co/parlant/releases/tag/v4.0.9"
  source_tier: "tier1_official_primary"
  version_scope: "4.0.9"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official Parlant repository README shows installing Parlant with pip and building agents in Python with parlant.sdk."
  source_url: "https://raw.githubusercontent.com/emcie-co/parlant/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official LangGraph repository README describes LangGraph as a low-level orchestration framework for building stateful agents."
  source_url: "https://raw.githubusercontent.com/langchain-ai/langgraph/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Additional plan, pricing, and limit details were not pinned here.
spec:
  domain: customer_experience_agent_framework
  primary_languages: [Python]
  rendering_or_execution_model: Guideline-driven conversational agents executed in Python
  install_command: pip install parlant
  routing_model: null
  deployment_targets: [local, cloud]
  built_in_capabilities: [tool_use, workflow_orchestration]
  starter_cli: null
---

# Parlant

## Overview
Parlant is a Python framework for building and operating customer-experience and support agents. Instead of relying on a single free-form system prompt, applications express conversational guidance and journeys explicitly, connect tools, and run the resulting agent as a service your own systems or users talk to.

This record pins the open-source parlant framework from Emcie, not Emcie's hosted offerings or a general multi-agent graph framework.

## When to use
- You are building a customer-support or CX agent whose replies must follow explicit conversational guidance.
- You need a Python framework that structures agent behaviour, journeys, and tools instead of a free-form prompt loop.

## When to avoid
- You need a general-purpose multi-agent orchestration graph rather than a customer-facing conversational agent.
- Your stack is TypeScript-first and cannot run its agent service from Python.

## Installation and setup
Install the framework from PyPI into your Python project environment:

```bash
pip install parlant
```

## Configuration and usage
Configure your LLM provider, define the agent's guidance and tools per the official docs, then run your application:

```text
parlant  # configure providers, guidelines, and tools per the official docs
```

## Limitations and trade-offs
- The framework assumes a customer-facing conversational shape; internal batch or multi-agent graph workloads may fit a general agent framework better.
- Modelling guidelines explicitly takes upfront work compared with a single prompt, even though it improves control.

## Security and trust
- Agent guidelines and tools act with your provider keys; keep customer data handling reviewed, scope tool credentials, and test conversations before production use.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | emcie-co/parlant is licensed under Apache-2.0 and provides the Parlant P | Official primary source | 2026-12-11 |
| `ev-002` | Official Parlant repository and documentation describe building and oper | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
