---
schema_version: "2.0.0"
id: "tech:braintree"
record_revision: 1
kind: "library"
name: "Braintree"
aliases:
  - "Braintree Node SDK"
  - "braintree"
summary: "Braintree server SDK library for tokenizing payment methods and processing card, PayPal, Venmo, and Apple Pay transactions through Braintree Drop-in and Hosted Fields."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["payments", "api-first", "javascript", "typescript", "nodejs"]
maintainer: {name: "Braintree (PayPal)", type: "company", url: "https://developer.paypal.com/braintree"}
external_ids: {github_repo: "braintree/braintree_node", npm_package: "braintree", purl: "pkg:npm/braintree"}
links: {official_site: "https://developer.paypal.com/braintree", documentation: "https://developer.paypal.com/braintree/docs", repository: "https://github.com/braintree/braintree_node", changelog: null, pricing: "https://www.braintreepayments.com/products-and-features", security_advisories: null}
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "SDK use is free; Braintree charges per-transaction processing fees. Verify current interchange-plus rates on the official product page."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Standard merchants: 2.89% + 0.29 USD per card/third-party digital wallet transaction; additional 1% for non-USD or foreign-issued cards.'
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["JavaScript", "TypeScript"]
software_status: {state: "active", replaced_by: null, note: "Official server SDK for the Braintree gateway (a PayPal service); hosted processing terms govern transactions."}
verification: {status: "partially_verified", last_verified_at: "2026-12-11", review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.41.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-05-01"},{"major":"1","status":"eol","released_at":"2012-02-10","snapshot_path":"knowledge/versions/tech-braintree/1.md","migration_url":"https://registry.npmjs.org/braintree"},{"major":"2","status":"unknown","released_at":"2017-02-09"},{"major":"3","status":"current","released_at":"2020-09-15"}]}
fit:
  use_when:
    - {statement: "Checkouts that want Drop-in/Hosted Fields plus PayPal, Venmo, and Apple Pay acceptance behind one gateway tokenization flow.", evidence_ids: ["ev-002"]}
    - {statement: "Node services creating transactions, managing vaulted payment methods, and handling Braintree webhooks.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Teams standardising on Stripe Billing/Connect primitives rather than a gateway-plus-wallet model.", evidence_ids: ["ev-002"]}
    - {statement: "Pure client-side tokenization without a server gateway component.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "PCI scope shrinks with Hosted Fields/Drop-in iframes but vault, webhook, and settlement ops remain yours to reconcile.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:stripe-node", relation: "alternative_to", status: "conditional", conditions: "Both process online payments from Node; Braintree is strongest when PayPal/Venmo/Apple Pay wallet acceptance is required through Drop-in.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nodejs", relation: "works_with", status: "verified", conditions: "The Braintree Node SDK runs in Node.js server applications to tokenize-adjacent flows and create transactions.", evidence_ids: ["ev-002"]}
  - target_id: tech:xml2js
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_outbound", "secret_api_key"]
  trust_notes: "Keep merchant private keys server-side; client tokens are safe for browsers but gateway credentials are not."
evidence:
  - {id: "ev-001", claim: "The braintree/braintree_node repository is the official Braintree Node.js library for server-side payment processing.", source_url: "https://github.com/braintree/braintree_node", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Braintree official developer docs describe Drop-in/Hosted Fields tokenization, transactions, webhooks, and sandbox testing.", source_url: "https://developer.paypal.com/braintree/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms braintree latest stable version 3.41.1 and license MIT (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/braintree","source_tier":"tier2_registry_advisory","version_scope":"3.41.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:braintree: versions.tracked_majors (source: https://registry.npmjs.org/braintree).'
    source_url: https://registry.npmjs.org/braintree
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:xml2js for tech:braintree: npm registry dependencies of braintree@3.41.1: 0.5.0 (source: https://registry.npmjs.org/braintree).'
    source_url: https://registry.npmjs.org/braintree
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/braintree). npm time: major 0 last published 2012-02-01; major 2 first published 2015-12-02; zero publishes since || npm time: major 1 last publi…'
    source_url: https://registry.npmjs.org/braintree
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: context draft applied to tech:braintree: pricing.tiers (source: https://www.paypal.com/us/enterprise/paypal-braintree-fees).'
    source_url: https://www.paypal.com/us/enterprise/paypal-braintree-fees
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact SDK licence text in the repository was not pinned in this revision; hosted Braintree terms govern processing."
  - "Current per-transaction and gateway fee schedules were not pinned; verify on the official Braintree site."
spec:
  package_ecosystem: npm
  package_name: braintree
  install_command: npm install braintree
  module_formats: ["cjs"]
  typescript_types: bundled
---

# Braintree

## Overview
Braintree is PayPal's gateway/SDK family. The Node server SDK generates client tokens for Drop-in/Hosted Fields, vaults payment methods, creates and settles transactions across cards and wallets, and manages subscriptions and webhooks.

## When to use
- Checkouts that want Drop-in/Hosted Fields plus PayPal, Venmo, and Apple Pay acceptance behind one gateway tokenization flow.
- Node services creating transactions, managing vaulted payment methods, and handling Braintree webhooks.

## When to avoid
- Teams standardising on Stripe Billing/Connect primitives rather than a gateway-plus-wallet model.
- Pure client-side tokenization without a server gateway component.

## Installation and setup
```bash
npm install braintree
```

## Configuration and usage
Minimal usage:

```typescript
import braintree from "braintree";

const gateway = new braintree.BraintreeGateway({
  environment: braintree.Environment.Sandbox,
  merchantId: process.env.BRAINTREE_MERCHANT_ID ?? "",
  publicKey: process.env.BRAINTREE_PUBLIC_KEY ?? "",
  privateKey: process.env.BRAINTREE_PRIVATE_KEY ?? "",
});
const { clientToken } = await gateway.clientToken.generate({});
await gateway.transaction.sale({
  amount: "10.00",
  paymentMethodNonce: "fake-valid-nonce",
  options: { submitForSettlement: true },
});
```

## Limitations and trade-offs
- PCI scope shrinks with Hosted Fields/Drop-in iframes but vault, webhook, and settlement ops remain yours to reconcile.
- Wallet availability (Venmo/Apple Pay domains) needs per-domain setup and testing outside the server SDK.
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Keep merchant private keys server-side; client tokens are safe for browsers but gateway credentials are not.
- Verify webhook signatures and reconcile settled transaction IDs before fulfilment or subscription renewal.
- Official documentation: https://developer.paypal.com/braintree/docs

## Version notes
- Pin the braintree npm major; review CHANGELOG.md in braintree/braintree_node before major upgrades.
- `latest_stable` is intentionally null in this revision (partially_verified, 2026-12-11); confirm the current release on the official repository/docs before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The braintree/braintree_node repository is the official Braintree Node.js library for server-side payment processing. | https://github.com/braintree/braintree_node | 2026-12-11 |
| `ev-002` | Braintree official developer docs describe Drop-in/Hosted Fields tokenization, transactions, webhooks, and sandbox testing. | https://developer.paypal.com/braintree/docs | 2026-12-11 |

**Unknowns:** Exact SDK licence text in the repository was not pinned in this revision; hosted Braintree terms govern processing. Current per-transaction and gateway fee schedules were not pinned; verify on the official Braintree site.
