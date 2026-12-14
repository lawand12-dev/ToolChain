---
schema_version: "2.0.0"
id: "tech:type-fest"
record_revision: 1
kind: "library"
name: "type-fest"
aliases: []
summary: "A collection of essential TypeScript types."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "type-fest", github_repo: "sindresorhus/type-fest"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/type-fest"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "(MIT OR CC0-1.0)", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "(MIT OR CC0-1.0) licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.0.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.0.3","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2019-03-13"},{"major":"1","status":"eol","released_at":"2021-03-22","snapshot_path":"knowledge/versions/tech-type-fest/1.md","migration_url":"https://registry.npmjs.org/type-fest"},{"major":"2","status":"eol","released_at":"2021-08-06","snapshot_path":"knowledge/versions/tech-type-fest/2.md","migration_url":"https://registry.npmjs.org/type-fest"},{"major":"3","status":"eol","released_at":"2022-09-21","snapshot_path":"knowledge/versions/tech-type-fest/3.md","migration_url":"https://registry.npmjs.org/type-fest"},{"major":"4","status":"unknown","released_at":"2023-07-16"},{"major":"5","status":"unknown","released_at":"2025-09-13"},{"major":"6","status":"current","released_at":"2026-11-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A collection of essential TypeScript types."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept (MIT OR CC0-1.0) terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:typescript", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "Type-fest is a collection of essential TypeScript types that requires TypeScript >=6 with ESM and strict mode enabled.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists type-fest version 6.0.3 under license (MIT OR CC0-1.0) (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/type-fest", "source_tier": "tier2_registry_advisory", "version_scope": "6.0.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 574,291,954 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/type-fest", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "requires tie to tech:typescript documented: Type-fest is a collection of essential TypeScript types that requires TypeScript >=6 with ESM and strict mode enabled.", "source_url": "https://github.com/sindresorhus/type-fest", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:type-fest: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/sindresorhus/type-fest).'
    source_url: https://github.com/sindresorhus/type-fest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:type-fest: versions.tracked_majors (source: https://github.com/sindresorhus/type-fest/releases).'
    source_url: https://github.com/sindresorhus/type-fest/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/sindresorhus/type-fest). npm registry type-fest@6.0.3 (main/types/exports inspected) plus README for sindresorhus/type-fest describing “A collection of essential T…'
    source_url: https://github.com/sindresorhus/type-fest
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/type-fest). npm time: major 0 last published 2021-03-10; major 3 first published 2022-09-21; zero publishes since || npm time: major 1 last publi…'
    source_url: https://registry.npmjs.org/type-fest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: sindresorhus
  type: unknown
  url: https://github.com/sindresorhus
spec:
  package_ecosystem: npm
  package_name: type-fest
  install_command: npm install type-fest
  module_formats:
    - esm
  runtime_requirements: null
  tree_shakeable: null
  typescript_types: bundled
  zero_dependencies: false
---

# type-fest

## Overview
A collection of essential TypeScript types.

## When to use
- You are working on a npm project and need: A collection of essential TypeScript types.

## When to avoid
- Your license policy cannot accept (MIT OR CC0-1.0) terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install type-fest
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
- Latest stable recorded at creation: 6.0.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists type-fest version 6.0.3 under license (MIT OR CC0-1.0) (accessed 2026-12-12). | registry.npmjs.org/type-fest | 2026-12-12 |
| `ev-002` | Demand evidence: 574,291,954 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/type-fest | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
