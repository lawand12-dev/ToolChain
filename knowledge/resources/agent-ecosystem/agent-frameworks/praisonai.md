---
schema_version: "2.0.0"
id: tech:praisonai
record_revision: 2
kind: framework
name: PraisonAI
aliases: []
summary: Python multi-agent framework and CLI for defining cooperating AI agents with goals and tasks, with support for multiple LLM providers and tool use.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- python
- agent-framework
- multi-agent
- cli-first
- llm-sdk
maintainer:
  name: PraisonAI
  type: company
  url: https://praison.ai
external_ids:
  github_repo: "MervinPraison/PraisonAI"
  pypi_package: praisonai
links:
  official_site: https://praison.ai
  documentation: https://docs.praison.ai
  repository: "https://github.com/MervinPraison/PraisonAI"
  changelog: https://github.com/PraisonAI/PraisonAI/releases
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source framework/CLI; hosted or enterprise offerings, if any, are separate.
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
  latest_stable: "4.9.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2024-03-23"
    - major: '1'
      status: unknown
      released_at: "2024-10-31"
    - major: '2'
      status: unknown
      released_at: "2024-12-24"
    - major: '3'
      status: unknown
      released_at: "2025-12-31"
    - major: '4'
      status: current
      released_at: "2026-01-30"
fit:
  use_when:
  - statement: You want to prototype Python multi-agent workflows quickly from agent/task definitions or a CLI.
    evidence_ids:
    - ev-002
  - statement: You need multiple LLM providers behind one multi-agent programming model.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a TypeScript-first or fully managed production agent platform with hosted operations.
    evidence_ids:
    - ev-002
  - statement: You only need one typed LLM call and no multi-agent delegation.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Rapid agent/task definition speeds prototyping, but production supervision, persistence, and evals remain your responsibility.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:crewai
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both define Python multi-agent crews/tasks; PraisonAI also ships a CLI-first workflow.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: tech:autogen
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both build multi-agent Python systems; PraisonAI centers agents/tasks definitions, AutoGen centers conversational agent teams.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:langchain"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "PraisonAI and LangChain both build LLM applications with tool-aware workflows; PraisonAI focuses on multi-agent setups."
  status: "conditional"
  evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - llm_provider_api_keys
  trust_notes: Runs locally.
evidence:
- id: ev-001
  claim: PraisonAI/PraisonAI is licensed under MIT and provides the PraisonAI multi-agent framework and CLI.
  source_url: https://github.com/PraisonAI/PraisonAI/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official PraisonAI docs describe defining multi-agent systems with agents, tasks, tools, and multiple LLM providers.
  source_url: https://docs.praison.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official mervinpraison/PraisonAI release v4.9.0 confirms latest stable version 4.9.0."
  source_url: "https://github.com/mervinpraison/PraisonAI/releases/tag/v4.9.0"
  source_tier: "tier1_official_primary"
  version_scope: "4.9.0"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official mervinpraison/PraisonAI releases page publishes the PraisonAI release history used for tracked majors."
  source_url: "https://github.com/mervinpraison/PraisonAI/releases"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official LangChain site presents LangChain as a platform for building LLM-powered applications and agents."
  source_url: "https://www.langchain.com/"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Hosted/enterprise PraisonAI pricing was not pinned here.
spec:
  domain: multi_agent_framework
  primary_languages:
  - Python
  rendering_or_execution_model: In-process Python multi-agent execution from agent/task definitions with tool use
  install_command: pip install praisonai
  routing_model: null
  deployment_targets:
  - in_process
  - cli
  - python_service
  built_in_capabilities:
  - multi_agent
  - tools
  - cli
  starter_cli: praisonai
---

# PraisonAI

## Overview
PraisonAI is a Python multi-agent framework and CLI for defining cooperating agents with roles, goals, tools, and tasks. It supports multiple LLM providers and is aimed at quickly assembling and running multi-agent workflows.

## When to use
- You want to prototype Python multi-agent workflows quickly from agent/task definitions or a CLI.
- You need multiple LLM providers behind one multi-agent programming model.

## When to avoid
- You need a TypeScript-first or fully managed production agent platform with hosted operations.
- You only need one typed LLM call and no multi-agent delegation.

## Installation and setup
```bash
pip install praisonai
```

## Configuration and usage
Define agents and tasks (in code or YAML CLI mode per official docs) and run the crew; keep provider keys in environment variables.

```text
pip install praisonai
praisonai --help  # see docs.praison.ai for current CLI
```

## Limitations and trade-offs
- Fast prototyping does not remove production concerns: add your own persistence, retries, evals, and cost controls.

## Security and trust
- Runs locally.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PraisonAI/PraisonAI is licensed under MIT and provides the PraisonAI multi-agent | Official primary source | 2026-12-11 |
| `ev-002` | Official PraisonAI docs describe defining multi-agent systems with agents, tasks | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
