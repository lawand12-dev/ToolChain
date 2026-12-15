---
schema_version: "2.0.0"
id: "tech:strapi"
record_revision: 2
kind: "cloud_service"
name: "Strapi"
aliases: []
summary: "Open-source headless CMS built on Node.js for modeling content types and exposing REST and GraphQL content APIs with an admin panel."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["open-source", "self-hosted", "api-first", "javascript", "nodejs", "typescript"]
maintainer: {name: "Strapi", type: "company", url: "https://strapi.io"}
external_ids: {github_repo: "strapi/strapi"}
links: {official_site: "https://strapi.io", documentation: "https://docs.strapi.io", repository: "https://github.com/strapi/strapi", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Open-source self-hosted core under MIT; Strapi Cloud hosting and Enterprise features are paid, with current tiers not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Starter
      price_usd_month: 35
      summary: $35 per project / month; 100k API requests, 50 GB asset storage, and 50 GB asset bandwidth.
    - name: Pro
      price_usd_month: 90
      summary: $90 per project / month; 1M API requests, 250 GB asset storage, and 500 GB asset bandwidth.
    - name: Business
      price_usd_month: 450
      summary: $450 per project / month; 10M API requests, 1,000 GB asset storage, and 1,000 GB asset bandwidth.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.66.0"
  lts: null
  tracked_majors:
    - major: '4'
      status: eol
      released_at: '2022-11-30'
      eol_at: '2026-06-09'
    - major: '5'
      status: current
      released_at: '2024-09-18'
fit:
  use_when:
    - {statement: "You want a self-hosted headless CMS with an admin panel and REST/GraphQL APIs for any frontend.", evidence_ids: ["ev-002"]}
    - {statement: "Your team is comfortable in Node.js and wants content types defined in code or the builder.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a fully managed SaaS CMS with no server to operate.", evidence_ids: ["ev-002"]}
    - {statement: "Your content model needs enterprise features that sit behind Strapi Enterprise licensing.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Strapi is flexible and developer-friendly, but you operate hosting, database, backups, and upgrades when self-hosting.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "requires", status: "verified", conditions: "Strapi runs on Node.js and is scaffolded and started with npm/npx.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:postgresql", relation: "works_with", status: "verified", conditions: "Strapi supports PostgreSQL as a production database alongside MySQL and SQLite.", evidence_ids: ["ev-002"]}
  - target_id: "tech:mysql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Use MySQL 8.0+ (8.4 recommended) as the Strapi database when choosing MySQL."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "network_service"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Strapi admin users and API tokens control content: use strong passwords, role-based permissions, and scoped API tokens, and keep Node packages patched."
evidence:
  - {id: "ev-001", claim: "Strapi's open-source core is distributed under the MIT License in the strapi/strapi repository on GitHub.", source_url: "https://github.com/strapi/strapi/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Strapi documentation covers creating a project, content-type builder, REST and GraphQL APIs, users and permissions, and deployment.", source_url: "https://docs.strapi.io", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official strapi/strapi release v5.66.0 corresponds to recorded latest stable version 5.66.0.", source_url: "https://github.com/strapi/strapi/releases/tag/v5.66.0", source_tier: "tier1_official_primary", version_scope: "5.66.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official strapi/strapi releases page publishes the 5.x release history used for tracked majors."
    source_url: "https://github.com/strapi/strapi/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:strapi: pricing.tiers (source: https://strapi.io/pricing-cloud).'
    source_url: https://strapi.io/pricing-cloud
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official strapi/strapi releases page lists versioned releases with publication dates."
    source_url: "https://github.com/strapi/strapi/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Strapi database configuration documentation states Strapi supports SQLite, MySQL, MariaDB, and PostgreSQL, listing MySQL minimum 8.0 and recommended 8.4."
    source_url: "https://docs.strapi.io/cms/configurations/database"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version and v5 migration specifics were not verified in this revision; check the official Strapi releases."
  - "Strapi Cloud and Enterprise plan pricing and feature boundaries were not verified in this revision."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "GraphQL"]
  auth_methods: ["JWT", "API tokens", "Users and permissions plugin"]
---

# Strapi

## Overview
Strapi is a headless CMS running on Node.js. Editors manage content in the admin panel while developers define content types (collections and components) in code; frontends consume structured content over REST or GraphQL APIs, with optional databases including PostgreSQL, MySQL, and SQLite.

## When to use
- Headless products where JavaScript teams want content APIs plus an editorial admin.
- Self-hosted content backends with custom content types and media handling.

## When to avoid
- Fully managed SaaS-only content operations with no hosting duties.
- Monolithic sites that need server-rendered themes instead of APIs.

## Installation and setup
Scaffold a new Strapi project (quickstart database) with npx:

```bash
npx create-strapi-app@latest my-project
cd my-project
npm run develop
```

## Configuration and usage
A content-type schema for an Article collection:

```json
{
  "kind": "collectionType",
  "collectionName": "articles",
  "info": { "singularName": "article", "pluralName": "articles", "displayName": "Article" },
  "attributes": {
    "title": { "type": "string", "required": true },
    "body": { "type": "richtext" },
    "publishedAt": { "type": "datetime" }
  }
}
```

## Limitations and trade-offs
- Self-hosting means you run upgrades, backups, and database operations.
- Some SSO and advanced features are Enterprise-tier rather than MIT core.
- Media storage and delivery need your own CDN/object-storage setup at scale.

## Security and trust
- Strapi admin users and API tokens control content: use strong passwords, role-based permissions, and scoped API tokens, and keep Node packages patched.
- Create scoped API tokens for frontends; never expose admin credentials or registration tokens in client bundles.
- Keep Strapi and Node patched and put the admin behind HTTPS with strong authentication.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Strapi 5 is the current major line with its own migration guide; pin a version and test content-type and code migrations in staging.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Strapi's open-source core is distributed under the MIT License in the strapi/strapi repository on GitHub. | https://github.com/strapi/strapi/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Strapi documentation covers creating a project, content-type builder, REST and GraphQL APIs, users and permissions, and deployment. | https://docs.strapi.io | 2026-12-11 |

**Unknowns:** Exact latest stable patch version and v5 migration specifics were not verified in this revision; check the official Strapi releases. Strapi Cloud and Enterprise plan pricing and feature boundaries were not verified in this revision.
