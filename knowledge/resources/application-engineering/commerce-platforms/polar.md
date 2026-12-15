---
schema_version: "2.0.0"
id: "tech:polar"
record_revision: 3
kind: "cloud_service"
name: "Polar"
aliases: ["Polar.sh"]
summary: "Open-source billing platform and Merchant of Record for software and AI companies handling payments, subscriptions, usage-based billing, credits and global sales tax through one API."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["open-source", "managed-saas", "payments", "api-first"]
maintainer:
  name: "Polar"
  type: "company"
  url: "https://polar.sh"
external_ids:
  github_repo: "polarsource/polar"
links:
  official_site: "https://polar.sh"
  documentation: "https://polar.sh/docs"
  repository: "https://github.com/polarsource/polar"
  changelog: null
  pricing: "https://polar.sh/docs/merchant-of-record/fees"
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-004"]
pricing:
  model: "freemium"
  summary: "Start free and pay per transaction; Starter Free at 5.00% + 50c, Pro $20/month at 3.80% + 40c, Growth $100/month at 3.60% + 35c, Scale $400/month at 3.40% + 30c."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Starter"
      price_usd_month: 0
      summary: "Free plan; transaction fee 5.00% + 50c per transaction."
    - name: "Pro"
      price_usd_month: 20
      summary: "$20/month; transaction fee 3.80% + 40c per transaction."
    - name: "Growth"
      price_usd_month: 100
      summary: "$100/month; transaction fee 3.60% + 35c per transaction."
    - name: "Scale"
      price_usd_month: 400
      summary: "$400/month; transaction fee 3.40% + 30c per transaction."
platforms: ["linux", "macos", "windows", "browser", "cloud"]
languages: ["TypeScript", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted Merchant-of-Record service rolls continuously; the open-source repository code is Apache-2.0 (see license evidence)."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You sell a SaaS, AI/API or digital product worldwide and want subscriptions plus usage/credit billing with the vendor as Merchant of Record for tax, fraud and chargebacks."
      evidence_ids: ["ev-001", "ev-003"]
    - statement: "Developer/agentic integration matters: typed SDKs, CLI, MCP and sandbox are first-class surfaces."
      evidence_ids: ["ev-003"]
  avoid_when:
    - statement: "You need full CPQ/RevRec/enterprise-finance modules or to keep your own gateway and merchant-of-record entity."
      evidence_ids: ["ev-002", "ev-003"]
  tradeoffs:
    - statement: "Transparent plan fees that buy down transaction percentages, traded against per-transaction MoR fees on every sale."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:paddle"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Polar is an open-source billing platform and merchant of record for software companies, while Paddle is a merchant-of-record billing platform for SaaS and digital products."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:chargebee"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Polar is a merchant-of-record billing platform for software and AI companies, while Chargebee is a subscription billing platform using external payment gateways."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:adyen"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Polar handles merchant-of-record billing and sales tax through one API, while Adyen provides payment processing infrastructure through its own platform."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["organization_access_token", "outbound_network", "webhook_secret"]
  trust_notes: "Use sandbox organizations/tokens for development, scope organization access tokens per environment, verify webhook signatures, and remember the hosted MoR service terms govern production sales separately from the Apache-2.0 code license."
evidence:
  - id: "ev-001"
    claim: "Official Polar site describes Polar as a billing platform and Merchant of Record handling payments, subscriptions, usage-based billing and global sales tax through one API."
    source_url: "https://polar.sh"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official Polar pricing table lists Starter Free (5.00% + 50c), Pro $20/month (3.80% + 40c), Growth $100/month (3.60% + 35c) and Scale $400/month (3.40% + 30c)."
    source_url: "https://polar.sh"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official documentation covers subscriptions, checkout, usage-based billing/credits, benefits, SDKs, CLI, MCP, webhooks and Merchant-of-Record tax handling."
    source_url: "https://polar.sh/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "GitHub LICENSE for polarsource/polar is the Apache License 2.0, copyright 2023 Polar Software Inc (verified 2026-12-12)."
    source_url: "https://github.com/polarsource/polar/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
unknowns:
  - "https://polar.sh/pricing returned HTTP 404 on 2026-12-12; pricing above is the table published on the fetched https://polar.sh homepage."
  - "Hosted Merchant-of-Record service terms are separate from the Apache-2.0 repository license and were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "webhooks", "TypeScript and Python SDKs", "CLI", "MCP server"]
  auth_methods: ["organization_access_token", "oauth2"]
  regions_summary: "Merchant of Record resells in over 100 markets (per official homepage); exact market list was not pinned here"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Starter plan is free ($0/month) with 5.00% + 50c transaction fee; sandbox organizations are separate from production"
  data_portability: "Products, customers and subscriptions live in the hosted MoR account; exporting/re-creating them in another merchant-of-record or gateway stack is migration work"
---

# Polar

## Overview
Polar is a billing platform and Merchant of Record for software and AI companies: it handles payments, subscriptions, usage-based billing (tokens, seats, agent runs, API calls metered into real-time credits) and global sales tax/VAT through one REST API, plus hosted/embedded checkout and a customer portal. The hosted service is commercial; the `polarsource/polar` repository code fetched for this entry is Apache-2.0.

## When to use
- You sell a SaaS, AI/API or digital product worldwide and want subscriptions plus usage/credit billing with the vendor as Merchant of Record for tax, fraud and chargebacks.
- Developer/agentic integration matters: typed SDKs, CLI, MCP and sandbox are first-class surfaces.

## When to avoid
- You need full CPQ/RevRec/enterprise-finance modules or to keep your own gateway and merchant-of-record entity.

## Installation and setup
Create a sandbox organization, install the CLI/SDK, create products and meters, then wire checkout and webhooks before switching to production:

```bash
npm install -g @polar-sh/cli
polar agent setup
```

## Configuration and usage
Define a product with a base subscription and/or prepaid credits plus metered usage; Polar draws credits down first and bills overage at cycle end. Grant benefits (license keys, downloads, GitHub/Discord access) on payment via webhooks, and test in sandbox with test cards before production signup.

## Limitations and trade-offs
- Higher monthly plans buy down the per-transaction percentage (5.00% + 50c on Free down to 3.40% + 30c on Scale), so break-even depends on volume.
- As Merchant of Record Polar owns tax/fraud/chargeback handling in 100+ markets — convenient, but your payout/customer relationship runs through their platform.

## Security and trust
- Keep sandbox and production organization tokens separate and verify webhook signatures.
- Note the license split: repository code is Apache-2.0, while production selling is governed by hosted MoR terms not pinned here.

## Version notes
- The hosted service is `unversioned` here; SDK/CLI releases roll separately and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Billing platform and Merchant of Record for software/AI companies via one API. | polar.sh | 2026-12-12 |
| `ev-002` | Starter Free 5.00%+50c; Pro $20/mo 3.80%+40c; Growth $100/mo 3.60%+35c; Scale $400/mo 3.40%+30c. | polar.sh | 2026-12-12 |
| `ev-003` | Docs cover subscriptions, usage billing, SDKs, CLI, MCP, webhooks and MoR tax. | polar.sh/docs | 2026-12-12 |
| `ev-004` | Repository LICENSE is Apache-2.0 (Copyright 2023 Polar Software Inc). | github.com/polarsource/polar | 2026-12-12 |

**Unknowns:** https://polar.sh/pricing returned HTTP 404 on 2026-12-12; pricing above is the table published on the fetched https://polar.sh homepage. Hosted Merchant-of-Record service terms are separate from the Apache-2.0 repository license and were not pinned here.
