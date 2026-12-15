---
schema_version: "2.0.0"
id: "tech:saleor"
record_revision: 2
kind: "framework"
name: "Saleor"
aliases: ["Saleor commerce"]
summary: "Open-source headless commerce platform in Python and Django on PostgreSQL, exposing a GraphQL-first API for storefronts, channels, and composable extensions."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["open-source", "self-hosted", "api-first", "python", "postgresql", "graphql", "payments"]
maintainer: {name: "Saleor", type: "company", url: "https://saleor.io"}
external_ids: {github_repo: "saleor/saleor"}
links: {official_site: "https://saleor.io", documentation: "https://docs.saleor.io/", repository: "https://github.com/saleor/saleor", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "BSD-3-Clause open-source core; Saleor Cloud hosting and enterprise offerings are paid, with current tiers not verified here."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Sandboxes
      price_usd_month: 0
      summary: Forever Free; free development sandboxes with the full Saleor API.
    - name: Select
      price_usd_month: 1599
      summary: '$1,599/month; up to $200,000 GMV monthly, then 0.8% from orders exceeding GMV. Annual option: $15,990 paid annually.'
    - name: Volume
      price_usd_month: 3999
      summary: '$3,999/month; up to $1,000,000 GMV monthly, then 0.4% from orders exceeding GMV. Annual option: $39,990 paid annually.'
    - name: Enterprise
      price_usd_month: null
      summary: Negotiable/custom pricing; best unit economics for scale.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Saleor core is BSD-3-Clause open source; dashboard, storefront examples, and cloud services version separately."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.23.54"
  lts: null
  tracked_majors:
    - major: '3'
      status: current
      released_at: "2024-12-02"
fit:
  use_when:
    - {statement: "You are a Python/Django team building headless commerce with a GraphQL-only API on PostgreSQL.", evidence_ids: ["ev-002"]}
    - {statement: "Your storefronts are separate applications and extensions in any language consume Saleor over GraphQL APIs and webhooks.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need REST-first commerce APIs or a built-in themed storefront rendered by the platform.", evidence_ids: ["ev-002"]}
    - {statement: "You want a managed SaaS store with no Python, PostgreSQL, or upgrade operations to run.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Saleor is GraphQL-first and composable, traded against bringing your own storefronts and operating the Django backend.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:postgresql", relation: "requires", status: "verified", conditions: "Saleor stores commerce data in PostgreSQL.", evidence_ids: ["ev-002"]}
  - target_id: "tech:medusa"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Saleor and Medusa are both open-source headless commerce platforms; Saleor is Python/Django while Medusa is TypeScript-first."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
  - {target_id: "tech:django", relation: "works_with", status: "conditional", conditions: "Saleor is built on Django; teams extending core behaviour work within the Django project.", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_listen", "database_access", "persistent_storage"]
  trust_notes: "Saleor staff permissions and app tokens control orders and payments: scope tokens minimally, verify webhooks, keep secrets in env config, and patch Python dependencies."
evidence:
  - {id: "ev-001", claim: "Saleor is distributed under the BSD 3-Clause License in the saleor/saleor repository on GitHub.", source_url: "https://github.com/saleor/saleor", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Saleor material presents Saleor as an open-source headless commerce platform built on Python, Django, and PostgreSQL with a GraphQL API and app extensions.", source_url: "https://saleor.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official saleor/saleor release 3.23.54 confirms latest stable version 3.23.54 published 2026-12-11.", source_url: "https://github.com/saleor/saleor/releases/tag/3.23.54", source_tier: "tier1_official_primary", version_scope: "3.23.54", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official saleor/saleor releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/saleor/saleor/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Medusa documentation describes Medusa as an open-source headless commerce platform."
    source_url: "https://docs.medusajs.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:saleor: pricing.tiers (source: https://saleor.io/pricing).'
    source_url: https://saleor.io/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable Saleor patch version was not verified in this revision; check official Saleor releases."
  - "Exact Docker Compose quickstart commands and Saleor Cloud pricing were not pinned in this revision."
spec:
  domain: "headless_ecommerce_platform"
  primary_languages: ["Python"]
  rendering_or_execution_model: "Django headless commerce backend exposing GraphQL APIs for separate storefronts over PostgreSQL"
  install_command: "docker compose up (in a Saleor checkout; see body)"
  routing_model: "graphql_api_only"
  deployment_targets: ["linux", "macos", "windows", "cloud"]
  built_in_capabilities: ["catalog", "channels", "orders", "payments", "apps_and_extensions", "graphql_api", "webhooks"]
  starter_cli: null
---

# Saleor

## Overview
Saleor is an open-source headless commerce platform.
It is written in Python with Django and stores data in PostgreSQL.
Storefronts are separate applications consuming a GraphQL-first API.
Channels support omnichannel and B2B selling patterns.
Apps and extensions in any language integrate through APIs and webhooks.

## When to use
- Python teams building GraphQL-first headless commerce backends.
- Products running multiple storefronts on one commerce core.
- B2B and omnichannel stores needing channels and composable apps.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- REST-first integrations that cannot adopt GraphQL APIs.
- Teams wanting a platform-rendered themed storefront included.
- Fully managed SaaS operations with no backend to run.
- Non-Python teams unwilling to operate a Django service.

## Installation and setup
Run Saleor from a checkout with Docker per official installation docs:

```bash
git clone https://github.com/saleor/saleor.git
cd saleor
docker compose up
# configure PostgreSQL and env vars, then migrate per official docs
```

Follow the current Saleor installation guide for images, migrations, and seeds.

## Configuration and usage
Query products through the GraphQL Storefront API:

```graphql
query Products {
  products(first: 10, channel: "default-channel") {
    edges {
      node {
        id
        name
        slug
        pricing {
          priceRange {
            start { gross { amount currency } }
          }
        }
      }
    }
  }
}
```

Send requests to the Saleor GraphQL endpoint with channel-aware arguments.

## Limitations and trade-offs
- GraphQL-only APIs are a firm architectural commitment for integrations.
- Storefronts, dashboard hosting, and apps are yours to build and run.
- Self-hosting means Django upgrades, migrations, and PostgreSQL operations.
- Cloud and enterprise offerings sit outside the BSD-3-Clause core.

## Security and trust
- Scope staff permissions and app tokens to least privilege per app.
- Verify webhook signatures and keep tokens server-side only.
- Keep database credentials and secrets in environment configuration.
- License claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Saleor versions semantically with GraphQL schema evolution policies.
- Pin core, dashboard, and storefront versions that interoperate.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Test GraphQL schema and migration changes in staging first.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Saleor is BSD-3-Clause licensed in saleor/saleor. | https://github.com/saleor/saleor | 2026-12-11 |
| `ev-002` | Saleor is a Python/Django/PostgreSQL headless commerce platform. | https://saleor.io/ | 2026-12-11 |

**Unknowns:** Exact latest stable Saleor patch version was not verified in this revision; check official Saleor releases. Exact Docker Compose quickstart commands and Saleor Cloud pricing were not pinned in this revision.
