---
schema_version: "2.0.0"
id: "tech:planetscale-database"
record_revision: 3
kind: "library"
name: "@planetscale/database"
aliases: []
summary: "A Fetch API-compatible PlanetScale database driver."
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source"]
external_ids: {npm_package: "@planetscale/database", github_repo: "planetscale/database-js"}
links:
  official_site: null
  documentation: "https://github.com/planetscale/database-js/blob/HEAD/README.md"
  repository: "https://github.com/planetscale/database-js"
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
  note: "Listed on the npm registry at version 2.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2022-08-03"},{"major":"1","status":"unknown","released_at":"2022-08-17"},{"major":"2","status":"current","released_at":"2026-09-24"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A Fetch API-compatible PlanetScale database driver."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:planetscale", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The package is a Fetch API-compatible PlanetScale Vitess/MySQL database driver for serverless and edge platforms.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:mysql", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The driver connects to a PlanetScale MySQL-compatible host and executes SQL such as select 1 from dual through its connect() API.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:cloudflare-workers", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The Fetch API-compatible PlanetScale driver runs on edge platforms such as Cloudflare Workers over HTTP connections.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official planetscale/database-js LICENSE file is the Apache-2.0 license text for @planetscale/database.", source_url: "https://github.com/planetscale/database-js/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official planetscale/database-js release tag v2.0.0 confirms version 2.0.0 of @planetscale/database.", source_url: "https://github.com/planetscale/database-js/releases/tag/v2.0.0", source_tier: "tier1_official_primary", version_scope: "2.0.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:planetscale documented: The package is a Fetch API-compatible PlanetScale Vitess/MySQL database driver for serverless and edge platforms.", "source_url": "https://github.com/planetscale/database-js", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package manifest at tag v2.0.0 declares type module with main and module entries ./dist/index.js and types entry ./dist/index.d.ts.", source_url: "https://github.com/planetscale/database-js/blob/v2.0.0/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official package manifest at tag v2.0.0 declares @planetscale/database version 2.0.0 under the Apache-2.0 license."
    source_url: "https://github.com/planetscale/database-js/blob/v2.0.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "2.0.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official repository README describes a Fetch API-compatible PlanetScale Vitess/MySQL database driver for serverless and edge compute platforms."
    source_url: "https://github.com/planetscale/database-js/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@planetscale/database"
  install_command: "npm install @planetscale/database"
  module_formats: ["esm", "cjs"]
maintainer:
  name: planetscale-npm
  type: unknown
---

# @planetscale/database

## Overview
A Fetch API-compatible PlanetScale database driver.

## When to use
- You are working on a npm project and need: A Fetch API-compatible PlanetScale database driver.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @planetscale/database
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
- Latest stable recorded at creation: 2.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @planetscale/database version 2.0.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@planetscale%2fdatabase | 2026-12-12 |
| `ev-002` | Demand evidence: 772,893 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@planetscale%2Fdatabase | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
