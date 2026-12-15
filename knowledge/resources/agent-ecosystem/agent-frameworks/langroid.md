---
schema_version: "2.0.0"
id: tech:langroid
record_revision: 2
kind: framework
name: Langroid
aliases: []
summary: Python framework for programming LLM-based agents as cooperating agents with tools, retrieval, and task-level control using plain Python code.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- python
- agent-framework
- multi-agent
- rag
- llm-sdk
maintainer:
  name: Langroid contributors
  type: community
  url: https://github.com/langroid/langroid
external_ids:
  github_repo: langroid/langroid
  pypi_package: langroid
links:
  official_site: https://langroid.github.io/langroid/
  documentation: https://langroid.github.io/langroid/getting-started/
  repository: https://github.com/langroid/langroid
  changelog: https://github.com/langroid/langroid/releases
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
  latest_stable: "0.71.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-07-14"
fit:
  use_when:
  - statement: You build Python multi-agent systems and want agent-to-agent task delegation expressed in ordinary Python.
    evidence_ids:
    - ev-002
  - statement: You need retrieval/tools integrated in a programmable agent framework rather than a fixed orchestration UI.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a TypeScript-first agent framework or a fully hosted/managed agent platform.
    evidence_ids:
    - ev-002
  - statement: You only need a single structured LLM call with no agent delegation.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Plain-Python multi-agent programming is flexible but leaves deployment, persistence, and supervision design to you.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:langgraph
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both program Python agents; Langroid uses cooperating agents/tasks, LangGraph uses explicit state graphs.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: tech:autogen
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both support multi-agent Python systems; Langroid emphasizes typed agents/tasks, AutoGen emphasizes conversational agent teams.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:python"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "Langroid requires Python 3.11+."
  status: "verified"
  evidence_ids: ["ev-004"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - llm_provider_api_keys
  - optional_vector_store_credentials
  trust_notes: Runs locally.
evidence:
- id: ev-001
  claim: langroid/langroid is licensed under MIT and provides the Langroid Python framework for LLM agents.
  source_url: https://github.com/langroid/langroid/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Langroid docs describe programming LLM agents and multi-agent systems with tools and retrieval in Python.
  source_url: https://langroid.github.io/langroid/getting-started/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official langroid/langroid release 0.71.1 confirms latest stable version 0.71.1."
  source_url: "https://github.com/langroid/langroid/releases/tag/0.71.1"
  source_tier: "tier1_official_primary"
  version_scope: "0.71.1"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official Langroid README installation section states Langroid requires Python 3.11+ and recommends a virtual environment before pip install."
  source_url: "https://github.com/langroid/langroid/blob/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns: []
spec:
  domain: multi_agent_framework
  primary_languages:
  - Python
  rendering_or_execution_model: In-process Python agents cooperating through tasks, tools, and retrieval
  install_command: pip install langroid
  routing_model: null
  deployment_targets:
  - in_process
  - python_service
  built_in_capabilities:
  - multi_agent
  - tools
  - rag
  starter_cli: null
---

# Langroid

## Overview
Langroid is a Python framework for programming LLM-based agents as cooperating entities. Agents can use tools and retrieval and delegate tasks to other agents, keeping multi-agent workflows expressed in regular Python code.

## When to use
- You build Python multi-agent systems and want agent-to-agent task delegation expressed in ordinary Python.
- You need retrieval/tools integrated in a programmable agent framework rather than a fixed orchestration UI.

## When to avoid
- You need a TypeScript-first agent framework or a fully hosted/managed agent platform.
- You only need a single structured LLM call with no agent delegation.

## Installation and setup
```bash
pip install langroid
```

## Configuration and usage
Define agents with LLMs, tools, and retrieval, then coordinate them through tasks in Python; keep provider keys in environment variables.

```text
pip install langroid  # see official getting-started guide for current API
```

## Limitations and trade-offs
- As a library it provides no hosted runtime; you must build deployment, persistence, retries, and observability around it.

## Security and trust
- Runs locally.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | langroid/langroid is licensed under MIT and provides the Langroid Python framewo | Official primary source | 2026-12-11 |
| `ev-002` | Official Langroid docs describe programming LLM agents and multi-agent systems w | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
