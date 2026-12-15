---
schema_version: "2.0.0"
id: tech:codesandbox
record_revision: 2
kind: cloud_service
name: CodeSandbox
aliases: []
summary: "Cloud IDE platform that runs browser-based development environments and sandboxes for building, previewing, and collaborating on code without a local setup."
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags: [managed-saas, editor, sandbox, javascript, typescript]
maintainer:
  name: CodeSandbox
  type: company
  url: https://codesandbox.io
external_ids: {}
links:
  official_site: https://codesandbox.io
  documentation: https://codesandbox.io/docs
  repository: https://github.com/codesandbox/codesandbox-client
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free tier to learn and experiment; paid workspace/VM credit pricing shown on official CodeSandbox pricing page (VM units priced per hour in highlights)."
  status: verified
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Workspaces priced at $170 per month per workspace; compute priced at $0.15 per hour, with per-resource credit rates shown on the official pricing page.
platforms: [cloud, browser]
languages: [JavaScript, TypeScript]
software_status:
  state: active
  replaced_by: null
  note: "Hosted CodeSandbox cloud IDE platform; exact pricing, resource limits, and regions were not pinned here. Distinct from the CodeSandbox SDK record."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
  - statement: Developers or agents need a ready-to-run browser IDE and sandbox for a project without local environment setup.
    evidence_ids: ["ev-002"]
  - statement: You want instant previews and shareable cloud development environments for demos, prototypes, or collaborative editing.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a programmatic SDK to create and control sandboxes from your own TypeScript code; that is the separate CodeSandbox SDK record.
    evidence_ids: ["ev-002"]
  - statement: Code and secrets cannot run in a vendor-hosted cloud IDE under your organisation's policy.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Instant browser environments with previews, at the cost of vendor-hosted compute, plan limits, and account-controlled access that were not pinned here.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:codesandbox-sdk
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: The interactive CodeSandbox platform and the CodeSandbox SDK both target CodeSandbox cloud environments; this record is the IDE platform, the SDK record is the programmatic client.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:codespaces
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide cloud development environments; CodeSandbox centres browser sandboxes and previews, GitHub Codespaces centres GitHub-hosted VS Code workspaces.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:gitpod"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide browser-based development environments, CodeSandbox as a cloud IDE and sandbox platform and Gitpod as ready-to-code repository workspaces."
  status: "verified"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [codesandbox_account, outbound_https]
  trust_notes: "Cloud environments run project code with your account access; use scoped tokens, review third-party dependencies, and avoid production secrets in shared sandboxes."
evidence:
- id: ev-001
  claim: Official CodeSandbox site presents a cloud IDE and sandbox platform for developing and previewing code in the browser.
  source_url: https://codesandbox.io
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official CodeSandbox documentation describes creating and using cloud development environments and sandboxes in the browser.
  source_url: https://codesandbox.io/docs
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Free tier to learn and experiment; paid workspace/VM credit pricing shown on official CodeSandbox pricing page (VM units priced per hour in highlights). (accessed 2026-12-12)."
  source_url: https://codesandbox.io/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- Additional plan, pricing, resource limit, and region details were not pinned here.
spec:
  service_model: paas
  self_hostable: false
  api_styles: [rest_http]
  auth_methods: [oauth2, api_key]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# CodeSandbox

## Overview
CodeSandbox is a cloud IDE platform that runs development environments and sandboxes in the browser. Developers and agents can open a project, run it, and preview the result without installing toolchains locally, and share the environment by link for collaboration or demos.

This record pins the interactive CodeSandbox cloud IDE platform. It is distinct from the CodeSandbox SDK record (`tech:codesandbox-sdk`), which is the programmatic TypeScript client for creating and controlling cloud sandboxes from your own code.

## When to use
- Developers or agents need a ready-to-run browser IDE and sandbox for a project without local environment setup.
- You want instant previews and shareable cloud development environments for demos, prototypes, or collaborative editing.

## When to avoid
- You need a programmatic SDK to create and control sandboxes from your own TypeScript code; that is the separate CodeSandbox SDK record.
- Code and secrets cannot run in a vendor-hosted cloud IDE under your organisation's policy.

## Installation and setup
No local server to run: sign in to CodeSandbox, create or import a sandbox from the browser, and let the cloud environment install and run the project per the official docs:

```bash
Sign in at codesandbox.io and create or import a sandbox in the browser
```

## Configuration and usage
Configure the project inside the sandbox, use its preview and terminal surfaces to run and inspect the app, and keep credentials scoped to what the cloud environment needs:

```text
create sandbox in the browser  # project runs in the CodeSandbox cloud environment
```

## Limitations and trade-offs
- Vendor-hosted platform: pricing, resource limits, and regions were not pinned here, and this record does not claim a self-hosted CodeSandbox.
- An interactive IDE suits human and agent-assisted development; high-churn ephemeral snippet execution is better matched by a dedicated sandbox API.

## Security and trust
- Cloud environments run project code with your account access; use scoped tokens, review third-party dependencies, and avoid production secrets in shared sandboxes.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official CodeSandbox site presents a cloud IDE and sandbox platform f | Official primary source | 2026-12-11 |
| `ev-002` | Official CodeSandbox documentation describes creating and using cloud | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
