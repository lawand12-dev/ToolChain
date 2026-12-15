---
schema_version: 2.0.0
id: tech:vercel-sandbox
record_revision: 2
kind: cloud_service
name: Vercel Sandbox
aliases: []
summary: Vercel's managed sandbox service and JavaScript/Python SDKs for running untrusted agent code and commands in isolated ephemeral environments.
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags:
- sandbox
- managed-saas
- serverless
- api-first
- typescript
- python
- coding-agent
maintainer:
  name: Vercel
  type: company
  url: https://vercel.com
external_ids:
  purl: pkg:npm/%40vercel/sandbox
links:
  official_site: https://vercel.com/docs/vercel-sandbox
  documentation: https://vercel.com/docs/vercel-sandbox/quickstart
  repository: https://github.com/vercel/sandbox
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: Hosted sandbox usage is billed under Vercel plans (Active CPU pricing documented); exact rates/limits were not pinned here.
  status: unknown
  tiers:
    - name: Hobby
      price_usd_month: 0
      summary: 'Free within included usage quotas: 5 active CPU hours, 420 GB-hours memory, 5,000 creations, 20 GB data transfer, 15 GB lifetime snapshot and drive storage, and 30 GB/month drive reads and writes; usage beyond quotas pauses sandbox creation'
    - name: Pro
      price_usd_month: null
      summary: Usage-based billing, applied to the $20/month credit; after it is exhausted, usage is billed at metered rates. Includes 10,000 concurrent sandboxes and a maximum 24-hour session duration.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing and quotas; contact sales. Usage-based charges at listed rates; includes 10,000 concurrent sandboxes and a maximum 24-hour session duration.
platforms:
- cloud
languages:
- TypeScript
- Python
software_status:
  state: active
  replaced_by: null
  note: Managed Vercel sandbox platform vendored into Vercel's cloud; SDKs are @vercel/sandbox (JS/TS) and vercel-sandbox (Python).
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
  - statement: Your Vercel-hosted agents need isolated ephemeral sandboxes to run untrusted code/commands via JS/TS or Python SDKs.
    evidence_ids: ["ev-002"]
  - statement: You want sandbox execution integrated with Vercel authentication, snapshots, and Active CPU billing.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a self-hosted sandbox or a provider-neutral standalone sandbox with no Vercel account.
    evidence_ids: ["ev-002"]
  - statement: Your workloads need long-lived stateful dev environments rather than ephemeral sandboxes.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Vercel-specific auth/billing/SDK surface couples agent execution to the Vercel platform.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:vercel
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Vercel Sandbox is a Vercel platform service accessed with Vercel credentials/SDKs.
  status: verified
  evidence_ids: ["ev-002"]
- target_id: tech:e2b
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide managed sandboxes for agent code; Vercel Sandbox is Vercel-integrated, E2B is a standalone Firecracker sandbox service.
  status: verified
  evidence_ids: ["ev-002"]
- target_id: "tech:modal"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide managed sandboxes for agent code; Vercel Sandbox is Vercel-integrated microVMs while Modal adds serverless and GPU platform features."
  status: "conditional"
  evidence_ids: ["ev-003"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["vercel_credentials", "outbound_https"]
  trust_notes: Run untrusted code only inside the sandbox, keep Vercel tokens out of sandbox code, and apply network/snapshot controls documented by Vercel.
evidence:
- id: ev-001
  claim: 'Vercel Sandbox docs: JS SDK @vercel/sandbox, Python SDK vercel.sandbox from vercel-sandbox package, plus CLI for programmatic sandbox creation/commands/files.'
  source_url: https://vercel.com/docs/vercel-sandbox
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Vercel Sandbox quickstart covers environment setup, SDK install, writing and running code in a sandbox.
  source_url: https://vercel.com/docs/vercel-sandbox/quickstart
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official Modal documentation describes Sandboxes for running commands with scaling, persistence, and snapshots."
  source_url: "https://modal.com/docs/guide/sandbox"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Exact Vercel Sandbox pricing, quotas, regions, and retention were not pinned here.
- Service license/terms were not verified from a LICENSE file; recorded as Proprietary/unknown.
spec:
  service_model: paas
  self_hostable: false
  api_styles: ["javascript_sdk", "python_sdk", "cli", "rest_http"]
  auth_methods: ["api_token"]
---

# Vercel Sandbox

## Overview
Vercel Sandbox is Vercel's managed service for running code and commands in isolated, ephemeral sandboxes. Official docs provide a JavaScript/TypeScript SDK (`@vercel/sandbox`), a Python SDK (`vercel.sandbox` from the `vercel-sandbox` package), and a CLI, with features such as snapshots, credentials injection, firewall/network controls, and Active CPU pricing for agentic workflows.

## When to use
- Vercel-based agents that must execute untrusted code/commands off the request host.
- Teams wanting JS/TS or Python SDKs plus snapshots for reusable sandbox environments.

## When to avoid
- Provider-neutral or self-hosted sandbox requirements.
- Long-lived stateful dev servers that outlive ephemeral sandbox lifetimes (persist/snapshot deliberately).

## Installation and setup
Install the SDK for your runtime and authenticate with Vercel:

```bash
npm install @vercel/sandbox
```

## Configuration and usage
Python equivalent: `pip install vercel-sandbox`. Create a sandbox from your app/agent code, run commands inside it, stream output/files back, and let it expire or snapshot it for reuse per Vercel docs.

```text
import { Sandbox } from "@vercel/sandbox";
const sandbox = await Sandbox.create();
const result = await sandbox.runCommand("echo", ["hello from sandbox"]);
console.log(result.stdout);
```

## Limitations and trade-offs
- Ephemeral lifecycle: export artifacts or snapshot deliberately before teardown.
- Tight Vercel coupling (auth, billing, SDKs) versus standalone sandbox vendors.

## Security and trust
- Credentials: Vercel token/OIDC credentials belong on the host side, never inside sandbox code.
- Blast radius is the sandbox boundary: still treat in-sandbox network/filesystem as visible to untrusted code.
- Cap lifetimes and review current quotas/pricing in Vercel docs before agent-scale rollout.

## Version notes
Recorded as `unversioned` with no `latest_stable`: this is a hosted Vercel service and no exact stable SDK release was pinned during verification.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | JS/Python SDKs and CLI for sandboxes, commands, and files | vercel.com/docs/vercel-sandbox | 2026-12-11 |
| `ev-002` | Quickstart: setup, SDK install, write and run sandbox code | vercel.com/docs/vercel-sandbox/quickstart | 2026-12-11 |

**Unknowns:** Exact pricing, quotas, regions, and retention were not pinned here.
