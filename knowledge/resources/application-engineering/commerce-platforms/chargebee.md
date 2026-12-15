---
schema_version: "2.0.0"
id: "tech:chargebee"
record_revision: 3
kind: "cloud_service"
name: "Chargebee"
aliases: []
summary: "Subscription billing platform for recurring revenue workflows covering pricing, invoicing, usage-based billing, payments via external gateways, revenue recognition and retention experiments."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["managed-saas", "payments", "api-first", "analytics"]
maintainer:
  name: "Chargebee"
  type: "company"
  url: "https://www.chargebee.com"
links:
  official_site: "https://www.chargebee.com"
  documentation: "https://www.chargebee.com/docs/"
  repository: null
  changelog: null
  pricing: "https://www.chargebee.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Flow is volume-based from $0 + 0.80% of invoicing volume ($99 + 0.65% shown at higher volume) including 100M usage events/month; Enterprise, CPQ and RevRec tiers are demo/quote-gated."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: Chargebee Billing — Flow
      price_usd_month: null
      summary: 'Usage-based: first $250K in cumulative billing free, then 0.75%; up to 100M usage events per month.'
    - name: Chargebee Billing — Enterprise
      price_usd_month: null
      summary: Custom pricing; up to 500M usage events per month, with multi-entity management and enterprise features.
    - name: Chargebee CPQ Lite
      price_usd_month: 0
      summary: Free for the first 50 quotes; available exclusively to Chargebee Billing customers.
    - name: Chargebee CPQ
      price_usd_month: null
      summary: Contact sales for pricing; full CPQ features, including multi-product and multi-year ramped quotes.
    - name: Chargebee RevRec — Performance
      price_usd_month: null
      summary: Request pricing; available only to Chargebee Billing customers; includes automated revenue recognition and supports up to 5 users.
    - name: Chargebee RevRec — Enterprise
      price_usd_month: null
      summary: Custom quote; includes enterprise revenue recognition features and supports up to 10 users.
    - name: Chargebee Growth — Starter
      price_usd_month: 0
      summary: Free; exclusively for Chargebee Billing customers; includes 1 growth experiment.
    - name: Chargebee Growth — Enterprise
      price_usd_month: null
      summary: Custom pricing based on number of active subscribers; includes unlimited growth experiments.
platforms: ["linux", "macos", "windows", "browser", "ios", "android", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform rolls continuously; service license recorded as unknown."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You run subscription, hybrid or usage-based billing (tokens, seats, outcomes) and want invoicing, dunning, taxes and revenue recognition on one record."
      evidence_ids: ["ev-001", "ev-003"]
    - statement: "You already collect through an external gateway (40+ listed, including Stripe) and want a billing layer above it rather than a merchant of record."
      evidence_ids: ["ev-002", "ev-003"]
  avoid_when:
    - statement: "You want the vendor to become merchant of record and remit global sales taxes as principal; Chargebee instead delegates payment/tax pieces to gateways and integrations."
      evidence_ids: ["ev-002", "ev-003"]
  tradeoffs:
    - statement: "Deep subscription/usage billing and finance tooling, traded against volume-based fees plus add-on pricings for CPQ, RevRec, entities and gateway features."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:paddle"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Chargebee automates subscription billing through external payment gateways, while Paddle is a merchant-of-record platform handling checkout, payments, tax and invoicing itself."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:paypal"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "PayPal provides payments and checkout, while Chargebee focuses on subscription billing and recurring revenue workflows."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:shopify"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Shopify stores can connect Chargebee billing for subscriptions and recurring revenue."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_key", "outbound_network", "payment_gateway_credentials"]
  trust_notes: "Keep test/live API keys separate, scope gateway credentials, and use the enterprise SAML/SCIM directory controls listed on the pricing page where available; audit who can change price points and issue credit notes."
evidence:
  - id: "ev-001"
    claim: "Official Chargebee site presents billing automation for subscription and hybrid revenue workflows, from deal to revenue."
    source_url: "https://www.chargebee.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing shows Flow from $0 + 0.80% to $99 + 0.65% by monthly invoicing volume including 100M usage events/month; Enterprise/CPQ/RevRec are schedule-a-demo or talk-to-sales."
    source_url: "https://www.chargebee.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official documentation covers Billing subscriptions and usage-based billing, Payments across 30+ gateways, CPQ, RevRec, Growth and the API."
    source_url: "https://www.chargebee.com/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Chargebee Terms of Service govern use of Chargebee subscription billing services."
    source_url: "https://www.chargebee.com/company/terms/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:chargebee: pricing.tiers (source: https://www.chargebee.com/pricing/).'
    source_url: https://www.chargebee.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "No clean fixed $/month tiers were pinned: Flow pricing is a percentage of invoicing volume and higher tiers are quote-gated, so no price tiers are recorded here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "webhooks", "hosted checkout/customer portal"]
  auth_methods: ["api_key", "saml", "sso", "scim"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "CPQ Lite free for the first 50 quotes for Chargebee Billing customers (per pricing page); no general free billing plan pinned here"
  data_portability: "Billing data portability including payment methods is listed as special assistance; price books, entitlements and RevRec rules need re-creation in another billing system"
---

# Chargebee

## Overview
Chargebee is a proprietary subscription billing platform: it meters usage, builds price books and invoices, manages subscriptions/entitlements and dunning, and records revenue on one financial record, while payments run through 40+ external gateways (including Stripe). Adjacent paid modules add CPQ quoting, ASC 606/IFRS 15 revenue recognition, and retention/growth experiments. It is a billing layer, not a merchant of record.

## When to use
- You run subscription, hybrid or usage-based billing (tokens, seats, outcomes) and want invoicing, dunning, taxes and revenue recognition on one record.
- You already collect through an external gateway (40+ listed, including Stripe) and want a billing layer above it rather than a merchant of record.

## When to avoid
- You want the vendor to become merchant of record and remit global sales taxes as principal; Chargebee instead delegates payment/tax pieces to gateways and integrations.

## Installation and setup
Create a Chargebee site (free trial), connect a payment gateway, define products/prices, and integrate your app with the REST API or hosted checkout/portal:

```bash
# Hosted service: start a trial at https://www.chargebee.com/trial-signup/ then configure gateway, products and price points in the admin console / API.
```

## Configuration and usage
Model plans as flat, tiered, stairstep, volume, usage or seat-based price points; ingest metered usage events (API, CSV or S3) with thresholds/overages; and let dunning, tax integrations (for example Avalara) and RevRec rules run on the billing record. Quote sales-assisted deals in CPQ so the signed quote becomes the billing record.

## Limitations and trade-offs
- Flow fees scale with invoiced volume percentage, and multi-entity, advanced RevRec, SAML/SCIM and higher API limits are paid/enterprise add-ons.
- Because gateways and tax providers stay external, chargeback/tax compliance remains partly your integration responsibility.

## Security and trust
- Separate sandbox and live keys, restrict who can approve price points or issue credit notes, and review gateway credential scope.
- Treat billing exports and webhook endpoints as financial-system surfaces: sign/verify webhooks and audit admin changes.

## Version notes
- The hosted platform is `unversioned` here; API and product releases roll continuously and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site presents subscription/hybrid billing automation from deal to revenue. | chargebee.com | 2026-12-12 |
| `ev-002` | Flow $0 + 0.80% to $99 + 0.65% by volume; Enterprise/CPQ/RevRec quote-gated. | chargebee.com/pricing | 2026-12-12 |
| `ev-003` | Docs cover Billing, Payments gateways, CPQ, RevRec, Growth and API. | chargebee.com/docs | 2026-12-12 |

**Unknowns:** No clean fixed $/month tiers were pinned: Flow pricing is a percentage of invoicing volume and higher tiers are quote-gated, so no price tiers are recorded here.
