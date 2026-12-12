---
schema_version: "2.0.0"
id: tech:ag2
record_revision: 1
kind: framework
name: AG2
aliases: []
summary: "Open-source Python framework for building multi-agent conversational systems where specialized agents collaborate through conversation and tools."
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags: [open-source, python, agent-framework, multi-agent, llm-sdk]
maintainer:
  name: AG2
  type: community
  url: https://www.ag2.ai
external_ids:
  context7_id: "/ag2ai/ag2"
  github_repo: ag2ai/ag2
  pypi_package: ag2
links:
  official_site: https://www.ag2.ai
  documentation: https://docs.ag2.ai
  repository: https://github.com/ag2ai/ag2
  changelog: https://github.com/ag2ai/ag2/releases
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
  note: "Python multi-agent conversational framework (AG2, formerly AutoGen fork line); exact latest version was not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "1.4.1"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2026-07-27"}]
fit:
  use_when:
  - statement: You are building a Python multi-agent system where assistant and user-proxy style agents converse, call tools, and execute code.
    evidence_ids: ["ev-002"]
  - statement: You need conversational multi-agent patterns rather than a single-agent loop.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a single deterministic agent loop with handoffs, where a lighter SDK fits better.
    evidence_ids: ["ev-002"]
  - statement: Your stack is TypeScript-first and cannot run its agent conversations from Python.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Conversation-driven multi-agent collaboration is expressive, at the cost of token spend, termination control, and harder debugging.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:autogen
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both build conversational multi-agent systems in Python; AG2 is the community fork line, AutoGen is Microsoft's framework.
  status: conditional
  evidence_ids: ["ev-002"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [llm_provider_api_keys, outbound_https]
  trust_notes: "Multi-agent conversations act with your provider keys and may execute code; sandbox code execution, cap turns/cost, and review tool calls."
evidence:
- id: ev-001
  claim: ag2ai/ag2 is licensed under Apache-2.0 and provides the AG2 multi-agent framework.
  source_url: https://github.com/ag2ai/ag2/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official AG2 documentation describes building multi-agent conversational systems with agents, tools, and code execution.
  source_url: https://docs.ag2.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "PyPI registry confirms ag2 latest stable version 1.4.1 (accessed 2026-12-12)."
  source_url: https://pypi.org/pypi/ag2/json
  source_tier: tier2_registry_advisory
  version_scope: "1.4.1"
  observed_at: '2026-12-12'
- id: ev-004
  claim: "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
  source_url: https://pypi.org/pypi/ag2/json
  source_tier: tier2_registry_advisory
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Additional plan, pricing, and limit details were not pinned here.
spec:
  domain: multi_agent_conversational_framework
  primary_languages: [Python]
  rendering_or_execution_model: Conversational multi-agent systems executed in Python
  install_command: pip install ag2
  routing_model: null
  deployment_targets: [local, cloud]
  built_in_capabilities: [tool_use, multi_agent, workflow_orchestration]
  starter_cli: null
---

# AG2

## Overview
AG2 is an open-source Python framework for building multi-agent conversational systems. Applications define specialized agents that converse with each other, call tools, and optionally execute code, coordinated through conversation patterns such as assistant and user-proxy agents.

This record pins the ag2ai/ag2 framework. It is distinct from Microsoft's AutoGen framework line, though both descend from similar conversational multi-agent designs.

## When to use
- You are building a Python multi-agent system where assistant and user-proxy style agents converse, call tools, and execute code.
- You need conversational multi-agent patterns rather than a single-agent loop.

## When to avoid
- You need a single deterministic agent loop with handoffs, where a lighter SDK fits better.
- Your stack is TypeScript-first and cannot run its agent conversations from Python.

## Installation and setup
Install the framework from PyPI into your Python project environment:

```bash
pip install ag2
```

## Configuration and usage
Configure LLM providers for each agent, define the agents and conversation termination per the official docs, then run the conversation:

```text
# configure agents, tools, and termination conditions per official AG2 docs
```

## Limitations and trade-offs
- Multi-agent conversation multiplies token cost and failure modes; termination and budget controls are mandatory.
- Conversational control flow can be harder to trace than an explicit graph or single-agent loop.

## Security and trust
- Multi-agent conversations act with your provider keys and may execute code; sandbox code execution, cap turns/cost, and review tool calls.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ag2ai/ag2 is licensed under Apache-2.0 and provides the AG2 multi-age | Official primary source | 2026-12-11 |
| `ev-002` | Official AG2 documentation describes building multi-agent conversatio | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
