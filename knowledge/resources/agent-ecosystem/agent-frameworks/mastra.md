---
schema_version: 2.0.0
id: tech:mastra
record_revision: 4
kind: framework
name: Mastra
aliases:
  - '@mastra/core'
summary: Apache-2.0 TypeScript framework for building AI agents and applications with workflows, tools, memory, retrieval, and evaluation in one stack.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
  - open-source
  - typescript
  - agent-framework
  - workflows
  - rag
  - llm-sdk
  - extensible
  - multi-agent
  - y-combinator
maintainer:
  name: Mastra (Kepler Software, Inc.)
  type: company
  url: https://mastra.ai
external_ids:
  github_repo: mastra-ai/mastra
  npm_package: mastra
links:
  official_site: https://mastra.ai
  documentation: https://mastra.ai/docs
  repository: https://github.com/mastra-ai/mastra
  changelog: https://github.com/mastra-ai/mastra/releases
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 core framework is free to self-host; optional ee/ enterprise components and hosted services are separate.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
  - cloud
languages:
  - TypeScript
software_status:
  state: active
  replaced_by: null
  note: Core framework is Apache-2.0; LICENSE.md places ee/ directories under a separate Mastra enterprise license.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 1.43.0
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: '2026-01-20'
fit:
  use_when:
    - statement: You are building TypeScript AI agents or applications and want agents, workflows, tools, memory, and retrieval in one framework.
      evidence_ids:
        - ev-002
    - statement: You need a local Studio/dev workflow to inspect, trace, and iterate on agents and workflows during development.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You need a Python-first agent stack or a JVM runtime where this TypeScript framework does not fit your deployment.
      evidence_ids:
        - ev-002
    - statement: You only need a single LLM API call with structured output and no agent or workflow machinery.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: The Apache-2.0 core and the separate ee/ enterprise components must be distinguished before redistributing an extended deployment.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:langgraph
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Mastra is a TypeScript agent/application framework; LangGraph is a Python/TypeScript state-graph orchestration framework.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:crewai
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Both build multi-agent applications, but Mastra targets a modern TypeScript stack while CrewAI targets Python teams.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:openai-agents-sdk
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Both provide typed agent/tool abstractions; Mastra bundles workflows, memory, and Studio around a TypeScript stack.
    status: verified
    evidence_ids:
      - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
    - llm_provider_api_keys
    - optional_model_storage_and_vector_store
  trust_notes: Run agent code and tools with your process privileges; scope provider keys, and sandbox untrusted tool code before execution.
evidence:
  - id: ev-001
    claim: mastra-ai/mastra LICENSE.md places core content under Apache-2.0 and ee/ directories under a separate enterprise license.
    source_url: https://github.com/mastra-ai/mastra/blob/main/LICENSE.md
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-11'
  - id: ev-002
    claim: Official Mastra installation docs create a project with npm create mastra@latest and start the dev server with Mastra Studio.
    source_url: https://mastra.ai/docs/getting-started/installation
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-11'
  - id: ev-003
    claim: Official mastra-ai/mastra tag mastra@1.43.0 marks the current mastra package release.
    source_url: https://github.com/mastra-ai/mastra/releases/tag/mastra%401.43.0
    source_tier: tier1_official_primary
    version_scope: 1.43.0
    observed_at: '2026-12-15'
  - id: ev-004
    claim: Official mastra-ai/mastra tags publish the 1.x mastra package release history used for tracked majors.
    source_url: https://github.com/mastra-ai/mastra/tags
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: '2026-12-15'
  - id: ev-005
    claim: Official Y Combinator directory page lists this company in the Winter 2025 batch (Active).
    source_url: https://www.ycombinator.com/companies/mastra
    source_tier: tier4_community_unverified
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - Exact latest stable Mastra version was not pinned during this verification; check npm or GitHub releases before budgeting an upgrade.
  - Hosted Mastra platform pricing and ee/ enterprise terms are separate from the Apache-2.0 core and were not verified here.
spec:
  domain: typescript_agent_application_framework
  primary_languages:
    - TypeScript
  rendering_or_execution_model: TypeScript agent and workflow runtime with tools, memory, storage adapters, and a local Studio UI
  install_command: npm create mastra@latest
  routing_model: null
  deployment_targets:
    - node_service
    - cloud
  built_in_capabilities:
    - agents
    - workflows
    - tools
    - memory
    - rag
    - evals
  starter_cli: mastra
---

# Mastra

## Overview
Mastra is a TypeScript framework for building AI-powered applications and agents. It combines agents, workflows, tools, memory, retrieval, and evaluation around a modern TypeScript stack, with a local Studio interface for inspecting and iterating on agents while developing.

## When to use
- TypeScript teams building agents and AI features in Node.js or related runtimes.
- Products that need workflows, tools, memory, and retrieval managed in one framework instead of assembled ad hoc.

## When to avoid
- Python- or JVM-only teams that would have to adopt TypeScript solely for the agent layer.
- One-off LLM calls where a provider SDK alone is simpler.

## Installation and setup
Scaffold a project with the official installer, then start the dev server:

```bash
npm create mastra@latest my-mastra-app
cd my-mastra-app
npm run dev
```

## Configuration and usage
Open Mastra Studio at http://localhost:4111 to build, test, and manage agents, workflows, and tools. Configure your model provider in the generated project and keep provider keys in environment variables, not committed source.

```text
Provider: openai / anthropic / google / xai (chosen at scaffold time)
Studio: http://localhost:4111
```

## Limitations and trade-offs
- The core is Apache-2.0, but ee/ directories are under a separate enterprise license; check LICENSE.md before shipping extensions.
- Fast-moving framework: pin versions and re-run evals when upgrading majors.

## Security and trust
- Agent and tool code runs locally with your process privileges; sandbox untrusted generated code.
- Keep LLM provider keys in environment variables and scope any storage/vector-store credentials to least privilege.

## Version notes
`latest_stable` is pinned to 1.43.0 from the official `mastra@1.43.0` tag in the mastra-ai/mastra repository.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 core license with separate ee/ enterprise license | mastra-ai/mastra LICENSE.md | 2026-12-11 |
| `ev-002` | npm create mastra@latest scaffolding and Studio dev server | Mastra official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version, hosted-platform pricing, and ee/ enterprise terms were not pinned here.
