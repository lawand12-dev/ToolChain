---
schema_version: "2.0.0"
id: "tech:ulid"
record_revision: 3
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
  documentation: "https://github.com/ulid/javascript/blob/HEAD/README.md"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ulid is used from TypeScript code with typed identifier helpers."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the ulid repository states MIT terms.", source_url: "https://github.com/ulid/javascript/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official ulid repository README describes ulid and its usage.", source_url: "https://github.com/ulid/javascript/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json manifest in the ulid repository declares the ulid package.", source_url: "https://github.com/ulid/javascript/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official ulid/javascript releases page lists published ulid releases."
    source_url: "https://github.com/ulid/javascript/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official ulid/javascript release v3.0.2 confirms ulid version 3.0.2 published."
    source_url: "https://github.com/ulid/javascript/releases/tag/v3.0.2"
    source_tier: "tier1_official_primary"
    version_scope: "3.0.2"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official package.json manifest in the ulid repository declares the ulid package and its dependencies."
    source_url: "https://github.com/ulid/javascript/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official ulid repository README describes ulid usage and integration."
    source_url: "https://github.com/ulid/javascript/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
