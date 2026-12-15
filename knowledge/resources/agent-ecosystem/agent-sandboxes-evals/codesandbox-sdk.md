---
schema_version: "2.0.0"
id: tech:codesandbox-sdk
record_revision: 2
kind: cloud_service
name: CodeSandbox SDK
aliases:
- '@codesandbox/sdk'
summary: CodeSandbox SDK for programmatically creating and controlling cloud development sandboxes from TypeScript, used to run agent-generated code remotely.
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags:
- sandbox
- managed-saas
- api-first
- typescript
- containers
maintainer:
  name: CodeSandbox
  type: company
  url: https://codesandbox.io
external_ids:
  npm_package: '@codesandbox/sdk'
links:
  official_site: https://codesandbox.io
  documentation: https://codesandbox.io/docs/sdk
  repository: https://github.com/codesandbox/codesandbox-sdk
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: "usage_based"
  summary: "MIT SDK in record programs CodeSandbox sandboxes; underlying cloud sandboxes are billed via CodeSandbox paid workspace/VM unit pricing on official pricing page (SDK code vs sandbox usage ambiguity)."
  status: verified
  tiers:
    - name: Build
      price_usd_month: 0
      summary: Free to learn and experiment; $0.
    - name: Scale
      price_usd_month: 170
      summary: From $170 per month per workspace, pay as you go with a monthly subscription; VM credits priced at $0.15 per hour.
    - name: Enterprise
      price_usd_month: null
      summary: Custom deployment; contact sales for pricing.
platforms:
- cloud
languages:
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: Cloud sandbox SDK/service from CodeSandbox; exact service licensing/pricing not pinned here.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: 2.4.2
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: Your agents execute generated code in remote cloud sandboxes created programmatically from TypeScript.
    evidence_ids:
    - ev-002
  - statement: You need SDK-driven sandbox lifecycle (create, run files/commands, tear down) without operating sandbox infrastructure.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need to self-host sandbox infrastructure; CodeSandbox SDK targets CodeSandbox's cloud service.
    evidence_ids:
    - ev-002
  - statement: Your stack is Python-only and cannot call the TypeScript SDK or its HTTP API.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Cloud-service pricing, limits, and availability are vendor-controlled and were not pinned here.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:e2b
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both offer cloud sandboxes for agent code; CodeSandbox SDK is TypeScript/cloud-IDE oriented, E2B focuses on code-interpreter sandboxes.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: tech:daytona
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide agent-code sandboxes via SDKs; Daytona emphasizes full dev environments, CodeSandbox emphasizes cloud IDE sandboxes.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:stackblitz"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "CodeSandbox SDK and StackBlitz both provide cloud development environments for running code remotely."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - codesandbox_api_key
  - outbound_https
  trust_notes: Never place long-lived production secrets in sandboxes running untrusted code; scope API keys, set timeouts, and export artifacts before teardown.
evidence:
- id: ev-001
  claim: Official CodeSandbox SDK documentation describes using @codesandbox/sdk to create and control cloud sandboxes programmatically.
  source_url: https://codesandbox.io/docs/sdk
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: CodeSandbox official site describes cloud sandboxes/development environments used to run code remotely for agents and developers.
  source_url: https://codesandbox.io
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official codesandbox-sdk package.json declares @codesandbox/sdk version 2.4.2 under the MIT license."
  source_url: "https://github.com/codesandbox/codesandbox-sdk/blob/main/package.json"
  source_tier: "tier1_official_primary"
  version_scope: "2.4.2"
  observed_at: "2026-12-15"
- id: ev-004
  claim: "Official pricing page states: MIT SDK in record programs CodeSandbox sandboxes; underlying cloud sandboxes are billed via CodeSandbox paid workspace/VM unit pricing on official pricing page (SDK code vs sandbox usage ambiguity). (accessed 2026-12-12)."
  source_url: https://codesandbox.io/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact CodeSandbox SDK pricing, sandbox limits, and regions were not pinned here.
- Service/SDK license terms for the hosted offering were not verified from a LICENSE file; recorded as unknown.
spec:
  service_model: paas
  self_hostable: false
  api_styles:
  - typescript_sdk
  - rest_http
  auth_methods:
  - api_key
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# CodeSandbox SDK

## Overview
The CodeSandbox SDK (@codesandbox/sdk) lets TypeScript programs create and control CodeSandbox cloud sandboxes programmatically. Agent systems use it to run generated code and previews in remote cloud development environments instead of on a developer machine.

## When to use
- Your agents execute generated code in remote cloud sandboxes created programmatically from TypeScript.
- You need SDK-driven sandbox lifecycle (create, run files/commands, tear down) without operating sandbox infrastructure.

## When to avoid
- You need to self-host sandbox infrastructure; CodeSandbox SDK targets CodeSandbox's cloud service.
- Your stack is Python-only and cannot call the TypeScript SDK or its HTTP API.

## Installation and setup
```bash
npm install @codesandbox/sdk
```

## Configuration and usage
Create a sandbox via the SDK with an API key from environment config, run files/commands inside it, then tear it down. See official SDK docs for the current API surface.

```text
npm install @codesandbox/sdk  # authenticate with a CodeSandbox API key from env
```

## Limitations and trade-offs
- Vendor-hosted service: pricing, limits, and regions were not pinned here, and self-hosting is not claimed.

## Security and trust
- Never place long-lived production secrets in sandboxes running untrusted code; scope API keys, set timeouts, and export artifacts before teardown.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official CodeSandbox SDK documentation describes using @codesandbox/sdk to creat | Official primary source | 2026-12-11 |
| `ev-002` | CodeSandbox official site describes cloud sandboxes/development environments use | Official docs/site | 2026-12-11 |

**Unknowns:** Exact CodeSandbox SDK pricing, sandbox limits, and regions were not pinned here.
