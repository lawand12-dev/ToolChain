---
schema_version: "2.0.0"
id: tech:stackblitz
record_revision: 2
kind: cloud_service
name: StackBlitz
aliases: []
summary: "Browser-based development platform powered by WebContainers that runs full-stack Node.js projects in the browser for instant coding, preview, and embedding."
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags: [managed-saas, editor, sandbox, javascript, typescript, webassembly]
maintainer:
  name: StackBlitz
  type: company
  url: https://stackblitz.com
external_ids: {}
links:
  official_site: https://stackblitz.com
  documentation: https://developer.stackblitz.com
  repository: https://github.com/stackblitz/core
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free $0/month plan; Pro $18/month billed annually ($25 monthly) and Team $55/member/month billed annually ($60 monthly), per official StackBlitz pricing page."
  status: verified
  tiers:
    - name: Personal
      price_usd_month: 0
      summary: Free per month. Includes unlimited public projects, up to 1MB of file uploads per project, and community support.
    - name: Pro
      price_usd_month: 25
      summary: $25 per month billed monthly, or $18 per month billed annually. For individuals; includes unlimited file uploads and localhost backend/API access.
    - name: Teams
      price_usd_month: 60
      summary: $60 per member per month billed monthly, or $55 per member per month billed annually. For teams of up to 10 users; includes collaboration on private collections and organization repositories.
    - name: Enterprise & Self-hosted
      price_usd_month: null
      summary: Custom pricing; for teams of more than 10 users. Contact sales for increased security, customization, and self-hosting options.
platforms: [cloud, browser]
languages: [JavaScript, TypeScript]
software_status:
  state: active
  replaced_by: null
  note: "Hosted StackBlitz platform powered by WebContainers running Node.js in the browser; exact pricing and limits were not pinned here."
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
  - statement: Developers or agents need a full-stack JavaScript project running instantly in the browser without local setup.
    evidence_ids: ["ev-001", "ev-002"]
  - statement: You want embeddable, shareable projects using the StackBlitz JavaScript SDK in docs, examples, or bug reproductions.
    evidence_ids: ["ev-003"]
  avoid_when:
  - statement: Your project needs a native Node.js environment beyond browser/WebContainer support.
    evidence_ids: ["ev-001"]
  - statement: Code and secrets cannot run in a vendor-hosted browser IDE under your organisation's policy.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Millisecond in-browser environments, at the cost of WebContainer browser limits and vendor-hosted account access not pinned here.
    evidence_ids: ["ev-001"]
relationships:
- target_id: tech:codesandbox
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are browser cloud IDE and sandbox platforms; StackBlitz runs projects in-browser via WebContainers, CodeSandbox centres hosted cloud environments and previews.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:codespaces
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide ready-to-run development environments; StackBlitz runs in the browser tab, GitHub Codespaces runs GitHub-hosted VS Code workspaces on remote machines.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:replit"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide browser-based development environments, StackBlitz running projects in WebContainers and Replit hosting cloud workspaces with deployment."
  status: "verified"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [stackblitz_account, outbound_https]
  trust_notes: "Projects run with your account access; use scoped access, review third-party dependencies, and avoid putting production secrets in shared browser projects."
evidence:
- id: ev-001
  claim: Official StackBlitz site presents WebContainers running Node.js in the browser for instant full-stack development environments.
  source_url: https://stackblitz.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official StackBlitz documentation describes StackBlitz as an online development environment for frontend, Node.js, and the JavaScript ecosystem.
  source_url: https://developer.stackblitz.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official StackBlitz JavaScript SDK documentation shows programmatically creating, opening, and embedding StackBlitz projects via npm install @stackblitz/sdk.
  source_url: https://developer.stackblitz.com/platform/api/javascript-sdk
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-004
  claim: "Official pricing page states: Free $0/month plan; Pro $18/month billed annually ($25 monthly) and Team $55/member/month billed annually ($60 monthly), per official StackBlitz pricing page. (accessed 2026-12-12)."
  source_url: https://stackblitz.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- Exact pricing, plan limits, and sign-in methods were not pinned here.
- The separate StackBlitz Enterprise Server self-hosted variant was not pinned in this hosted-platform record.
spec:
  service_model: paas
  self_hostable: false
  api_styles: [sdk]
  auth_methods: [oauth2]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# StackBlitz

## Overview
StackBlitz is a browser-based development platform for frontend, Node.js, and JavaScript projects. Powered by WebContainers, a WebAssembly-based micro operating system, it boots entire development environments inside the browser tab in milliseconds, so developers and agents can run and preview full-stack projects without local installation.

This record pins the hosted StackBlitz platform and its JavaScript SDK for embedding. StackBlitz also offers an Enterprise Server variant; that self-hosted deployment is not pinned here.

## When to use
- Developers or agents need a full-stack JavaScript project running instantly in the browser without local setup.
- You want embeddable, shareable projects using the StackBlitz JavaScript SDK in docs, examples, or bug reproductions.

## When to avoid
- Your project needs a native Node.js environment beyond browser/WebContainer support.
- Code and secrets cannot run in a vendor-hosted browser IDE under your organisation's policy.

## Installation and setup
No local server to run: create an account at stackblitz.com and open or import a project in the browser, or install the embed SDK from npm:

```bash
npm install @stackblitz/sdk
```

## Configuration and usage
Use the SDK to open or embed projects programmatically, and control embedded projects through its VM interface per the official docs:

```javascript
import sdk from '@stackblitz/sdk';
sdk.embedProject('embed', { title: 'JS Starter', files: { 'index.js': `console.log('hi');` } });
```

## Limitations and trade-offs
- Vendor-hosted platform: pricing, plan limits, and exact sign-in methods were not pinned here.
- Workloads are bounded by browser and WebContainer support; native binaries and some Node.js features may not run.

## Security and trust
- Projects run with your account access; use scoped access, review third-party dependencies, and avoid putting production secrets in shared browser projects.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official StackBlitz site presents WebContainers running Node.js in th | Official primary source | 2026-12-11 |
| `ev-002` | Official StackBlitz documentation describes StackBlitz as an online d | Official primary source | 2026-12-11 |
| `ev-003` | Official StackBlitz JavaScript SDK documentation shows programmaticall | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
