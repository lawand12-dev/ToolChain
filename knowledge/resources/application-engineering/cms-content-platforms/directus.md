---
schema_version: "2.0.0"
id: "tech:directus"
record_revision: 2
kind: "cloud_service"
name: "Directus"
aliases: []
summary: "Source-available headless CMS and data platform that wraps SQL databases with an instant REST and GraphQL API, admin app, and access control."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["source-available", "self-hosted", "api-first", "sql", "typescript"]
maintainer: {name: "Directus", type: "company", url: "https://directus.io"}
external_ids: {github_repo: "directus/directus"}
links: {official_site: "https://directus.io", documentation: "https://directus.io/docs", repository: "https://github.com/directus/directus", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: LicenseRef-Monospace-Sustainable-Core-License-1.0
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Self-hostable core can be run with your hosting costs; Directus Cloud and commercial terms are paid, with current tiers not verified in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Core
      price_usd_month: 89
      summary: $89/mo billed yearly, or $99 monthly; includes 3 user seats, 25 collections, and 5 flows.
    - name: Team
      price_usd_month: 588
      summary: '$588/mo billed yearly, or $698 monthly; includes 10 SSO seats, 50 collections, and 20 flows. The FAQ also lists different Team prices: $499/mo with an annual commitment or $599/mo rolling monthly.'
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; custom SSO seats and collections, unlimited flows, and custom-fit support, scale, and security.
    - name: Grant
      price_usd_month: 0
      summary: Free self-hosted access for qualifying organizations, with no feature limits or artificial caps; cloud hosting is $99/mo.
platforms: ["linux", "macos", "windows", "cloud", "browser"]
languages: ["TypeScript", "JavaScript", "SQL"]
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
  latest_stable: "12.7.0"
  lts: null
  tracked_majors:
    - major: '8'
      status: eol
      released_at: '2019-12-12'
    - major: '9'
      status: eol
      released_at: '2021-11-05'
      snapshot_path: "knowledge/versions/tech-directus/9.md"
      migration_url: "https://api.github.com/repos/directus/directus/releases?per_page=100&page=1"
    - major: '10'
      status: unknown
      released_at: '2023-04-26'
    - major: '11'
      status: unknown
      released_at: '2024-08-06'
    - major: '12'
      status: current
      released_at: '2026-06-10'
fit:
  use_when:
    - {statement: "You have SQL data (Postgres, MySQL, or SQLite) and want an instant admin app plus REST and GraphQL APIs over it.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants self-hosted content/data tooling with roles, permissions, and flows.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a proprietary SaaS-only CMS with vendor-operated infrastructure.", evidence_ids: ["ev-002"]}
    - {statement: "Your data is non-SQL and does not fit Directus's database-wrapping model.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Directus exposes your existing SQL database through generated APIs, so schema design and access policies become your responsibility.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:postgresql", relation: "works_with", status: "verified", conditions: "Directus wraps PostgreSQL databases and exposes their tables through its API and admin app.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sqlite", relation: "works_with", status: "verified", conditions: "Directus can run on SQLite for small deployments and local development.", evidence_ids: ["ev-002"]}
  - target_id: "tech:strapi"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Strapi is a headless CMS with its own data layer; Directus wraps an existing SQL database with an admin app and generated APIs."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Directus sits in front of your SQL database: use least-privilege database credentials, strict role permissions, and HTTPS, and patch Directus promptly."
evidence:
  - {id: "ev-001", claim: "Directus describes its source-available headless CMS and data platform on the official Directus site; the exact licence expression for this record was not verified.", source_url: "https://directus.io", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Directus documentation covers installation, the data studio, REST and GraphQL APIs, realtime subscriptions, authentication, and access control.", source_url: "https://directus.io/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official directus/directus release v12.7.0 confirms latest stable version 12.7.0.", source_url: "https://github.com/directus/directus/releases/tag/v12.7.0", source_tier: "tier1_official_primary", version_scope: "12.7.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official directus/directus releases page publishes the 12.x release history used for tracked majors."
    source_url: "https://github.com/directus/directus/releases"
    source_tier: "tier1_official_primary"
    version_scope: "12.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:directus: pricing.tiers (source: https://directus.com/pricing).'
    source_url: https://directus.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official directus/directus license file states the Monospace Sustainable Core License, Version 1.0."
    source_url: "https://raw.githubusercontent.com/directus/directus/HEAD/license"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official directus/directus releases page lists versioned Directus releases."
    source_url: "https://github.com/directus/directus/releases"
    source_tier: "tier1_official_primary"
    version_scope: "12.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Directus releases."
  - "Exact licence expression per Directus version and Directus Cloud pricing were not verified in this revision."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "GraphQL", "WebSocket realtime"]
  auth_methods: ["JWT", "Static access tokens", "SSO/OIDC"]
---

# Directus

## Overview
Directus is a headless CMS/data platform that wraps an existing SQL database. It auto-generates REST and GraphQL APIs and an admin data studio over your tables, with users, roles and permissions, assets, translations, and realtime subscriptions.

## When to use
- Turning Postgres/MySQL/SQLite data into a CMS or internal-tool backend instantly.
- Self-hosted structured content with custom SQL schemas and access rules.

## When to avoid
- Fully managed SaaS content operations with no database to run.
- Non-relational data models that Directus's SQL wrapper does not fit.

## Installation and setup
Run Directus with Docker (Postgres example environment variables):

```bash
docker run -d --name directus \
  -p 8055:8055 \
  -e KEY=change-me-key -e SECRET=change-me-secret \
  -e DB_CLIENT=pg -e DB_HOST=host.docker.internal -e DB_PORT=5432 \
  -e DB_DATABASE=directus -e DB_USER=directus -e DB_PASSWORD=change-me \
  directus/directus
```

## Configuration and usage
Query items over the REST API with a static token:

```javascript
const res = await fetch("http://localhost:8055/items/articles?fields=title,slug", {
  headers: { Authorization: `Bearer ${process.env.DIRECTUS_TOKEN}` },
});
const { data } = await res.json();
console.log(data.map((a) => a.title));
```

## Limitations and trade-offs
- Generated APIs inherit risks from your SQL schema: design tables and permissions carefully.
- You operate database, backups, and upgrades when self-hosting.
- Licence and Cloud terms vary by version/offering and need checking for commercial use.

## Security and trust
- Directus sits in front of your SQL database: use least-privilege database credentials, strict role permissions, and HTTPS, and patch Directus promptly.
- Never connect Directus with a superuser database account; grant only needed schema rights.
- Disable public signup, enforce strong admin policies, and rotate static tokens regularly.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Directus releases frequent minors; pin Docker image tags or npm versions and follow migration notes for database changes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Directus describes its source-available headless CMS and data platform on the official Directus site; the exact licence expression for this record was not verified. | https://directus.io | 2026-12-11 |
| `ev-002` | Official Directus documentation covers installation, the data studio, REST and GraphQL APIs, realtime subscriptions, authentication, and access control. | https://directus.io/docs | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Directus releases. Exact licence expression per Directus version and Directus Cloud pricing were not verified in this revision.
