---
schema_version: "2.0.0"
id: "tech:electric-sql-pglite"
record_revision: 3
kind: "library"
name: "@electric-sql/pglite"
aliases: []
summary: "PGlite is a WASM Postgres build packaged into a TypeScript client library that enables you to run Postgres in the browser, Node.js and Bun, with no need to install any other dependencies."
primary_category: "developer-tools"
subcategory: "database-dev-tools"
tags: ["open-source"]
external_ids: {npm_package: "@electric-sql/pglite", github_repo: "electric-sql/pglite"}
links:
  official_site: "https://pglite.dev"
  documentation: "https://pglite.dev/docs"
  repository: "https://github.com/electric-sql/pglite"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 0.6.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.6.3", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2024-03-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: PGlite is a WASM Postgres build packaged into a TypeScript client library that enables you to run Postgres in the browser, Node.js and Bun, with no need to install any other dependencies."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:postgresql", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "PGlite is a WASM Postgres build that runs Postgres in the browser, Node.js, Bun and Deno with no other dependencies to install.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:electric", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "PGlite is published by ElectricSQL in the electric-sql repository as its WASM Postgres TypeScript client library.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:sqlite", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both run locally without a separate server; PGlite runs a WebAssembly build of PostgreSQL in-process while SQLite uses its own embeddable database file format.", "status": "conditional", "evidence_ids": ["ev-006"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "Official electric-sql/pglite LICENSE file states Apache License Version 2.0 terms for PGlite.", "source_url": "https://raw.githubusercontent.com/electric-sql/pglite/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-002", "claim": "Official electric-sql/pglite repository presents PGlite as a WASM Postgres build packaged into a TypeScript client library for running Postgres in the browser, Node.js, and Bun.", "source_url": "https://github.com/electric-sql/pglite", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:postgresql documented: PGlite is a WASM Postgres build that runs Postgres in the browser, Node.js, Bun and Deno with no other dependencies to install.", "source_url": "https://github.com/electric-sql/pglite", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official electric-sql/pglite packages/pglite/package.json declares @electric-sql/pglite version 0.6.3 with main dist/index.cjs and module dist/index.js entry points.", "source_url": "https://raw.githubusercontent.com/electric-sql/pglite/HEAD/packages/pglite/package.json", "source_tier": "tier1_official_primary", "version_scope": "0.6.3", "observed_at": "2026-12-15"}
  - id: "ev-005"
    claim: "Official electric-sql/pglite releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/electric-sql/pglite/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official SQLite homepage presents SQLite as small, fast, and reliable."
    source_url: "https://www.sqlite.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@electric-sql/pglite"
  install_command: "npm install @electric-sql/pglite"
  module_formats: ["esm", "cjs"]
maintainer:
  name: thruflo
  type: unknown
---

# @electric-sql/pglite

## Overview
PGlite is a WASM Postgres build packaged into a TypeScript client library that enables you to run Postgres in the browser, Node.js and Bun, with no need to install any other dependencies.

## When to use
- You are working on a npm project and need: PGlite is a WASM Postgres build packaged into a TypeScript client library that enables you to run Postgres in the browser, Node.js and Bun, with no need to install any other dependencies.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @electric-sql/pglite
```

## Configuration and usage
See the upstream documentation at https://pglite.dev; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.6.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @electric-sql/pglite version 0.6.3 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@electric-sql%2fpglite | 2026-12-12 |
| `ev-002` | Demand evidence: 46,689,743 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@electric-sql/pglite | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
