---
schema_version: "2.0.0"
id: "tech:shopify-shopify-api"
record_revision: 2
kind: "library"
name: "Shopify API"
aliases: []
summary: "Shopify API library for app authentication and GraphQL Admin."
primary_category: "application-engineering"
subcategory: "commerce-platforms"
tags: ["open-source"]
external_ids: {npm_package: "@shopify/shopify-api", github_repo: "Shopify/shopify-app-js"}
links:
  official_site: "https://github.com/Shopify/shopify-app-js/tree/main/packages/apps/shopify-api"
  documentation: null
  repository: "https://github.com/Shopify/shopify-app-js"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 15.1.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"15.1.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-12-17"},{"major":"1","status":"eol","released_at":"2021-02-25","snapshot_path":"knowledge/versions/tech-shopify-shopify-api/1.md","migration_url":"https://registry.npmjs.org/%40shopify%2Fshopify-api"},{"major":"2","status":"eol","released_at":"2021-10-28","snapshot_path":"knowledge/versions/tech-shopify-shopify-api/2.md","migration_url":"https://registry.npmjs.org/%40shopify%2Fshopify-api"},{"major":"3","status":"eol","released_at":"2022-04-04","snapshot_path":"knowledge/versions/tech-shopify-shopify-api/3.md","migration_url":"https://registry.npmjs.org/%40shopify%2Fshopify-api"},{"major":"4","status":"eol","released_at":"2022-07-04","snapshot_path":"knowledge/versions/tech-shopify-shopify-api/4.md","migration_url":"https://registry.npmjs.org/%40shopify%2Fshopify-api"},{"major":"5","status":"eol","released_at":"2022-07-28","snapshot_path":"knowledge/versions/tech-shopify-shopify-api/5.md","migration_url":"https://registry.npmjs.org/%40shopify%2Fshopify-api"},{"major":"6","status":"eol","released_at":"2022-12-06","snapshot_path":"knowledge/versions/tech-shopify-shopify-api/6.md","migration_url":"https://registry.npmjs.org/%40shopify%2Fshopify-api"},{"major":"7","status":"eol","released_at":"2023-04-11","snapshot_path":"knowledge/versions/tech-shopify-shopify-api/7.md","migration_url":"https://registry.npmjs.org/%40shopify%2Fshopify-api"},{"major":"8","status":"eol","released_at":"2023-10-12","snapshot_path":"knowledge/versions/tech-shopify-shopify-api/8.md","migration_url":"https://registry.npmjs.org/%40shopify%2Fshopify-api"},{"major":"9","status":"unknown","released_at":"2024-01-09"},{"major":"10","status":"unknown","released_at":"2024-04-25"},{"major":"11","status":"unknown","released_at":"2024-05-30"},{"major":"12","status":"unknown","released_at":"2025-09-17"},{"major":"13","status":"unknown","released_at":"2026-03-11"},{"major":"14","status":"unknown","released_at":"2026-08-10"},{"major":"15","status":"current","released_at":"2026-09-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Shopify API library for app authentication and GraphQL Admin."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:compare-versions
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:jose
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @shopify/shopify-api version 15.1.4 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@shopify%2fshopify-api", "source_tier": "tier2_registry_advisory", "version_scope": "15.1.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,104,352 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@shopify/shopify-api", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @shopify/shopify-api module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40shopify%2Fshopify-api","source_tier":"tier2_registry_advisory","version_scope":"15.1.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:shopify-shopify-api: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40shopify%2Fshopify-api).'
    source_url: https://registry.npmjs.org/%40shopify%2Fshopify-api
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:compare-versions for tech:shopify-shopify-api: npm registry dependencies of @shopify/shopify-api@15.1.4: ^6.1.1 (source: https://registry.npmjs.org/%40shopify%2Fshopify-api).'
    source_url: https://registry.npmjs.org/%40shopify%2Fshopify-api
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:jose for tech:shopify-shopify-api: npm registry dependencies of @shopify/shopify-api@15.1.4: ^5.9.6 (source: https://registry.npmjs.org/%40shopify%2Fshopify-api).'
    source_url: https://registry.npmjs.org/%40shopify%2Fshopify-api
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:shopify-shopify-api: npm registry dependencies of @shopify/shopify-api@15.1.4: ^2.8.1 (source: https://registry.npmjs.org/%40shopify%2Fshopify-api).'
    source_url: https://registry.npmjs.org/%40shopify%2Fshopify-api
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40shopify%2Fshopify-api). npm time: major 0 last published 2021-02-18; major 3 first published 2022-03-08; zero publishes since || npm time: maj…'
    source_url: https://registry.npmjs.org/%40shopify%2Fshopify-api
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@shopify/shopify-api"
  install_command: "npm install @shopify/shopify-api"
  module_formats: ["esm", "cjs"]
maintainer:
  name: jaimie.way
  type: unknown
---

# Shopify API

## Overview
Shopify API library for app authentication and GraphQL Admin.

## When to use
- You are working on a npm project and need: Shopify API library for app authentication and GraphQL Admin.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @shopify/shopify-api
```

## Configuration and usage
See the upstream documentation at https://github.com/Shopify/shopify-app-js/tree/main/packages/apps/shopify-api; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 15.1.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @shopify/shopify-api version 15.1.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@shopify%2fshopify-api | 2026-12-12 |
| `ev-002` | Demand evidence: 1,104,352 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@shopify/shopify-api | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
