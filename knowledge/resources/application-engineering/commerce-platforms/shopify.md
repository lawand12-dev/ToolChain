---
schema_version: "2.0.0"
id: "tech:shopify"
record_revision: 2
kind: "cloud_service"
name: "Shopify"
aliases: ["Shopify platform"]
summary: "Managed SaaS commerce platform for online stores with hosted storefronts, checkout, payments, apps, and Admin, Storefront, and Liquid APIs for customisation."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["managed-saas", "api-first", "payments", "fullstack"]
maintainer: {name: "Shopify", type: "company", url: "https://www.shopify.com"}
links: {official_site: "https://www.shopify.com", documentation: "https://shopify.dev/docs", repository: null, changelog: null, pricing: "https://www.shopify.com/pricing", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Shopify is a paid subscription SaaS with plan, app, and transaction costs; confirm current plan pricing before budgeting."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Basic
      price_usd_month: 39
      summary: Full-featured online store, unlimited products, 10 inventory locations, no additional staff accounts, 1% back on sales up to $5,000
    - name: Grow
      price_usd_month: 105
      summary: Full-featured online store, unlimited products, 10 inventory locations, 5 additional staff accounts, 1% back on sales up to $7,500
    - name: Advanced
      price_usd_month: 399
      summary: Full-featured online store, unlimited products, 10 inventory locations, 15 additional staff accounts, 1% back on sales up to $10,000
    - name: Plus
      price_usd_month: 2300
      summary: Full-featured online store, unlimited products, 200 inventory locations, unlimited staff accounts, unlimited catalogs, custom checkout and API limits
platforms: ["cloud", "browser"]
languages: ["Liquid", "JavaScript", "GraphQL"]
software_status:
  state: "active"
  replaced_by: null
  note: "Shopify is a continuously updated managed SaaS; APIs and plans change by release train and plan tier."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You want a hosted store with checkout, payments, and admin operations handled by Shopify instead of self-hosted servers.", evidence_ids: ["ev-002"]}
    - {statement: "Your customisations fit Shopify themes, apps, and Admin, Storefront, or Functions APIs without owning the commerce database.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require self-hosting the commerce platform and database inside your own infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "Your commerce logic cannot fit Shopify APIs, app limits, or checkout customisation rules.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Shopify removes hosting and checkout operations, traded against vendor-governed data, plan costs, and platform constraints.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:stripe-node", relation: "alternative_to", status: "conditional", conditions: "Stripe Node is a payments SDK and API; Shopify is a full hosted commerce platform including checkout and payments.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:graphql", relation: "works_with", status: "conditional", conditions: "Shopify Admin and Storefront integrations use GraphQL APIs alongside REST endpoints.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:medusa", relation: "alternative_to", conditions: "Both are commerce platforms with store APIs, Shopify as a hosted SaaS platform and Medusa as an open-source headless commerce backend.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_shopify_store", "api_credentials", "oauth_app_installation"]
  trust_notes: "Keep Shopify access tokens server-side, scope app OAuth permissions minimally, verify webhook HMAC signatures, and rotate tokens on staff changes."
evidence:
  - {id: "ev-001", claim: "Shopify presents its hosted commerce platform and pricing on shopify.com as a proprietary subscription SaaS product.", source_url: "https://www.shopify.com/pricing", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Shopify developer documentation covers Admin and Storefront APIs, themes and Liquid, apps, checkout and payments integrations, and webhooks.", source_url: "https://shopify.dev/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: context draft applied to tech:shopify: pricing.tiers (source: https://www.shopify.com/pricing).'
    source_url: https://www.shopify.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact current plan prices, transaction fees, and app charges were not verified in this revision; check shopify.com/pricing."
  - "Exact API version deprecation schedule in force was not pinned in this revision; check Shopify developer changelog."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["GraphQL Admin API", "GraphQL Storefront API", "REST APIs"]
  auth_methods: ["OAuth 2.0", "Admin API access tokens", "Customer Account API"]
---

# Shopify

## Overview
Shopify is a managed SaaS commerce platform.
Merchants run hosted storefronts, checkout, catalog, and orders in Shopify.
Themes use Liquid templating while apps extend behaviour through APIs.
Developer surfaces include Admin and Storefront APIs and webhooks.
Payments, taxes, and fulfilment integrate through the platform ecosystem.

## When to use
- Stores wanting hosted checkout, payments, and admin without servers.
- Merchants customising themes and installing apps from the ecosystem.
- Headless storefronts consuming Storefront APIs from custom frontends.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Self-hosted commerce where you must own the database and code.
- Deep custom checkout or data-model changes outside Shopify APIs.
- Merchants unwilling to accept SaaS plan and transaction costs.
- Regulated setups requiring data residency the plan cannot provide.

## Installation and setup
Shopify is provisioned as a hosted store, not installed locally.
Create the store, choose a plan, then build with Shopify CLI for themes and apps:

```bash
npm install -g @shopify/cli@latest
shopify theme dev
shopify app dev
```

## Configuration and usage
Call the GraphQL Admin API with a scoped access token from server code:

```bash
curl -X POST "https://your-store.myshopify.com/admin/api/2026-10/graphql.json" \
  -H "Content-Type: application/json" \
  -H "X-Shopify-Access-Token: $SHOPIFY_ADMIN_TOKEN" \
  -d '{"query":"{ shop { name myshopifyDomain } }"}'
```

Pin an API version and handle deprecation notices from Shopify.

## Limitations and trade-offs
- Vendor platform limits customisation outside themes, apps, and APIs.
- Subscription, app, and transaction costs scale with the business.
- Data access and portability are governed by Shopify plans and exports.
- API versions deprecate on Shopify's schedule, forcing periodic updates.

## Security and trust
- Keep Admin API tokens server-side and scope OAuth grants minimally.
- Verify every webhook HMAC signature before acting on events.
- Restrict staff accounts with least-privilege roles in Shopify admin.
- Pricing claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Shopify APIs use dated versions with scheduled deprecations.
- Pin the API version in every client and test upgrades early.
- Exact plan pricing is not pinned where unverified; see Unknowns.
- Check the Shopify developer changelog before each upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Shopify pricing presents a proprietary paid subscription SaaS. | https://www.shopify.com/pricing | 2026-12-11 |
| `ev-002` | Shopify docs cover Admin/Storefront APIs, themes, apps, and webhooks. | https://shopify.dev/docs | 2026-12-11 |

**Unknowns:** Exact current plan prices, transaction fees, and app charges were not verified in this revision; check shopify.com/pricing. Exact API version deprecation schedule in force was not pinned in this revision; check Shopify developer changelog.
