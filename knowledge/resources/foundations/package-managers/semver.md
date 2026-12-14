---
schema_version: "2.0.0"
id: "tech:semver"
record_revision: 2
kind: "library"
name: "semver"
aliases: []
summary: "Semantic Versioning parser and comparator for package versions and ranges."
primary_category: "foundations"
subcategory: "package-managers"
tags: [open-source]
external_ids: {npm_package: "semver", github_repo: "npm/node-semver"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/npm/node-semver"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 7.8.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.8.6","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2011-02-12"},{"major":"2","status":"eol","released_at":"2013-06-20","snapshot_path":"knowledge/versions/tech-semver/2.md","migration_url":"https://registry.npmjs.org/semver"},{"major":"3","status":"eol","released_at":"2014-07-23","snapshot_path":"knowledge/versions/tech-semver/3.md","migration_url":"https://registry.npmjs.org/semver"},{"major":"4","status":"eol","released_at":"2014-09-11","snapshot_path":"knowledge/versions/tech-semver/4.md","migration_url":"https://registry.npmjs.org/semver"},{"major":"5","status":"unknown","released_at":"2015-07-11"},{"major":"6","status":"unknown","released_at":"2019-03-26"},{"major":"7","status":"current","released_at":"2019-12-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Semantic Versioning parser and comparator for package versions and ranges."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The repository describes semver as the semver parser for Node (the one npm uses).", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:npm", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The repository describes semver as the semver parser for Node (the one npm uses) for package versions and ranges.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists semver version 7.8.6 under license ISC (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/semver", "source_tier": "tier2_registry_advisory", "version_scope": "7.8.6", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,279,474,436 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/semver", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: The repository describes semver as the semver parser for Node (the one npm uses).", "source_url": "https://github.com/npm/node-semver", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms semver module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/semver","source_tier":"tier2_registry_advisory","version_scope":"7.8.6","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:semver: maintainer.name, maintainer.type (source: https://registry.npmjs.org/semver).'
    source_url: https://registry.npmjs.org/semver
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/semver). npm time: major 1 last published 2013-03-01; major 3 first published 2014-07-23; zero publishes since || npm time: major 2 last publishe…'
    source_url: https://registry.npmjs.org/semver
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "semver"
  install_command: "npm install semver"
  module_formats: ["cjs"]
maintainer:
  name: saquibkhan
  type: unknown
---

# semver

## Overview
Semantic Versioning parser and comparator for package versions and ranges.

## When to use
- You are working on a npm project and need: Semantic Versioning parser and comparator for package versions and ranges.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install semver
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
- Latest stable recorded at creation: 7.8.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists semver version 7.8.6 under license ISC (accessed 2026-12-12). | registry.npmjs.org/semver | 2026-12-12 |
| `ev-002` | Demand evidence: 1,279,474,436 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/semver | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
