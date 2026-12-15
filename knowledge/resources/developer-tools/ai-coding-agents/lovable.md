---
schema_version: 2.0.0
id: tech:lovable
record_revision: 2
kind: cloud_service
name: Lovable
aliases:
- Lovable
summary: Hosted AI app builder that turns chat prompts into full-stack web apps with built-in backend, hosting, Git sync, and credit-based usage plans.
primary_category: developer-tools
subcategory: ai-coding-agents
tags:
- coding-agent
- managed-saas
- free-tier
- fullstack
maintainer:
  name: Lovable
  type: company
  url: https://lovable.dev
external_ids: {}
links:
  official_site: https://lovable.dev
  documentation: https://docs.lovable.dev/introduction/subscription-plans.md
  repository: null
  changelog: https://docs.lovable.dev/changelog
  pricing: https://lovable.dev/pricing
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: freemium
  summary: Free plan plus Pro/Business credit-tier subscriptions (monthly billing from $25/$50 at the 100-credit tier) and custom Enterprise; usage is credit-metered (see docs tier tables).
  status: verified
  evidence_ids:
  - ev-001
  - ev-002
  tiers:
  - name: Free
    price_usd_month: 0
    summary: Includes daily chat allowance, 5 daily build credits (30/month cap), and small monthly Cloud/AI/connector grants per official docs.
  - name: Pro
    price_usd_month: 25
    summary: Entry tier $25/month for 100 monthly subscription credits (monthly billing); tiers rise to $2,250/month for 10,000 credits per official docs.
  - name: Business
    price_usd_month: 50
    summary: Entry tier $50/month for 100 monthly subscription credits (monthly billing); tiers rise to $4,300/month for 10,000 credits per official docs.
  - name: Enterprise
    price_usd_month: null
    summary: Custom/volume-based credit terms by contract; price not pinned here.
platforms:
- browser
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: Hosted prompt-to-app platform with unified credit balance covering build, chat, Cloud backend, AI gateway, connectors, and workflows.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: You want to generate and iterate full-stack web apps from chat prompts with built-in backend, hosting, and GitHub/GitLab/Bitbucket sync.
    evidence_ids:
    - ev-001
    - ev-003
  - statement: Non-engineering or small teams need MVP/prototype apps without operating app infrastructure.
    evidence_ids:
    - ev-003
  avoid_when:
  - statement: "You need to own the runtime unaudited: building, chat, Cloud, AI, connectors, and workflows draw from a vendor credit balance."
    evidence_ids:
    - ev-003
  - statement: You need exact predictable per-seat pricing; Pro/Business price depends on chosen monthly credit tier.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Fast prompt-to-app delivery with hosting included, traded against credit-metered costs across six usage types and vendor-managed runtime.
    evidence_ids:
    - ev-003
relationships:
- target_id: tech:v0
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both generate apps from prompts in the browser; Lovable includes its own Cloud backend/hosting credits, v0 deploys to Vercel with per-user credit packs.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:cursor"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both generate code with AI in the browser or editor; Lovable builds full-stack apps from prompts with hosted backend and credits, Cursor is an AI-first IDE for existing codebases."
  status: "conditional"
  evidence_ids:
  - ev-002
- target_id: "tech:windsurf"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both accelerate software creation with AI assistants; Lovable is a hosted prompt-to-app builder, Windsurf is a desktop IDE with local and cloud agents."
  status: "conditional"
  evidence_ids:
  - ev-002
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - lovable_account
  - git_provider_sync
  - outbound_https
  trust_notes: Projects, prompts, and app data live in Lovable's hosted workspace/Cloud; Business/Enterprise add SSO, DPA, and training-exclusion defaults per official plan comparison — verify terms for your plan.
evidence:
- id: ev-001
  claim: Official pricing page says "Start for free. Upgrade to get the capacity that exactly matches your team's needs" and describes Lovable as an AI software engineer for building web apps by chat.
  source_url: https://lovable.dev/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-002
  claim: "Official subscription-plans docs compare Free/Pro/Business/Enterprise and tabulate monthly-billing tiers: Pro from $25 (100 credits) and Business from $50 (100 credits), rising by credit tier."
  source_url: https://docs.lovable.dev/introduction/subscription-plans.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-003
  claim: Official credits docs state one credit balance covers build, chat, Cloud backend, AI gateway, connector, and workflow usage, with plan-based daily/monthly grants and top-ups.
  source_url: https://docs.lovable.dev/introduction/credits-and-usage.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact tier prices beyond the documented monthly-billing tables (annual billing, top-up unit prices, seat rules) were not fully pinned here; see official pricing/docs.
- Sign-in/auth methods were not pinned from fetched pages.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
  - rest_http
  auth_methods:
  - oauth2
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: 5 daily build credits capped at 30/month plus small monthly Cloud/AI/connector grants, per official docs.
  data_portability: Git sync to GitHub/GitLab/Bitbucket and code download on paid plans per official plan comparison; export terms vary by plan.
---

# Lovable

## Overview
Lovable is a hosted AI app builder: describe an app in chat (Plan/Build/Chat modes) and Lovable generates the frontend and backend, runs it on its built-in Cloud, and can publish/host it, with Git sync to GitHub/GitLab/Bitbucket. Usage is metered in credits across building, chatting, Cloud runtime, AI features, connectors, and workflows. Plans are Free, Pro, Business, and Enterprise; official docs tabulate Pro from $25/month and Business from $50/month at the 100-credit monthly-billing tier.

## When to use
- Prototyping or shipping web apps/full-stack MVPs from prompts without operating hosting/backend infrastructure.
- Teams wanting one credit balance for AI building plus the deployed app's backend/AI usage, with usage limits and alerts on paid plans.

## When to avoid
- Regulated workloads that cannot run in a vendor workspace/Cloud or bill through a unified credit balance.
- Cost-sensitive steady-state apps where credit-metered Cloud/AI/connector usage is unpredictable; model your tier first.

## Installation and setup
No local install: create a Lovable workspace at https://lovable.dev, start from the Free plan, and describe your app in a project chat.

```text
Create a Lovable project, describe the app in Plan mode, then build and publish it.
```

## Configuration and usage
Choose Pro/Business monthly credit tier (100–10,000 credits/month) in Workspace settings → Plans & credit usage; set per-member/project/workspace credit limits and alerts on paid plans; connect Git providers for sync. Paid plans add code editing/download, custom domains, design systems, and (Business+) SSO/DPA controls per the official comparison.

## Limitations and trade-offs
- Credit costs vary by work done (build complexity, Cloud resources, AI model calls, connector/workflow steps); long Build messages can consume large credit amounts, mitigated by credit check-ins/limits on paid plans.
- Runtime, hosting, and backend are Lovable-managed; migration depends on Git sync/code export available on paid plans.
- Enterprise excludes the daily/monthly free grants; its credit terms are contractual.

## Security and trust
- Prompts, code, and app data are processed/hosted by Lovable; official plan comparison states Business/Enterprise workspaces are excluded from AI training by default (Free/Pro: opt-out per account).
- Scope Git sync and connector credentials narrowly; use Business/Enterprise governance (SSO, roles, DPA, audit logs where offered) for sensitive apps.

## Version notes
Recorded as `unversioned` with no pinned `latest_stable`: Lovable is a continuously updated hosted service; plan/credit structures/documentation change over time, so check official pricing/docs before budgeting.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Free start + paid upgrades; chat-built web apps | lovable.dev/pricing | 2026-12-12 |
| `ev-002` | Plan comparison and Pro/Business credit-tier price tables | docs.lovable.dev subscription plans | 2026-12-12 |
| `ev-003` | Unified credit balance across six usage types | docs.lovable.dev credits and usage | 2026-12-12 |

**Unknowns:** Annual/top-up unit pricing not fully pinned; auth methods not pinned from fetched pages.
