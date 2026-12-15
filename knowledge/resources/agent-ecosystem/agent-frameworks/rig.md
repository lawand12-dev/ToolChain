---
schema_version: "2.0.0"
id: tech:rig
record_revision: 2
kind: framework
name: Rig (Rust)
aliases: []
summary: "Open-source Rust framework for building LLM applications and agents with providers, tools, RAG, and streaming in typed Rust code."
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags: [open-source, rust, agent-framework, llm-sdk, typed]
maintainer:
  name: 0xPlaygrounds
  type: company
  url: https://github.com/0xPlaygrounds
external_ids:
  github_repo: 0xPlaygrounds/rig
  crates_crate: rig-core
links:
  official_site: https://rig.rs
  documentation: https://rig.rs/docs
  repository: https://github.com/0xPlaygrounds/rig
  changelog: https://github.com/0xPlaygrounds/rig/releases
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "MIT-licensed open-source framework is free to run with your own LLM provider keys."
  status: verified
platforms: [linux, macos, windows]
languages: ["Rust"]
software_status:
  state: active
  replaced_by: null
  note: "Rust LLM/agent framework from 0xPlaygrounds; exact latest version was not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.47.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2024-05-29"
fit:
  use_when:
  - statement: You are building LLM-backed agents or RAG applications and want a typed Rust framework instead of a Python or TypeScript service.
    evidence_ids: ["ev-002"]
  - statement: You need provider abstractions, tool calling, embeddings, or streaming inside a Rust binary.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Your team works in Python or TypeScript and cannot adopt a Rust agent service boundary.
    evidence_ids: ["ev-002"]
  - statement: You need a ready-made autonomous persona agent runtime rather than framework primitives you compose.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Rust typing and native deployment suit production services, at the cost of Rust compile times and a smaller plugin ecosystem.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:openai-agents-sdk
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both build tool-using LLM agents; Rig provides typed Rust primitives, the OpenAI Agents SDK provides a Python agent loop.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:rust"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "Rig is a Rust framework for building LLM-powered applications."
  status: "verified"
  evidence_ids: ["ev-001"]
- target_id: "tech:langchain"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are frameworks for building LLM applications with tools and RAG; Rig is Rust-native."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [llm_provider_api_keys, outbound_https]
  trust_notes: "Rust agents act with your provider keys; scope credentials, validate tool inputs in code, and review agent actions before production use."
evidence:
- id: ev-001
  claim: 0xPlaygrounds/rig is licensed under MIT and provides the Rig Rust framework for LLM applications.
  source_url: https://github.com/0xPlaygrounds/rig/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Rig documentation describes building LLM agents, tools, and RAG pipelines in Rust over multiple providers.
  source_url: https://rig.rs
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official 0xPlaygrounds/rig release v0.47.2 publishes Rig version 0.47.2."
  source_url: "https://github.com/0xPlaygrounds/rig/releases/tag/v0.47.2"
  source_tier: "tier1_official_primary"
  version_scope: "0.47.2"
  observed_at: "2026-12-15"
unknowns:
- Additional plan, pricing, and limit details were not pinned here.
spec:
  domain: llm_agent_framework
  primary_languages: [Rust]
  rendering_or_execution_model: Typed LLM agents and RAG pipelines executed in Rust
  install_command: cargo add rig-core
  routing_model: null
  deployment_targets: [local, cloud]
  built_in_capabilities: [tool_use, rag, streaming]
  starter_cli: null
---

# Rig (Rust)

## Overview
Rig is an open-source Rust framework for building LLM-powered applications and agents. Applications compose provider clients, prompts, tools, embeddings/RAG, and streaming responses in typed Rust instead of calling a Python or TypeScript agent service.

This record pins the 0xPlaygrounds/rig framework and its rig-core crate. Hosted LLM inference is billed by your provider separately; Rig is the application framework layer.

## When to use
- You are building LLM-backed agents or RAG applications and want a typed Rust framework instead of a Python or TypeScript service.
- You need provider abstractions, tool calling, embeddings, or streaming inside a Rust binary.

## When to avoid
- Your team works in Python or TypeScript and cannot adopt a Rust agent service boundary.
- You need a ready-made autonomous persona agent runtime rather than framework primitives you compose.

## Installation and setup
Add the Rig core crate to your Rust project with Cargo:

```bash
cargo add rig-core
```

## Configuration and usage
Build a client for your provider, attach a model, tools, or vector store per the official docs, then run the agent or completion in Rust:

```text
// configure a Rig client, agent, and tools per official Rig examples
```

## Limitations and trade-offs
- Rust-native means Rust toolchain, compile times, and hiring surface; scripting-speed iteration is not the goal.
- Pre-1.0-style framework churn is possible in this ecosystem; pin versions and read release notes before upgrading.

## Security and trust
- Rust agents act with your provider keys; scope credentials, validate tool inputs in code, and review agent actions before production use.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | 0xPlaygrounds/rig is licensed under MIT and provides the Rig Rust frame | Official primary source | 2026-12-11 |
| `ev-002` | Official Rig documentation describes building LLM agents, tools, and R | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
