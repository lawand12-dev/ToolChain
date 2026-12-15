---
schema_version: "2.0.0"
id: "tech:paypal"
record_revision: 2
kind: "library"
name: "PayPal SDK"
aliases:
  - "PayPal Checkout SDK"
  - "@paypal/checkout-server-sdk"
summary: "PayPal server SDK library for creating and capturing PayPal Checkout orders, managing payments, subscriptions hooks, and webhooks from Node.js backends."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["payments", "api-first", "typescript", "javascript", "nodejs"]
maintainer: {name: "PayPal", type: "company", url: "https://developer.paypal.com"}
external_ids: {github_repo: "paypal/CheckoutNodeJs", npm_package: "@paypal/checkout-server-sdk"}
links: {official_site: "https://developer.paypal.com", documentation: "https://developer.paypal.com/docs/api/checkout/", repository: "https://github.com/paypal/CheckoutNodeJs", changelog: null, pricing: "https://developer.paypal.com/home", security_advisories: null}
license:
  spdx: LicenseRef-PayPal-SDK-License
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "SDK use is free; PayPal charges merchant processing fees per transaction (rates vary by country/product). Verify on paypal.com business pricing."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Standard All Other Commercial Transactions rate: 3.49% + 0.49 USD fixed fee per transaction.'
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["TypeScript", "JavaScript"]
software_status: {state: "active", replaced_by: null, note: "Official server-side SDK for PayPal Checkout; the payment service itself is hosted by PayPal."}
verification: {status: "partially_verified", last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.0.3", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2019-02-04"}]}
fit:
  use_when:
    - {statement: "Node.js backends offering PayPal Checkout (PayPal balance, cards, and local payment methods) with server-side order capture.", evidence_ids: ["ev-002"]}
    - {statement: "Marketplaces/checkouts that need PayPal order APIs and webhook verification alongside card-based providers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Browser-only integration needs without a server component (use the JS SDK/Buttons client-side instead).", evidence_ids: ["ev-002"]}
    - {statement: "Products needing a single global card/subscription API where Stripe Billing-style tooling is the deciding factor.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Region/product availability and fee schedules differ by country; checkout eligibility must be checked per market.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:stripe-node", relation: "alternative_to", status: "conditional", conditions: "Both are payment server SDKs; Stripe is API-first cards/subscriptions, PayPal competes on PayPal wallet and branded checkout rails.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nodejs", relation: "works_with", status: "verified", conditions: "The Checkout SDK runs in Node.js server applications that create and capture PayPal orders.", evidence_ids: ["ev-002"]}
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The PayPal TypeScript Server SDK provides TypeScript server applications access to PayPal REST APIs such as Orders."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: local_code
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_outbound", "secret_api_key"]
  trust_notes: "Keep PayPal client secret server-side; only the client ID belongs in browser code."
evidence:
  - {id: "ev-001", claim: "PayPal official Checkout API documentation describes creating, approving, and capturing orders and verifying webhook events server-side.", source_url: "https://developer.paypal.com/docs/api/checkout/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "PayPal developer site provides the Checkout Node.js SDK repository and integration guides for server-side order capture.", source_url: "https://github.com/paypal/CheckoutNodeJs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official PayPal TypeScript Server SDK releases page publishes the PayPal TypeScript Server SDK releases.", source_url: "https://github.com/paypal/PayPal-TypeScript-Server-SDK/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official PayPal TypeScript Server SDK repository provides integration access to the PayPal REST APIs through Orders, Payments, and Vault controllers."
    source_url: "https://github.com/paypal/PayPal-TypeScript-Server-SDK"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official PayPal TypeScript Server SDK LICENSE file states the license terms for the PayPal Server SDK."
    source_url: "https://raw.githubusercontent.com/paypal/PayPal-TypeScript-Server-SDK/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:paypal: pricing.tiers (source: https://www.paypal.com/us/business/paypal-business-fees).'
    source_url: https://www.paypal.com/us/business/paypal-business-fees
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-007"
    claim: "Official PayPal TypeScript Server SDK README describes a TypeScript SDK providing integration access to the PayPal REST APIs, including the Orders API."
    source_url: "https://raw.githubusercontent.com/paypal/PayPal-TypeScript-Server-SDK/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact SDK repository licence text was not pinned in this revision; the hosted PayPal service terms govern processing."
  - "Country-specific merchant fee schedules were not pinned; verify on official PayPal business pricing."
spec:
  package_ecosystem: npm
  package_name: "@paypal/checkout-server-sdk"
  install_command: npm install @paypal/checkout-server-sdk
  module_formats: ["cjs", "esm"]
  typescript_types: bundled
---

# PayPal SDK

## Overview
The PayPal Checkout server SDK wraps PayPal's Orders v2 API for Node.js. Server code creates orders, buyers approve them in PayPal's hosted checkout (or via Buttons), and the server captures payment after approval, handling webhooks for asynchronous settlement events.

## When to use
- Node.js backends offering PayPal Checkout (PayPal balance, cards, and local payment methods) with server-side order capture.
- Marketplaces/checkouts that need PayPal order APIs and webhook verification alongside card-based providers.

## When to avoid
- Browser-only integration needs without a server component (use the JS SDK/Buttons client-side instead).
- Products needing a single global card/subscription API where Stripe Billing-style tooling is the deciding factor.

## Installation and setup
```bash
npm install @paypal/checkout-server-sdk
```

## Configuration and usage
Minimal usage:

```typescript
import * as paypal from "@paypal/checkout-server-sdk";

const environment = new paypal.core.SandboxEnvironment(
  process.env.PAYPAL_CLIENT_ID ?? "",
  process.env.PAYPAL_CLIENT_SECRET ?? "",
);
const client = new paypal.core.PayPalHttpClient(environment);
const request = new paypal.orders.OrdersCreateRequest();
request.prefer("return=representation");
request.requestBody({
  intent: "CAPTURE",
  purchase_units: [{ amount: { currency_code: "USD", value: "10.00" } }],
});
const order = await client.execute(request);
```

## Limitations and trade-offs
- Region/product availability and fee schedules differ by country; checkout eligibility must be checked per market.
- Sandbox/live credential management and webhook endpoint verification add operational surface versus redirect-only flows.
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Keep PayPal client secret server-side; only the client ID belongs in browser code.
- Verify webhook signatures with PayPal APIs and reconcile captured order IDs in your database before fulfilment.
- Official documentation: https://developer.paypal.com/docs/api/checkout/

## Version notes
- Pin the SDK major version; PayPal evolves Checkout APIs with dated deprecations, so review the SDK changelog before upgrading.
- `latest_stable` is intentionally null in this revision (partially_verified, 2026-12-11); confirm the current release on the official repository/docs before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | PayPal official Checkout API documentation describes creating, approving, and capturing orders and verifying webhook events server-side. | https://developer.paypal.com/docs/api/checkout/ | 2026-12-11 |
| `ev-002` | PayPal developer site provides the Checkout Node.js SDK repository and integration guides for server-side order capture. | https://github.com/paypal/CheckoutNodeJs | 2026-12-11 |

**Unknowns:** Exact SDK repository licence text was not pinned in this revision; the hosted PayPal service terms govern processing. Country-specific merchant fee schedules were not pinned; verify on official PayPal business pricing.
