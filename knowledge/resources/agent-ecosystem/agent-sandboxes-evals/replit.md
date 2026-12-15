---
schema_version: "2.0.0"
id: tech:replit
record_revision: 2
kind: cloud_service
name: Replit
aliases: []
summary: "Cloud development platform with a browser IDE, hosted workspaces, deployment, and AI agent assistance for building and running applications without local setup."
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags: [managed-saas, coding-agent, editor, sandbox]
maintainer:
  name: Replit
  type: company
  url: https://replit.com
external_ids: {}
links:
  official_site: https://replit.com
  documentation: https://docs.replit.com
  repository: https://github.com/replit/replit-py
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Start free with Free Mode (up to 60 projects); paid tiers shown at $20/mo ($18/mo billed annually) and $100/mo ($90/mo billed annually), per official Replit pricing page."
  status: verified
  tiers:
    - name: Core
      price_usd_month: 20
      summary: $20 per month, or $18/month billed annually; for personal projects and simple apps. Includes up to 30 hours of chat and 60 projects on Free Mode, and $20 toward more powerful models.
    - name: Pro
      price_usd_month: 100
      summary: $100 per month, or $90/month billed annually; for commercial and professional builds. Includes $100 toward most powerful models, up to 15 collaborators, and database rollback up to 28 days.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; enterprise-grade security and control, with SSO, SCIM and audit logs, advanced privacy controls, centralized security management, and dedicated premium support.
platforms: [cloud, browser]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Hosted Replit development and agent platform; exact pricing, compute limits, and deployment terms were not pinned here."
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
  - statement: Developers or agents need a browser workspace to build, run, and deploy an application without local environment setup.
    evidence_ids: ["ev-002"]
  - statement: You want AI-assisted building inside the same hosted workspace where the application runs and deploys.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Code, data, or secrets cannot run in a vendor-hosted cloud development platform under your organisation's policy.
    evidence_ids: ["ev-002"]
  - statement: You only need a programmatic sandbox API for ephemeral untrusted code execution, not an interactive development platform.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Integrated IDE, agent assistance, hosting, and deployment in one vendor platform, at the cost of vendor-controlled pricing, limits, and lock-in.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:codespaces
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide cloud development environments; Replit centres an integrated AI-assisted building and deployment platform, Codespaces centres GitHub-hosted VS Code workspaces.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:gitpod
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide browser workspaces for coding; Replit bundles agent assistance and deployment, Gitpod centres ready-to-code repository workspaces.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:stackblitz"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide browser workspaces for coding, Replit with agent assistance and deployment and StackBlitz with in-browser WebContainer environments."
  status: "verified"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [replit_account, outbound_https]
  trust_notes: "Workspaces and agent actions run with your Replit account access; scope connected integrations, review agent changes, and avoid production secrets in shared environments."
evidence:
- id: ev-001
  claim: Official Replit site presents a cloud platform for building and deploying applications with AI assistance from the browser.
  source_url: https://replit.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Replit documentation describes cloud workspaces, running and deploying applications, and AI agent features in Replit.
  source_url: https://docs.replit.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Start free with Free Mode (up to 60 projects); paid tiers shown at $20/mo ($18/mo billed annually) and $100/mo ($90/mo billed annually), per official Replit pricing page. (accessed 2026-12-12)."
  source_url: https://replit.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- Additional plan, pricing, compute limit, and deployment terms were not pinned here.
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

# Replit

## Overview
Replit is a cloud development platform that combines a browser-based IDE, hosted workspaces for running applications, deployment, and AI agent assistance. Users describe or open a project in Replit, build and run it in the cloud workspace, and deploy the result without setting up a local development machine first.

This record pins the hosted Replit platform. The `replit/kaboom` game library repository is a separate open-source project and is not this platform record.

## When to use
- Developers or agents need a browser workspace to build, run, and deploy an application without local environment setup.
- You want AI-assisted building inside the same hosted workspace where the application runs and deploys.

## When to avoid
- Code, data, or secrets cannot run in a vendor-hosted cloud development platform under your organisation's policy.
- You only need a programmatic sandbox API for ephemeral untrusted code execution, not an interactive development platform.

## Installation and setup
No local server to run: sign in to Replit, create or import a project in the browser, and let the cloud workspace run it per the official docs:

```bash
Sign in at replit.com and create a Repl/workspace in the browser
```

## Configuration and usage
Work in the hosted workspace, review AI-assisted changes before accepting them, and deploy through Replit's deployment flow when the application is ready:

```text
create workspace in the browser  # project builds and runs in the Replit cloud workspace
```

## Limitations and trade-offs
- Vendor-hosted platform: pricing, compute limits, and deployment terms were not pinned here, and this record does not claim a self-hosted Replit.
- Bundling IDE, agent, and deployment simplifies starting out, at the cost of deeper vendor lock-in for projects built entirely inside Replit.

## Security and trust
- Workspaces and agent actions run with your Replit account access; scope connected integrations, review agent changes, and avoid production secrets in shared environments.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Replit site presents a cloud platform for building and deploy | Official primary source | 2026-12-11 |
| `ev-002` | Official Replit documentation describes cloud workspaces, running and | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
