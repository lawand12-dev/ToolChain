---
schema_version: "2.0.0"
id: "tech:nanoid"
record_revision: 3
kind: "library"
name: "nanoid"
aliases: []
summary: "Tiny, secure, URL-friendly unique string identifiers for IDs."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: [open-source]
external_ids: {npm_package: "nanoid", github_repo: "ai/nanoid"}
links:
  official_site: null
  documentation: "https://github.com/ai/nanoid/blob/HEAD/README.md"
  repository: "https://github.com/ai/nanoid"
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
  note: "Listed on the npm registry at version 6.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.0.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-08-06"},{"major":"1","status":"eol","released_at":"2017-10-22","snapshot_path":"knowledge/versions/tech-nanoid/1.md","migration_url":"https://registry.npmjs.org/nanoid"},{"major":"2","status":"eol","released_at":"2018-11-04","snapshot_path":"knowledge/versions/tech-nanoid/2.md","migration_url":"https://registry.npmjs.org/nanoid"},{"major":"3","status":"unknown","released_at":"2020-03-26"},{"major":"4","status":"eol","released_at":"2022-06-08","snapshot_path":"knowledge/versions/tech-nanoid/4.md","migration_url":"https://registry.npmjs.org/nanoid"},{"major":"5","status":"unknown","released_at":"2023-09-12"},{"major":"6","status":"current","released_at":"2026-07-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Tiny, secure, URL-friendly unique string identifiers for IDs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:uuid", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Nano ID's README highlights short IDs using a larger alphabet than UUID, reducing ID size from 36 to 21 symbols, as an alternative unique-ID generator.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:ulid", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Nano ID generates short URL-friendly random IDs while ULID generates time-ordered lexicographically sortable IDs; both are compact unique-ID generators.", "status": "conditional", "evidence_ids": ["ev-002", "ev-007"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "nanoid is an ESM Node package whose package.json sets type module.", "status": "conditional", "evidence_ids": ["ev-004"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official ai/nanoid LICENSE states MIT license terms under Andrey Sitnik copyright.", source_url: "https://raw.githubusercontent.com/ai/nanoid/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official nanoid package description calls nanoid a tiny, secure URL-friendly unique string ID generator.", source_url: "https://raw.githubusercontent.com/ai/nanoid/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:uuid documented: Nano ID's README highlights short IDs using a larger alphabet than UUID, reducing ID size from 36 to 21 symbols, as an alternative unique-ID generator.", "source_url": "https://github.com/ai/nanoid", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official nanoid package.json sets type module for the nanoid package.", source_url: "https://raw.githubusercontent.com/ai/nanoid/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official nanoid package.json lists author Andrey Sitnik for nanoid."
    source_url: "https://raw.githubusercontent.com/ai/nanoid/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official ai/nanoid releases page publishes the nanoid release history used to track current majors."
    source_url: "https://github.com/ai/nanoid/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official ulid/javascript repository describes a universally unique lexicographically sortable identifier generator."
    source_url: "https://github.com/ulid/javascript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "nanoid"
  install_command: "npm install nanoid"
  module_formats: ["esm"]
maintainer:
  name: ai
  type: unknown
---

# nanoid

## Overview
Tiny, secure, URL-friendly unique string identifiers for IDs.

## When to use
- You are working on a npm project and need: Tiny, secure, URL-friendly unique string identifiers for IDs.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install nanoid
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
- Latest stable recorded at creation: 6.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists nanoid version 6.0.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/nanoid | 2026-12-12 |
| `ev-002` | Demand evidence: 424,964,039 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/nanoid | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
