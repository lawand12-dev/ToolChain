---
schema_version: "2.0.0"
id: tech:cloudflare-sandbox
record_revision: 2
kind: library
name: Cloudflare Sandbox SDK
aliases: []
summary: "TypeScript SDK for running sandboxed code environments on Cloudflare, used from Workers to execute agent-generated code in containers."
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags: [open-source, typescript, sandbox, serverless, edge-compatible, api-first]
maintainer:
  name: Cloudflare
  type: company
  url: https://www.cloudflare.com
external_ids:
  github_repo: cloudflare/sandbox-sdk
  npm_package: "@cloudflare/sandbox"
links:
  official_site: https://sandbox.cloudflare.com
  documentation: https://developers.cloudflare.com/sandbox/
  repository: https://github.com/cloudflare/sandbox-sdk
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 SDK code; the Cloudflare services it runs on follow your Cloudflare plan and usage pricing."
  status: verified
platforms: [cloud, edge]
languages: ["TypeScript"]
software_status:
  state: active
  replaced_by: null
  note: "Cloudflare sandbox SDK running on Workers/container infrastructure; exact service pricing and limits were not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "1.0.3"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2025-06-23"
    - major: '1'
      status: current
      released_at: "2026-09-30"
fit:
  use_when:
  - statement: Your TypeScript/Worker application must run agent-generated or untrusted code in isolated sandbox environments.
    evidence_ids: ["ev-002"]
  - statement: You want SDK-driven sandbox lifecycle on Cloudflare instead of operating your own sandbox fleet.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Your stack cannot deploy to Cloudflare Workers or needs a fully self-hosted sandbox runtime.
    evidence_ids: ["ev-002"]
  - statement: Your need is an interactive cloud IDE workspace rather than programmatic code execution.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Edge-hosted sandboxes remove fleet operations, at the cost of Workers/container platform constraints and Cloudflare usage pricing.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:e2b
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both run agent code in managed sandboxes; Cloudflare Sandbox SDK is Worker/TypeScript-native on Cloudflare, E2B is a standalone sandbox service.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:cloudflare-workers
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Sandbox SDK code runs in Cloudflare Workers sandboxes/containers on the same platform.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:daytona"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Cloudflare Sandbox SDK and Daytona both run AI-generated code in isolated sandboxes; the SDK runs Worker-based sandboxes on Cloudflare while Daytona is a standalone sandbox platform with its own SDKs."
  status: "conditional"
  evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [cloudflare_api_token, outbound_https]
  trust_notes: "Sandboxes execute untrusted code near your account credentials; keep secrets out of sandboxes, scope tokens, set timeouts, and export artifacts before teardown."
evidence:
- id: ev-001
  claim: cloudflare/sandbox-sdk packages/sandbox LICENSE is Apache-2.0 and the repository provides the Cloudflare Sandbox SDK.
  source_url: https://github.com/cloudflare/sandbox-sdk/blob/main/packages/sandbox/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Cloudflare Sandbox documentation describes running sandboxed code environments on Cloudflare from Workers.
  source_url: https://developers.cloudflare.com/sandbox/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official cloudflare/sandbox-sdk release @cloudflare/sandbox@1.0.3 publishes version 1.0.3 of the Cloudflare Sandbox SDK package."
  source_url: "https://github.com/cloudflare/sandbox-sdk/releases/tag/@cloudflare/sandbox@1.0.3"
  source_tier: "tier1_official_primary"
  version_scope: "1.0.3"
  observed_at: "2026-12-15"
- id: ev-004
  claim: "Official pricing page states: Cloudflare Sandbox SDK is Apache License 2.0 per official repository; running sandboxes on Cloudflare Workers/edge is billed Cloudflare usage separately. (accessed 2026-12-12)."
  source_url: https://github.com/cloudflare/sandbox-sdk
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: "ev-005"
  claim: "Official Daytona site describes Daytona as secure infrastructure for running AI-generated code, with sandbox creation from code and isolated execution environments."
  source_url: "https://www.daytona.io/"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Additional plan, pricing, and limit details were not pinned here.
spec:
  package_ecosystem: npm
  package_name: '@cloudflare/sandbox'
  install_command: npm install @cloudflare/sandbox
  module_formats: [esm]
  runtime_requirements: Cloudflare Workers with Sandbox binding/container support
  typescript_types: bundled
---

# Cloudflare Sandbox SDK

## Overview
The Cloudflare Sandbox SDK (@cloudflare/sandbox) lets TypeScript Worker applications create and control sandboxed code environments running on Cloudflare. Agents and developer tools use it to execute generated or untrusted code with a programmatic lifecycle instead of running that code in-process.

This record pins Cloudflare's SDK and its Workers-hosted sandbox service. The SDK code is Apache-2.0; running sandboxes consumes Cloudflare platform services under your account.

## When to use
- Your TypeScript/Worker application must run agent-generated or untrusted code in isolated sandbox environments.
- You want SDK-driven sandbox lifecycle on Cloudflare instead of operating your own sandbox fleet.

## When to avoid
- Your stack cannot deploy to Cloudflare Workers or needs a fully self-hosted sandbox runtime.
- Your need is an interactive cloud IDE workspace rather than programmatic code execution.

## Installation and setup
Install the SDK in your Worker project and configure the sandbox binding per the official docs:

```bash
npm install @cloudflare/sandbox
```

## Configuration and usage
Obtain a sandbox instance from your Worker environment and run commands inside it, with timeouts and no production secrets inside:

```text
getSandbox(env.Sandbox, "instance-1")  # then exec commands per official docs
```

## Limitations and trade-offs
- Requires the Cloudflare Workers/container platform; a local-only or other-cloud sandbox needs a different runtime.
- Hosted sandbox pricing, limits, and regions were not pinned here.

## Security and trust
- Sandboxes execute untrusted code near your account credentials; keep secrets out of sandboxes, scope tokens, set timeouts, and export artifacts before teardown.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | cloudflare/sandbox-sdk packages/sandbox LICENSE is Apache-2.0 and the re | Official primary source | 2026-12-11 |
| `ev-002` | Official Cloudflare Sandbox documentation describes running sandboxed co | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
