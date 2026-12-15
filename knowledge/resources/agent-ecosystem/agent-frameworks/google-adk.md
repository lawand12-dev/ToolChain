---
schema_version: 2.0.0
id: tech:google-adk
record_revision: 2
kind: framework
name: Google ADK
aliases:
- Agent Development Kit
- adk-python
summary: Apache-2.0 code-first Python toolkit from Google for building, evaluating, and deploying multi-agent AI applications with tools and sessions.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- python
- agent-framework
- multi-agent
- llm-sdk
- workflows
- evaluation
maintainer:
  name: Google
  type: company
  url: https://google.github.io/adk-docs/
external_ids:
  github_repo: google/adk-python
  pypi_package: google-adk
links:
  official_site: https://google.github.io/adk-docs/
  documentation: https://adk.dev/
  repository: https://github.com/google/adk-python
  changelog: https://github.com/google/adk-python/releases
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: Apache-2.0 toolkit is free to self-host; Google Cloud/model usage for deployed agents is billed separately by the chosen services.
  status: verified
  evidence_ids: ["ev-001"]
platforms:
- linux
- macos
- windows
- cloud
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: Open-source code-first toolkit for building, evaluating, and deploying sophisticated AI agents.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "2.16.1"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2026-05-19"}]
fit:
  use_when:
  - statement: You are building Python agents and want Google's ADK structure for agents, sessions, tools, evaluation, and deployment.
    evidence_ids: ["ev-002"]
  - statement: You need to evaluate agents systematically as part of building multi-agent applications.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a TypeScript-first stack (consider Mastra) or a JVM library (consider LangChain4j).
    evidence_ids: ["ev-002"]
  - statement: You only need a single provider SDK call without agent sessions, tools, or evaluation tooling.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: ADK concepts (sessions, callbacks, runners) must be learned upfront even for small agents.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:langgraph
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Google ADK is a code-first multi-agent toolkit; LangGraph focuses on explicit stateful cyclic graph orchestration.
  status: verified
  evidence_ids: ["ev-002"]
- target_id: tech:crewai
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both build Python multi-agent systems; ADK adds Google-first evaluation/deployment integration.
  status: verified
  evidence_ids: ["ev-002"]
- target_id: tech:openai-agents-sdk
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: ADK is Google's agent toolkit; the OpenAI Agents SDK is OpenAI's provider-first agent framework.
  status: verified
  evidence_ids: ["ev-002"]
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required: ["llm_provider_api_keys", "google_cloud_credentials_if_deployed"]
  trust_notes: Tools and callbacks execute with your process privileges; scope cloud credentials and sandbox untrusted tool code.
evidence:
- id: ev-001
  claim: google/adk-python is an Apache-2.0 open-source code-first Python toolkit for building, evaluating, and deploying AI agents.
  source_url: https://github.com/google/adk-python
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official ADK documentation at google.github.io/adk-docs covers building, evaluating, and deploying agents with the toolkit.
  source_url: https://google.github.io/adk-docs/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official google/adk-python release v2.16.1 publishes Google ADK for Python version 2.16.1."
  source_url: "https://github.com/google/adk-python/releases/tag/v2.16.1"
  source_tier: "tier1_official_primary"
  version_scope: "2.16.1"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official google/adk-python releases page publishes the Google ADK release history used for tracked majors."
  source_url: "https://github.com/google/adk-python/releases"
  source_tier: "tier1_official_primary"
  version_scope: "2.x"
  observed_at: "2026-12-15"
unknowns:
- Exact latest stable google-adk version was not pinned during this verification; check PyPI or GitHub releases before pinning.
- Google Cloud deployment costs and model pricing depend on chosen services and were not verified here.
spec:
  domain: python_agent_development_kit
  primary_languages: ["Python"]
  rendering_or_execution_model: Code-first Python agents with sessions, tools, callbacks, evaluation, and deployment adapters
  install_command: pip install google-adk
  routing_model: null
  deployment_targets: ["python_service", "cloud", "google_cloud"]
  built_in_capabilities: ["agents", "multi_agent_systems", "tools", "sessions", "evaluation"]
  starter_cli: adk
---

# Google ADK

## Overview
Google ADK (Agent Development Kit) is Google's open-source, code-first Python toolkit for building, evaluating, and deploying sophisticated AI agents. It applies software-development structure — agents, sessions, tools, callbacks, and evaluation — to multi-agent applications instead of leaving orchestration entirely to prompts.

## When to use
- Python teams building multi-agent applications who want Google's structured agent/session/evaluation model.
- Teams that need repeatable agent evaluation alongside the agent code itself.

## When to avoid
- TypeScript- or JVM-first teams that would adopt Python only for the agent layer.
- Minimal single-call LLM use cases with no tools, sessions, or multi-agent needs.

## Installation and setup
Install the toolkit from PyPI:

```bash
pip install google-adk
```

## Configuration and usage
Use the `adk` CLI to create and run agents during development, and wire model/cloud credentials through environment variables or Google Cloud credentials when deploying. Keep tool callbacks least-privilege and evaluate agents before production rollout.

```text
adk create my_agent
adk run my_agent
adk web
```

## Limitations and trade-offs
- You adopt ADK's session/runner/callback model even for agents that could be a simple function loop.
- Deployed-agent costs depend on the Google Cloud/model services you choose, not the Apache-2.0 toolkit.

## Security and trust
- Agent tools run with your privileges; sandbox untrusted code and review tool callbacks.
- Scope Google Cloud and model API credentials narrowly; never commit them.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check PyPI (`google-adk`) or GitHub releases for the current exact release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 google/adk-python toolkit repository | GitHub google/adk-python | 2026-12-11 |
| `ev-002` | Official ADK docs for building/evaluating/deploying agents | google.github.io/adk-docs | 2026-12-11 |

**Unknowns:** Exact latest stable version and Google Cloud deployment pricing were not pinned here.
