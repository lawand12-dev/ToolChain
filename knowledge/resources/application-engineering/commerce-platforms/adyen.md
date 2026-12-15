---
schema_version: "2.0.0"
id: "tech:adyen"
record_revision: 2
kind: "library"
name: "Adyen"
aliases:
  - "Adyen Node API Library"
  - "@adyen/api-library"
summary: "Adyen official Node.js/TypeScript API library for Checkout, Payments, Recurring, Management, and webhook (HMAC) handling across Adyen's global payment platform."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["payments", "api-first", "typescript", "javascript", "nodejs"]
maintainer: {name: "Adyen", type: "company", url: "https://www.adyen.com"}
external_ids: {context7_id: "/Adyen/adyen-node-api-library", github_repo: "Adyen/adyen-node-api-library", npm_package: "@adyen/api-library"}
links: {official_site: "https://www.adyen.com", documentation: "https://docs.adyen.com/development-resources/libraries/", repository: "https://github.com/Adyen/adyen-node-api-library", changelog: null, pricing: "https://www.adyen.com/pricing", security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "MIT-licensed SDK; Adyen charges per-transaction and platform fees. Verify current rates on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Per transaction: $0.13 + Interchange++ + 0.60% for cards (method-dependent variants shown); pay per transaction, no setup or monthly fees.'
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["TypeScript", "JavaScript"]
software_status: {state: "active", replaced_by: null, note: "MIT-licensed client library for Adyen's hosted payments platform; processing itself is usage-priced."}
verification: {status: "partially_verified", last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "32.3.0", lts: null, tracked_majors: [{"major": "32", "status": "current", "released_at": "2026-07-15"}]}
fit:
  use_when:
    - {statement: "Global/enterprise checkouts needing Adyen Checkout, stored payment methods, and unified offline+online commerce.", evidence_ids: ["ev-002"]}
    - {statement: "Node services verifying webhook HMAC signatures and reconciling Adyen notifications before fulfilment.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Small SaaS billing setups where Stripe Billing/Checkout primitives are sufficient and simpler.", evidence_ids: ["ev-002"]}
    - {statement: "Client-side card collection without redirect/component flows (PCI still applies to raw card data).", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Adyen's API surface is broad (Checkout, Terminal, Management, Recurring): pin only the modules you use and review versioned releases.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:stripe-node", relation: "alternative_to", status: "conditional", conditions: "Both are global payment platforms with Node SDKs; Adyen targets enterprise/global acquiring and unified commerce, Stripe targets API-first SaaS billing.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nodejs", relation: "works_with", status: "verified", conditions: "The Adyen API library runs in Node.js servers using its built-in HTTP client for Adyen APIs.", evidence_ids: ["ev-002"]}
  - target_id: "tech:npm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Adyen Node.js library is installed from npm as @adyen/api-library per the official README."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: local_code
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_outbound", "secret_api_key"]
  trust_notes: "Keep API keys and HMAC keys server-side; validate webhook signatures with the HmacValidator on every notification."
evidence:
  - {id: "ev-001", claim: "The Adyen/adyen-node-api-library repository is the official MIT-licensed Adyen API library for Node.js.", source_url: "https://github.com/Adyen/adyen-node-api-library", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Adyen official library docs describe server-side API libraries, managed package installs, and test payment requests.", source_url: "https://docs.adyen.com/development-resources/libraries/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official Adyen/adyen-node-api-library release v32.3.0 confirms latest stable version 32.3.0.", source_url: "https://github.com/Adyen/adyen-node-api-library/releases/tag/v32.3.0", source_tier: "tier1_official_primary", version_scope: "32.3.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official Adyen/adyen-node-api-library releases page publishes the 32.x release history used for tracked majors.", source_url: "https://github.com/Adyen/adyen-node-api-library/releases", source_tier: "tier1_official_primary", version_scope: "32.x", observed_at: "2026-12-15"}
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:adyen: pricing.tiers (source: https://www.adyen.com/pricing).'
    source_url: https://www.adyen.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official Adyen Node.js API library README installs the package with npm install --save @adyen/api-library."
    source_url: "https://raw.githubusercontent.com/Adyen/adyen-node-api-library/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Current per-transaction, scheme, and platform fees were not pinned; verify on the official pricing page."
  - "Terminal API local-communication requirements vary by device setup and were not pinned in this revision."
spec:
  package_ecosystem: npm
  package_name: "@adyen/api-library"
  install_command: npm install @adyen/api-library
  module_formats: ["esm", "cjs"]
  typescript_types: bundled
---

# Adyen

## Overview
Adyen's Node API library is the official TypeScript/JavaScript client for its payments platform. It covers Checkout and classic payment initiation, recurring tokens, management APIs, and terminal APIs, plus HMAC validation helpers for webhook notifications.

## When to use
- Global/enterprise checkouts needing Adyen Checkout, stored payment methods, and unified offline+online commerce.
- Node services verifying webhook HMAC signatures and reconciling Adyen notifications before fulfilment.

## When to avoid
- Small SaaS billing setups where Stripe Billing/Checkout primitives are sufficient and simpler.
- Client-side card collection without redirect/component flows (PCI still applies to raw card data).

## Installation and setup
```bash
npm install @adyen/api-library
```

## Configuration and usage
Minimal usage:

```typescript
import { AdyenConfig, CheckoutAPI, HmacValidator } from "@adyen/api-library";

const config = new AdyenConfig();
config.apiKey = process.env.ADYEN_API_KEY ?? "";
const checkout = new CheckoutAPI(config);
const payments = await checkout.PaymentsApi.payments({
  amount: { currency: "EUR", value: 1000 },
  merchantAccount: process.env.ADYEN_MERCHANT_ACCOUNT ?? "",
  paymentMethod: { type: "card", number: "4111111111111111", expiryMonth: "03", expiryYear: "2030", holderName: "Ada Lovelace", cvc: "737" },
  reference: "order-123",
});
```

## Limitations and trade-offs
- Adyen's API surface is broad (Checkout, Terminal, Management, Recurring): pin only the modules you use and review versioned releases.
- Merchant account, API credential, and webhook HMAC setup per environment is required before go-live.
- Generated SDK clients follow Adyen service releases; major SDK bumps can carry method renames.
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Keep API keys and HMAC keys server-side; validate webhook signatures with the HmacValidator on every notification.
- Use Adyen's hosted Components/Drop-in for card data where possible to keep PCI scope minimal.
- Official documentation: https://docs.adyen.com/development-resources/libraries/

## Version notes
- Pin the @adyen/api-library major; Adyen generates SDKs per service version, so check releases before upgrading.
- `latest_stable` is intentionally null in this revision (partially_verified, 2026-12-11); confirm the current release on the official repository/docs before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The Adyen/adyen-node-api-library repository is the official MIT-licensed Adyen API library for Node.js. | https://github.com/Adyen/adyen-node-api-library | 2026-12-11 |
| `ev-002` | Adyen official library docs describe server-side API libraries, managed package installs, and test payment requests. | https://docs.adyen.com/development-resources/libraries/ | 2026-12-11 |

**Unknowns:** Current per-transaction, scheme, and platform fees were not pinned; verify on the official pricing page. Terminal API local-communication requirements vary by device setup and were not pinned in this revision.
