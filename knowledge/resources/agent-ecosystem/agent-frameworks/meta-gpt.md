---
schema_version: "2.0.0"
id: tech:meta-gpt
record_revision: 2
kind: framework
name: MetaGPT
aliases:
- FoundationAgents/MetaGPT
summary: Multi-agent framework that assigns LLM roles in a software-company workflow to turn natural-language requirements into documents, designs, and code.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- python
- agent-framework
- multi-agent
- llm-sdk
maintainer:
  name: MetaGPT contributors
  type: community
  url: https://github.com/FoundationAgents/MetaGPT
external_ids:
  github_repo: FoundationAgents/MetaGPT
  pypi_package: metagpt
links:
  official_site: null
  documentation: https://docs.deepwisdom.ai
  repository: https://github.com/FoundationAgents/MetaGPT
  changelog: https://github.com/FoundationAgents/MetaGPT/releases
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source framework is free to run locally with your own LLM provider keys.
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
  note: Python multi-agent framework originally by DeepWisdom contributors; exact latest version was not pinned here.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.8.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-07-13"
fit:
  use_when:
  - statement: You want several role-specialized LLM agents to cooperate through a structured software-development workflow from a requirement prompt.
    evidence_ids:
    - ev-002
  - statement: You need generated intermediate artifacts such as product documents or API designs alongside the final code.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a lightweight single-agent tool loop with strict step-by-step control in code.
    evidence_ids:
    - ev-002
  - statement: You cannot accept multi-agent LLM costs and variance for deliverables that a deterministic pipeline could produce.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Role pipelines improve structure at the cost of more model calls and more moving parts to debug.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:crewai
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both coordinate multiple LLM agents; MetaGPT uses an SOP-style software-company pipeline, CrewAI uses crew and task abstractions.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:python"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "MetaGPT requires Python >=3.9 and <3.12 per the official README installation section."
  status: "verified"
  evidence_ids: ["ev-004"]
- target_id: "tech:openai-api"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "MetaGPT is configured for the OpenAI LLM with api_type openai and the api.openai.com base URL per its example config."
  status: "verified"
  evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - llm_provider_api_keys
  - workspace_filesystem
  trust_notes: Generated code and documents need human review before use; keep provider keys in environment config and run generated code sandboxed.
evidence:
- id: ev-001
  claim: FoundationAgents/MetaGPT is licensed under MIT and provides the MetaGPT multi-agent framework.
  source_url: https://github.com/FoundationAgents/MetaGPT/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official MetaGPT repository describes a multi-agent framework that assigns roles to produce software-company style deliverables.
  source_url: https://github.com/FoundationAgents/MetaGPT
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official FoundationAgents/MetaGPT release v0.8.2 confirms latest stable version 0.8.2."
  source_url: "https://github.com/FoundationAgents/MetaGPT/releases/tag/v0.8.2"
  source_tier: "tier1_official_primary"
  version_scope: "0.8.2"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official MetaGPT README installation requires Python 3.9 or later but less than 3.12."
  source_url: "https://github.com/FoundationAgents/MetaGPT/blob/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: "current"
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official MetaGPT README example config sets llm api_type openai with base_url https://api.openai.com/v1 and model gpt-4-turbo."
  source_url: "https://github.com/FoundationAgents/MetaGPT/blob/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: "current"
  observed_at: "2026-12-15"
unknowns:
- Managed or hosted DeepWisdom services and their pricing were not pinned here.
spec:
  domain: multi_agent_framework
  primary_languages:
  - Python
  rendering_or_execution_model: Role-based multi-agent software-company workflow executed in Python
  install_command: pip install metagpt
  routing_model: null
  deployment_targets:
  - local
  built_in_capabilities:
  - multi_agent_roles
  - document_generation
  - code_generation
  starter_cli: metagpt
---

# MetaGPT

## Overview
MetaGPT is a Python multi-agent framework that models a software company. Role-specialized LLM agents such as product managers, architects, and engineers follow a standard operating procedure that turns a natural-language requirement into structured documents, designs, and code.

## When to use
- You want several role-specialized LLM agents to cooperate through a structured software-development workflow from a requirement prompt.
- You need generated intermediate artifacts such as product documents or API designs alongside the final code.

## When to avoid
- You need a lightweight single-agent tool loop with strict step-by-step control in code.
- You cannot accept multi-agent LLM costs and variance for deliverables that a deterministic pipeline could produce.

## Installation and setup
```bash
pip install metagpt
```

## Configuration and usage
Configure your LLM provider keys in the MetaGPT configuration, then start a role pipeline from a requirement description and inspect each artifact it produces:

```text
metagpt "<requirement description>"  # provider keys come from environment or local config
```

## Limitations and trade-offs
- Multi-agent runs multiply model cost and failure points, so pin versions, review artifacts between roles, and budget retries explicitly.

## Security and trust
- Generated code and documents need human review before use; keep provider keys in environment config and run generated code sandboxed.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | FoundationAgents/MetaGPT is licensed under MIT and provides the MetaGPT multi- | Official primary source | 2026-12-11 |
| `ev-002` | Official MetaGPT repository describes a multi-agent framework that assigns rol | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
