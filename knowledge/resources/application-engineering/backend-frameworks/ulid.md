---
schema_version: "2.0.0"
id: "tech:ulid"
record_revision: 2
kind: "library"
name: "ULID"
aliases: []
summary: "ULID universally unique lexicographically sortable identifiers."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "ulid", github_repo: "ulid/javascript"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/ulid/javascript"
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
  note: "Listed on the npm registry at version 3.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.0.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-08-01"},{"major":"1","status":"eol","released_at":"2017-09-09","snapshot_path":"knowledge/versions/tech-ulid/1.md","migration_url":"https://registry.npmjs.org/ulid"},{"major":"2","status":"unknown","released_at":"2017-10-25"},{"major":"3","status":"current","released_at":"2025-03-24"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: ULID universally unique lexicographically sortable identifiers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:react-native
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists ulid version 3.0.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/ulid", "source_tier": "tier2_registry_advisory", "version_scope": "3.0.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 18,938,180 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/ulid", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms ulid module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/ulid","source_tier":"tier2_registry_advisory","version_scope":"3.0.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ulid: maintainer.name, maintainer.type (source: https://registry.npmjs.org/ulid).'
    source_url: https://registry.npmjs.org/ulid
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/ulid). npm time: major 0 last published 2017-06-20; major 3 first published 2025-03-24; zero publishes since || npm time: major 1 last published…'
    source_url: https://registry.npmjs.org/ulid
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:nodejs for tech:ulid: README: ''ULID supports the following environments:'' + table header ''| Version   | NodeJS    | Browsers      | React-Native  | Web Workers   | Edge Functions    |'' (source:…'
    source_url: https://raw.githubusercontent.com/ulid/javascript/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:react-native for tech:ulid: README Compatibility: ''ULID supports the following environments:'' + table ''| Version   | NodeJS    | Browsers      | React-Native  | Web Workers   | Edge Functions    |'' ''| v3…'
    source_url: https://raw.githubusercontent.com/ulid/javascript/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "ulid"
  install_command: "npm install ulid"
  module_formats: ["esm", "cjs"]
maintainer:
  name: perrymitchell
  type: unknown
---

# ULID

## Overview
ULID universally unique lexicographically sortable identifiers.

## When to use
- You are working on a npm project and need: ULID universally unique lexicographically sortable identifiers.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install ulid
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
- Latest stable recorded at creation: 3.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists ulid version 3.0.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/ulid | 2026-12-12 |
| `ev-002` | Demand evidence: 18,938,180 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/ulid | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
