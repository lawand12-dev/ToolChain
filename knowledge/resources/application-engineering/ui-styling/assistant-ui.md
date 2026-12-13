---
schema_version: "2.0.0"
id: "tech:assistant-ui"
record_revision: 2
kind: "library"
name: "assistant-ui"
aliases: []
summary: "Open-source React/TypeScript library for building production-grade AI chat interfaces, distributed as the npm package @assistant-ui/react under MIT."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "react", "typescript", "llm-sdk", "components", "y-combinator"]
maintainer:
  name: "AgentbaseAI Inc. (assistant-ui)"
  type: "company"
  url: "https://www.assistant-ui.com"
external_ids:
  github_repo: "assistant-ui/assistant-ui"
  npm_package: "@assistant-ui/react"
links:
  official_site: "https://www.assistant-ui.com"
  documentation: https://www.assistant-ui.com/docs
  repository: "https://github.com/assistant-ui/assistant-ui"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source React library, free to run in your own app; crash/LLM provider costs are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["browser", "linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "npm registry confirms @assistant-ui/react latest stable 0.15.40 (fetched 2026-12-12)."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.15.40"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2024-05-07"
fit:
  use_when:
    - statement: "You are building a React AI chat interface and want production-grade, composable chat UI primitives instead of hand-rolling streaming/thread UI."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You want an MIT-licensed library that works with major LLM providers (OpenAI, Anthropic, Claude, xAI, ChatGPT, Gemini, Grok per npm keywords)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need a static chat widget or a non-React frontend."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Polished chat UX out of the box, traded against adopting its runtime/store model and React 18/19 peer requirements."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "assistant-ui is a React and TypeScript library distributed as @assistant-ui/react for building AI chat interfaces."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:zustand
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["llm_provider_api_keys_via_backend", "outbound_https"]
  trust_notes: "Runs client-side in React; keep provider API keys server-side and treat streamed/model content as untrusted in your UI."
evidence:
  - id: "ev-001"
    claim: "assistant-ui/assistant-ui LICENSE is MIT (Copyright (c) 2026 AgentbaseAI Inc.), fetched from the repository."
    source_url: "https://raw.githubusercontent.com/assistant-ui/assistant-ui/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "npm registry confirms @assistant-ui/react latest stable 0.15.40, MIT license, React 18/19 peers, described as an open-source TypeScript/React library for AI chat."
    source_url: "https://registry.npmjs.org/@assistant-ui/react/latest"
    source_tier: "tier1_official_primary"
    version_scope: "0.15.40"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator directory page lists assistant-ui in the Winter 2025 batch."
    source_url: "https://www.ycombinator.com/companies/assistant-ui"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:assistant-ui: versions.tracked_majors (source: https://registry.npmjs.org/%40assistant-ui%2Freact).'
    source_url: https://registry.npmjs.org/%40assistant-ui%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:assistant-ui: links.documentation (source: https://www.assistant-ui.com/docs).'
    source_url: https://www.assistant-ui.com/docs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:zod for tech:assistant-ui: npm registry dependencies of @assistant-ui/react@0.15.40: ^4.6.7 (source: https://registry.npmjs.org/%40assistant-ui%2Freact).'
    source_url: https://registry.npmjs.org/%40assistant-ui%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:zustand for tech:assistant-ui: npm registry dependencies of @assistant-ui/react@0.15.40: ^5.1.0 (source: https://registry.npmjs.org/%40assistant-ui%2Freact).'
    source_url: https://registry.npmjs.org/%40assistant-ui%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Hosted assistant-cloud offerings and pricing were not pinned here; this record covers the open-source library."
spec:
  package_ecosystem: "npm"
  package_name: "@assistant-ui/react"
  install_command: "npm install @assistant-ui/react"
  module_formats: ["esm"]
  runtime_requirements: "React 18 or 19"
  tree_shakeable: true
  typescript_types: "bundled"
  zero_dependencies: false
---

# assistant-ui

## Overview
assistant-ui is an open-source React/TypeScript library for building production-grade AI chat experiences. It is distributed as the npm package `@assistant-ui/react` under MIT and provides the composable primitives (threads, streaming messages, tool-call UI) needed for AI chat interfaces in frameworks such as React and Next.js.

## When to use
- You are building a React AI chat interface and want production-grade, composable chat UI primitives instead of hand-rolling streaming/thread UI.
- You want an MIT-licensed library that works with major LLM providers (OpenAI, Anthropic, Claude, xAI, ChatGPT, Gemini, Grok per npm keywords).

## When to avoid
- You only need a static chat widget or a non-React frontend.

## Installation and setup
Install the package (React 18 or 19 required):

```bash
npm install @assistant-ui/react
```

## Configuration and usage
Compose the library's runtime and thread primitives in React, wiring your backend route that streams model responses (keep provider keys server-side):

```tsx
// See https://www.assistant-ui.com for the current runtime/thread composition docs.
```

## Limitations and trade-offs
- Polished chat UX out of the box, traded against adopting its runtime/store model and React peer requirements.
- Pre-1.0 releases (latest pinned here: 0.15.40) may change APIs between minors.

## Security and trust
- Runs client-side in React; keep provider API keys server-side.
- Treat streamed/model-generated content as untrusted in your UI (no raw HTML injection of model output).

## Version notes
npm registry confirms `@assistant-ui/react` latest stable `0.15.40`, fetched 2026-12-12. Pin the version in your lockfile; check the registry before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT LICENSE | github.com/assistant-ui/assistant-ui | 2026-12-12 |
| `ev-002` | npm @assistant-ui/react 0.15.40, MIT, React 18/19 | registry.npmjs.org/@assistant-ui/react/latest | 2026-12-12 |
| `ev-003` | YC Winter 2025 company page | ycombinator.com/companies/assistant-ui | 2026-12-12 |

**Unknowns:** Hosted assistant-cloud offerings and pricing were not pinned here.
