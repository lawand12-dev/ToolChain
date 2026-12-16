---
schema_version: "2.0.0"
id: tech:openai-swarm
record_revision: 2
kind: framework
name: OpenAI Swarm
aliases: []
summary: OpenAI's experimental educational multi-agent orchestration example using agent handoffs and routines; archived reference code, not a supported production framework.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- python
- agent-framework
- multi-agent
- llm-sdk
maintainer:
  name: OpenAI
  type: company
  url: https://openai.com
external_ids:
  github_repo: openai/swarm
links:
  official_site: null
  documentation: https://github.com/openai/swarm/blob/main/README.md
  repository: https://github.com/openai/swarm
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
  summary: MIT-licensed experimental example repository; underlying OpenAI API usage charges are separate.
  status: verified
platforms:
- linux
- macos
- windows
languages:
- Python
software_status:
  state: archived
  replaced_by: null
  note: OpenAI describes Swarm as an educational/experimental example in an archived repository; production agent work should use the OpenAI Agents SDK instead.
verification:
  status: partially_verified
  last_verified_at: '2026-12-16'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
  - statement: You are learning agent handoffs/routines and want to study a small, readable OpenAI example implementation.
    evidence_ids:
    - ev-002
  - statement: You are prototyping a handoff pattern before adopting a maintained agents SDK.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a supported, production-grade agent framework with maintenance, releases, and guarantees.
    evidence_ids:
    - ev-002
  - statement: You would deploy Swarm as-is expecting OpenAI support or an actively maintained package.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: 'Tiny readable reference design trades away production features: persistence, streaming robustness, evals, and support.'
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:openai-agents-sdk
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: The maintained OpenAI Agents SDK is the production successor direction for the Swarm handoff pattern; Swarm itself is an archived educational example.
  status: conditional
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - openai_api_key
  trust_notes: Runs locally.
evidence:
- id: ev-001
  claim: openai/swarm is licensed under MIT and its README describes Swarm as experimental/educational example code for multi-agent orchestration.
  source_url: https://github.com/openai/swarm/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: OpenAI Swarm README presents agents with instructions/tools and handoffs between agents as an experimental educational pattern, not a production framework.
  source_url: https://github.com/openai/swarm/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: Repository root lists the swarm package directory alongside examples, tests, LICENSE, README.md, and SECURITY.md.
  source_url: https://github.com/openai/swarm
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-16'
- id: ev-004
  claim: The examples directory contains example subdirectories including airline, basic, weather_agent, triage_agent, and customer_service.
  source_url: https://github.com/openai/swarm/tree/main/examples
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-16'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- No maintained packaged release of Swarm was pinned here; it is distributed as archived example code.
spec:
  domain: experimental_multi_agent_orchestration
  primary_languages:
  - Python
  rendering_or_execution_model: In-process experimental agent loop with routines (instructions/tools) and handoffs between agents
  install_command: git clone https://github.com/openai/swarm
  routing_model: handoffs_between_agents
  deployment_targets:
  - in_process
  built_in_capabilities:
  - agents
  - handoffs
  - tools
  starter_cli: null
---

# OpenAI Swarm

## Overview
OpenAI Swarm is an experimental, educational multi-agent orchestration example from OpenAI. It demonstrates agents defined by instructions and tools handing off to each other, and the repository is archived. It is reference example code, not a supported production framework.

## When to use
- You are learning agent handoffs/routines and want to study a small, readable OpenAI example implementation.
- You are prototyping a handoff pattern before adopting a maintained agents SDK.

## When to avoid
- You need a supported, production-grade agent framework with maintenance, releases, and guarantees.
- You would deploy Swarm as-is expecting OpenAI support or an actively maintained package.

## Installation and setup
Clone the archived example repository (no maintained PyPI package is claimed here):

```bash
git clone https://github.com/openai/swarm
```

## Configuration and usage
Study/run the examples with an OpenAI API key in the environment; for production, port the handoff idea to the maintained OpenAI Agents SDK.

```text
OPENAI_API_KEY=...  # run examples from the cloned repo
```

## Limitations and trade-offs
- Archived and experimental: no production support, release discipline, or robustness guarantees. Use the OpenAI Agents SDK for real systems.

## Security and trust
- Runs locally.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | openai/swarm is licensed under MIT and its README describes Swarm as experimenta | Official primary source | 2026-12-11 |
| `ev-002` | OpenAI Swarm README presents agents with instructions/tools and handoffs between | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
