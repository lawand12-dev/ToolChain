---
schema_version: "2.0.0"
id: tech:eino
record_revision: 2
kind: framework
name: Eino (CloudWeGo)
aliases:
- cloudwego/eino
summary: Go LLM application development framework from CloudWeGo Eino for building agents and workflows with models, tools, and streaming.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- go
- agent-framework
- llm-sdk
maintainer:
  name: CloudWeGo
  type: community
  url: https://github.com/cloudwego
external_ids:
  github_repo: cloudwego/eino
links:
  official_site: null
  documentation: https://www.cloudwego.io/docs/eino/getting-started/overview/
  repository: https://github.com/cloudwego/eino
  changelog: https://github.com/cloudwego/eino/releases
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 licensed open-source framework is free to run locally with your own LLM provider keys.
  status: verified
platforms:
- linux
- macos
- windows
languages:
- Go
software_status:
  state: active
  replaced_by: null
  note: Go LLM agent and workflow framework from the CloudWeGo project; exact latest version was not pinned here.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.9.23"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2024-12-13"
fit:
  use_when:
  - statement: Your Go team is building LLM agents or workflows and wants composable model, tool, and retrieval components.
    evidence_ids:
    - ev-002
  - statement: You need streaming, orchestration, or multi-step agent graphs inside a Go service.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your application stack is Python or JavaScript first, where Eino's Go runtime adds a service boundary.
    evidence_ids:
    - ev-002
  - statement: You only need a hosted agent service rather than a library to embed in your own Go program.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: A Go-native component graph fits Go services well, but its abstractions must be learned separately from Python agent stacks.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:langchain
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are LLM application frameworks; Eino is Go-native from CloudWeGo, LangChain is Python and JavaScript centred.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:go"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "Eino is a Golang LLM framework and lists Go 1.18 and above as a dependency."
  status: "verified"
  evidence_ids: ["ev-004"]
- target_id: "tech:ollama"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Eino defines component abstractions with official Ollama implementations in its ecosystem."
  status: "verified"
  evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - llm_provider_api_keys
  trust_notes: Run Eino applications with provider keys in environment config, validate tool inputs, and sandbox any tool that executes code or touches files.
evidence:
- id: ev-001
  claim: cloudwego/eino is licensed under Apache-2.0 and provides the Eino Go framework for LLM applications.
  source_url: https://github.com/cloudwego/eino/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official CloudWeGo Eino documentation describes a Go framework for building LLM applications with components and orchestration.
  source_url: https://www.cloudwego.io/docs/eino/getting-started/overview/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official cloudwego/eino release v0.9.23 confirms latest stable version 0.9.23."
  source_url: "https://github.com/cloudwego/eino/releases/tag/v0.9.23"
  source_tier: "tier1_official_primary"
  version_scope: "0.9.23"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official Eino repository README describes Eino as an LLM application development framework in Golang and lists Go 1.18 and above under Dependencies."
  source_url: "https://github.com/cloudwego/eino"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official Eino repository README states Eino components have official implementations for OpenAI, Claude, Gemini, Ark, Ollama, Elasticsearch, and more."
  source_url: "https://github.com/cloudwego/eino"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Hosted or commercial CloudWeGo offerings and their pricing were not pinned here.
spec:
  domain: llm_agent_framework
  primary_languages:
  - Go
  rendering_or_execution_model: Component-based agent and workflow graphs executed in Go
  install_command: go get github.com/cloudwego/eino
  routing_model: null
  deployment_targets:
  - local
  built_in_capabilities:
  - agent_orchestration
  - tool_use
  - streaming
  - component_composition
  starter_cli: null
---

# Eino (CloudWeGo)

## Overview
Eino is CloudWeGo's Go framework for LLM application development. It provides composable components for models, tools, retrieval, and agent or workflow orchestration, so Go services can build multi-step LLM features with streaming and typed interfaces.

Eino is a library for your Go programs, not a hosted agent service.

## When to use
- Your Go team is building LLM agents or workflows and wants composable model, tool, and retrieval components.
- You need streaming, orchestration, or multi-step agent graphs inside a Go service.

## When to avoid
- Your application stack is Python or JavaScript first, where Eino's Go runtime adds a service boundary.
- You only need a hosted agent service rather than a library to embed in your own Go program.

## Installation and setup
Add the Eino module to your Go project:

```bash
go get github.com/cloudwego/eino
```

## Configuration and usage
Compose model, tool, and agent components in Go following the official examples, with provider keys kept in environment configuration:

```go
import "github.com/cloudwego/eino"  // compose components per the official docs
```

## Limitations and trade-offs
- Go-only runtime: non-Go teams must operate a separate service or choose a stack-native framework.
- Component-graph abstractions add upfront learning before simpler single-call LLM code pays off.

## Security and trust
- Run Eino applications with provider keys in environment config, validate tool inputs, and sandbox any tool that executes code or touches files.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | cloudwego/eino is licensed under Apache-2.0 and provides the Eino Go fra | Official primary source | 2026-12-11 |
| `ev-002` | Official CloudWeGo Eino documentation describes a Go framework for build | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the repository releases.
