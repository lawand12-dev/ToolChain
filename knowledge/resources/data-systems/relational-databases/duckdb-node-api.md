---
schema_version: "2.0.0"
id: "tech:duckdb-node-api"
record_revision: 3
kind: "library"
name: "@duckdb/node-api"
aliases: []
summary: '@duckdb/node-api provides Node bindings to the DuckDB C API plus a friendly API for using DuckDB in Node applications.'
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source"]
external_ids: {npm_package: "@duckdb/node-api", github_repo: "duckdb/duckdb-node-neo"}
links:
  official_site: null
  documentation: "https://github.com/duckdb/duckdb-node-neo/blob/HEAD/api/pkgs/@duckdb/node-api/README.md"
  repository: "https://github.com/duckdb/duckdb-node-neo"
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
  note: "Listed on the npm registry at version 2.0.1-r.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.0.1-r.1","lts":null,"tracked_majors":[{"major":"1","status":"unknown","released_at":"2024-10-23"},{"major":"2","status":"current","released_at":"2026-10-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: An API for using DuckDB in Node."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:duckdb", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The repository describes Node bindings to the DuckDB C API plus a friendly API for using DuckDB in Node applications, published as @duckdb/node-api.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:better-sqlite3", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are Node bindings for embedded SQL engines, with @duckdb/node-api binding DuckDB per the evidence and the better-sqlite3 catalog record describing fast synchronous SQLite3 bindings for Node.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "@duckdb/node-api provides Node.js bindings to the DuckDB C API for use in Node applications.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in duckdb/duckdb-node-neo at HEAD contains MIT-style permission terms for @duckdb/node-api under DuckDB Foundation copyright.", source_url: "https://github.com/duckdb/duckdb-node-neo/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "2.0.1-r.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official api/pkgs/@duckdb/node-api README describes the DuckDB Node API as an API for using DuckDB in Node.", source_url: "https://github.com/duckdb/duckdb-node-neo/blob/HEAD/api/pkgs/@duckdb/node-api/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:duckdb documented: The repository describes Node bindings to the DuckDB C API plus a friendly API for using DuckDB in Node applications, published as @duckdb/node-api.", "source_url": "https://github.com/duckdb/duckdb-node-neo", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official api/pkgs/@duckdb/node-api/package.json at HEAD declares @duckdb/node-api version 2.0.1-r.1 with main entry ./lib/index.js.", source_url: "https://github.com/duckdb/duckdb-node-neo/blob/HEAD/api/pkgs/@duckdb/node-api/package.json", source_tier: "tier1_official_primary", version_scope: "2.0.1-r.1", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official duckdb/duckdb-node-neo release v2.0.1-r.1 is published upstream for the @duckdb/node-api package."
    source_url: "https://github.com/duckdb/duckdb-node-neo/releases/tag/v2.0.1-r.1"
    source_tier: "tier1_official_primary"
    version_scope: "2.0.1-r.1"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/duckdb/duckdb-node-neo). README: ''Node bindings to the DuckDB C API, plus a friendly API for using DuckDB in Node applications.'''
    source_url: https://github.com/duckdb/duckdb-node-neo
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official duckdb/duckdb-node-neo releases page lists the upstream releases of the DuckDB Node bindings."
    source_url: "https://github.com/duckdb/duckdb-node-neo/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@duckdb/node-api"
  install_command: "npm install @duckdb/node-api"
  module_formats: ["cjs"]
maintainer:
  name: duckdb_admin
  type: unknown
---

# @duckdb/node-api

## Overview
An API for using DuckDB in Node.

## When to use
- You are working on a npm project and need: An API for using DuckDB in Node.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @duckdb/node-api
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.0.1-r.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @duckdb/node-api version 2.0.1-r.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@duckdb%2fnode-api | 2026-12-12 |
| `ev-002` | Demand evidence: 4,877,736 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@duckdb%2Fnode-api | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
