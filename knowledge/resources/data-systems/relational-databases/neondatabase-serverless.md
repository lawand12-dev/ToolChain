---
schema_version: "2.0.0"
id: "tech:neondatabase-serverless"
record_revision: 3
kind: "library"
name: "@neondatabase/serverless"
aliases: []
summary: "node-postgres for serverless environments from neon.com."
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source"]
external_ids: {npm_package: "@neondatabase/serverless", github_repo: "neondatabase/serverless"}
links:
  official_site: "https://neon.com"
  documentation: "https://neon.com/docs/serverless/serverless-driver"
  repository: "https://github.com/neondatabase/serverless"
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
  note: "Listed on the npm registry at version 1.2.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.2.2", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2022-11-09"}, {major: "1", status: "current", released_at: "2025-03-25"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: node-postgres for serverless environments from neon.com."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:postgresql", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "@neondatabase/serverless is Neon's PostgreSQL driver for JavaScript and TypeScript and a drop-in replacement for node-postgres.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:planetscale-database", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are serverless and edge JavaScript database drivers, with the Neon driver using https and WebSockets in place of TCP for Postgres per the evidence and the PlanetScale database catalog record describing a Fetch API-compatible…", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "@neondatabase/serverless is Neon's PostgreSQL driver for JavaScript and TypeScript applications running on Node.js.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in neondatabase/serverless at HEAD contains the MIT License terms for @neondatabase/serverless.", source_url: "https://github.com/neondatabase/serverless/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "1.2.2", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in neondatabase/serverless states that @neondatabase/serverless is Neon's PostgreSQL driver for JavaScript and TypeScript.", source_url: "https://github.com/neondatabase/serverless/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:postgresql documented: @neondatabase/serverless is Neon's PostgreSQL driver for JavaScript and TypeScript and a drop-in replacement for node-postgres.", "source_url": "https://github.com/neondatabase/serverless", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package.json in neondatabase/serverless at HEAD describes @neondatabase/serverless as node-postgres for serverless environments from neon.com.", source_url: "https://github.com/neondatabase/serverless/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "1.2.2", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official neondatabase/serverless release v1.2.2 is published upstream for the @neondatabase/serverless package."
    source_url: "https://github.com/neondatabase/serverless/releases/tag/v1.2.2"
    source_tier: "tier1_official_primary"
    version_scope: "1.2.2"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@neondatabase/serverless"
  install_command: "npm install @neondatabase/serverless"
  module_formats: ["esm", "cjs"]
maintainer:
  name: jawj
  type: unknown
---

# @neondatabase/serverless

## Overview
node-postgres for serverless environments from neon.com.

## When to use
- You are working on a npm project and need: node-postgres for serverless environments from neon.com.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @neondatabase/serverless
```

## Configuration and usage
See the upstream documentation at https://neon.com; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.2.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @neondatabase/serverless version 1.2.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@neondatabase%2fserverless | 2026-12-12 |
| `ev-002` | Demand evidence: 8,041,639 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@neondatabase%2Fserverless | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
