---
schema_version: "2.0.0"
id: "tech:paddle"
record_revision: 2
kind: "cloud_service"
name: "Paddle"
aliases: []
summary: "Merchant-of-record billing platform for SaaS and digital products handling checkout, payments, subscriptions, global tax and VAT compliance, fraud protection and invoicing for a per-transaction fee."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["managed-saas", "payments", "api-first"]
maintainer:
  name: "Paddle"
  type: "company"
  url: "https://www.paddle.com"
links:
  official_site: "https://www.paddle.com"
  documentation: "https://developer.paddle.com"
  repository: null
  changelog: "https://developer.paddle.com/changelog"
  pricing: "https://www.paddle.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Pay-as-you-go at 5% + 50c per Checkout transaction with no monthly, migration or hidden fees; custom pricing for high-volume businesses is available via demo."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: Pay-as-you-go
      price_usd_month: null
      summary: 5% + 50¢ per Checkout transaction; no monthly fees. Includes payments, checkout, billing, global tax and regulatory compliance, fraud protection, chargebacks, and buyer support.
    - name: Custom pricing
      price_usd_month: null
      summary: Custom pricing for high-volume businesses or more complex needs; pricing for high-volume, low-value transactions and flexible options, with dedicated customer success and premium services.
platforms: ["linux", "macos", "windows", "browser", "ios", "android", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted Merchant-of-Record platform rolls continuously; service license recorded as unknown. This platform record is distinct from the Paddle client SDK records."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You sell SaaS/apps/digital products globally and want a Merchant of Record to own checkout, payments, subscription billing, sales-tax/VAT remittance, fraud and chargebacks."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You want to keep your own Stripe/gateway merchant account and pay only SaaS billing fees, or need CPQ/enterprise-finance modules beyond MoR billing."
      evidence_ids: ["ev-002", "ev-003"]
  tradeoffs:
    - statement: "One all-inclusive 5% + 50c transaction price with no monthly fee, traded against paying that percentage on every transaction at any volume unless custom pricing is negotiated."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:polar"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Paddle is a merchant-of-record billing platform handling checkout, payments, subscriptions and global tax, while Polar is an open-source billing platform and merchant of record handling usage billing and global sales tax."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_key", "outbound_network", "webhook_secret"]
  trust_notes: "Use sandbox keys for development, scope API keys per environment, verify webhook signatures, and treat Paddle-as-MoR payout/tax records as your financial system of record for those sales."
evidence:
  - id: "ev-001"
    claim: "Official Paddle site presents Paddle Billing as a Merchant of Record solution for SaaS and apps covering checkout, subscriptions, payments, tax compliance, fraud and invoicing."
    source_url: "https://www.paddle.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists pay-as-you-go at 5% + 50c per Checkout transaction, no monthly or migration fees, with custom high-volume pricing via demo."
    source_url: "https://www.paddle.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official developer documentation covers the Paddle Billing API, SDKs, webhooks and Paddle.js, with Paddle as merchant of record remitting tax in 200+ countries."
    source_url: "https://developer.paddle.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:paddle: license.spdx (source: https://www.paddle.com/pricing).'
    source_url: https://www.paddle.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "No clean $/month plan tiers exist to pin: pricing is a per-transaction percentage (custom volume rates are demo-gated), so no tiers are recorded here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "webhooks", "Paddle.js checkout", "official SDKs"]
  auth_methods: ["api_key"]
  regions_summary: "Tax calculation and remittance as Merchant of Record in 200+ countries (per developer docs)"
  compliance_certifications: ["SOC 2"]
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Customers, subscriptions and invoices are hosted under Paddle as Merchant of Record; moving to another MoR/gateway means migrating subscribers and re-creating billing state"
---

# Paddle

## Overview
Paddle is a Merchant-of-Record billing platform for SaaS, apps and digital products: checkout, payments, subscriptions, invoicing, fraud protection and global sales-tax/VAT compliance run through Paddle as the seller of record. This is the hosted platform record; it is distinct from the client SDK records (for example the Paddle.js and Node SDK library entries in this catalog).

## When to use
- You sell SaaS/apps/digital products globally and want a Merchant of Record to own checkout, payments, subscription billing, sales-tax/VAT remittance, fraud and chargebacks.

## When to avoid
- You want to keep your own Stripe/gateway merchant account and pay only SaaS billing fees, or need CPQ/enterprise-finance modules beyond MoR billing.

## Installation and setup
Create a Paddle Billing account (sandbox first), create products/prices, embed Paddle.js checkout or use the API, and handle webhooks for subscription events:

```bash
# Hosted service: create a sandbox account at https://sandbox-login.paddle.com/signup, then model products/prices and integrate checkout per developer.paddle.com.
```

## Configuration and usage
Model one-time and recurring prices in Paddle Billing, open the overlay/hosted checkout, and let Paddle calculate and remit tax, screen fraud and handle buyer billing support. Reconcile through Paddle reporting rather than gateway reports, since Paddle is the merchant of record.

## Limitations and trade-offs
- The all-inclusive price is 5% + 50c per Checkout transaction with no monthly fee; at large volume that percentage is the cost to negotiate down via custom pricing.
- As MoR, Paddle controls the customer transaction record, refunds/chargeback handling and tax filings for sales run through it.

## Security and trust
- Separate sandbox and live API keys, verify webhook signatures, and restrict who can create prices or issue refunds/invoices.
- Confirm SOC 2/GDPR scope in Paddle's security portal linked from the pricing page before routing regulated sales.

## Version notes
- The hosted platform is `unversioned` here; Paddle Billing replaced Paddle Classic for post-2023 signups per the developer docs, and SDKs roll separately.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Merchant-of-Record billing for SaaS/apps: checkout, subscriptions, tax, fraud, invoicing. | paddle.com | 2026-12-12 |
| `ev-002` | Pay-as-you-go 5% + 50c per Checkout transaction; custom volume pricing via demo. | paddle.com/pricing | 2026-12-12 |
| `ev-003` | Developer docs cover Billing API, SDKs, webhooks, Paddle.js and 200+ country tax remittance. | developer.paddle.com | 2026-12-12 |

**Unknowns:** No clean $/month plan tiers exist to pin: pricing is a per-transaction percentage (custom volume rates are demo-gated), so no tiers are recorded here.
