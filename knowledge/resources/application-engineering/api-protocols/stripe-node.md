---
schema_version: "2.0.0"
id: "tech:stripe-node"
record_revision: 2
kind: "library"
name: "Stripe Node SDK"
aliases:
  - "stripe"
  - "stripe-node"
summary: "Official TypeScript and Node.js SDK for the Stripe payments, subscriptions, Checkout, Billing, Connect, and webhook verification APIs."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags:
  - "open-source"
  - "typescript"
  - "javascript"
  - "payments"
  - "api-first"
  - "edge-compatible"
maintainer:
  name: "Stripe"
  type: "company"
  url: "https://stripe.com"
external_ids:
  npm_package: "stripe"
  purl: "pkg:npm/stripe"
  github_repo: "stripe/stripe-node"
  context7_id: "/stripe/stripe-node"
links:
  official_site: "https://stripe.com"
  documentation: "https://docs.stripe.com/api"
  repository: "https://github.com/stripe/stripe-node"
  changelog: "https://github.com/stripe/stripe-node/blob/master/CHANGELOG.md"
  pricing: "https://stripe.com/pricing"
  security_advisories: "https://github.com/stripe/stripe-node/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "usage_based"
  summary: "SDK is MIT-licensed; Stripe payment processing charges per-transaction and billing fees (verify current rates on stripe.com/pricing)."
  status: "verified"
  evidence_ids:
    - "ev-001"
    - "ev-002"
  tiers:
    - name: Pay as you go
      price_usd_month: null
      summary: 2.9% + $0.30 per successful transaction for domestic cards (Payments)
    - name: Subscription plan
      price_usd_month: null
      summary: Select a subscription plan / pay monthly based on a volume tier; fixed fee not disclosed in scrape highlights
    - name: Custom package
      price_usd_month: null
      summary: Custom package / enterprise terms; contact sales
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "cloud"
  - "edge"
languages:
  - "TypeScript"
  - "JavaScript"
software_status:
  state: "active"
  replaced_by: null
  note: "SDK major versions track dated Stripe API releases; supports Node.js and Web Fetch edge runtimes."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "23.0.1"
  recommended_version: "23.x"
  minimum_supported: null
  lts: null
  tracked_majors:
    - major: "23"
      status: "current"
      released_at: "2026-10-22"
      eol_at: null
      docs_url: "https://docs.stripe.com/api"
      snapshot_path: null
      migration_url: "https://github.com/stripe/stripe-node/blob/master/CHANGELOG.md"
fit:
  use_when:
    - statement: "You are implementing SaaS subscriptions, hosted Checkout, usage-based metering, invoicing, or marketplace payouts in a TypeScript/Node.js backend."
      evidence_ids:
        - "ev-001"
        - "ev-002"
  avoid_when:
    - statement: "You require a Merchant of Record that files global sales tax/VAT automatically on your behalf without operating your own tax registrations."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Comprehensive API surface and strong TypeScript types require careful idempotency-key handling and raw-body webhook signature verification."
      evidence_ids:
        - "ev-001"
relationships:
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: ">=20.0"
    target_version_range: ">=18.0"
    conditions: "Official server-side SDK for Node.js backends."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:nextjs"
    relation: "works_with"
    source_version_range: ">=20.0"
    target_version_range: ">=14.0"
    conditions: "Use inside Route Handlers or Server Actions; read raw request.text() for webhook signature verification."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:cloudflare-workers"
    relation: "works_with"
    source_version_range: ">=20.0"
    target_version_range: null
    conditions: "Supports Fetch HTTP client and async constructEventAsync for edge/WebCrypto runtimes."
    status: "verified"
    evidence_ids:
      - "ev-001"
security:
  execution_model: "remote_api"
  osv_ecosystem: "npm"
  openssf_scorecard: 7.2
  permissions_required:
    - "network_outbound"
    - "secret_api_key"
  trust_notes: "Never expose STRIPE_SECRET_KEY to browser bundles. Always verify webhook signatures with constructEvent/constructEventAsync against the raw request body."
evidence:
  - id: "ev-001"
    claim: "stripe/stripe-node repository confirms MIT license and CHANGELOG version 23.0.1 (2026-10-22)."
    source_url: "https://github.com/stripe/stripe-node"
    source_tier: "tier1_official_primary"
    version_scope: "23.0.1"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Stripe official pricing page documents transaction-based payment and billing fees."
    source_url: "https://stripe.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official changelog or releases page for Stripe Node SDK lists versioned releases and changes."
    source_url: "https://github.com/stripe/stripe-node/blob/master/CHANGELOG.md"
    source_tier: "tier1_official_primary"
    version_scope: "23.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official documentation for Stripe Node SDK describes setup, features, and usage workflows."
    source_url: "https://docs.stripe.com/api"
    source_tier: "tier1_official_primary"
    version_scope: "23.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:stripe-node: pricing.tiers (source: https://stripe.com/pricing).'
    source_url: https://stripe.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Regional card processing fees, Stripe Tax rates, and Billing add-on percentages vary by country and contract; verify on stripe.com/pricing."
spec:
  package_ecosystem: "npm"
  package_name: "stripe"
  install_command: "npm install stripe"
  module_formats:
    - "esm"
    - "cjs"
  runtime_requirements: "Node.js or Web Fetch / WebCrypto compatible runtime"
  tree_shakeable: false
  typescript_types: "bundled"
  zero_dependencies: true
---

# Stripe Node SDK

## Overview
`stripe` (`stripe/stripe-node`) is the official Node.js and TypeScript server SDK for integrating Stripe payments, SaaS subscriptions, Customer Portal, Checkout Sessions, Connect marketplaces, and cryptographic webhook verification.

## When to use
- Multi-tenant SaaS applications requiring recurring subscriptions, metered billing, customer portals, and automated webhook syncing into PostgreSQL.
- Backend APIs running on Node.js, Next.js Route Handlers, Hono, or Cloudflare Workers.

## When to avoid
- Teams specifically requiring a Merchant of Record (MoR) to act as the legal seller of record for global VAT/sales tax.
- Client-side browser code (use Stripe.js / Elements in the browser and keep `stripe` strictly server-side).

## Installation and setup
```bash
npm install stripe
```

## Configuration and usage
```typescript
import Stripe from "stripe";

const stripe = new Stripe(process.env["STRIPE_SECRET_KEY"] ?? "");

export async function verifyWebhook(rawBody: string, sig: string) {
  return stripe.webhooks.constructEventAsync(
    rawBody,
    sig,
    process.env["STRIPE_WEBHOOK_SECRET"] ?? "",
  );
}
```

## Limitations and trade-offs
- **Webhook idempotency required:** Stripe may retry webhook events for up to three days; persist processed `event.id` keys in your database to make handlers idempotent.
- **API version pinning:** SDK major versions pin specific Stripe API dates; review `CHANGELOG.md` before major upgrades.

## Security and trust
- Keep `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` strictly in server environment variables.
- Always pass the unparsed raw request body to `stripe.webhooks.constructEvent` / `constructEventAsync`.

## Version notes
- Latest verified stable release is `23.0.1` (released 2026-10-22).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license and v23.0.1 release | stripe/stripe-node GitHub | 2026-12-01 |
| `ev-002` | Transaction-based payment and billing fees | stripe.com/pricing | 2026-12-01 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Country-specific card processing and Stripe Billing add-on fees vary by region and contract; check `https://stripe.com/pricing`.
