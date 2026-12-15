---
schema_version: "2.0.0"
id: "tech:bull"
record_revision: 3
kind: "library"
name: "Bull"
aliases: []
summary: "Bull job queue library backed by Redis for Node.js."
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source"]
external_ids: {npm_package: "bull", github_repo: "OptimalBits/bull"}
links:
  official_site: null
  documentation: "https://github.com/OptimalBits/bull/blob/HEAD/README.md"
  repository: "https://github.com/OptimalBits/bull"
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
  note: "Listed on the npm registry at version 4.16.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.16.5","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-07-02"},{"major":"1","status":"eol","released_at":"2016-06-22","snapshot_path":"knowledge/versions/tech-bull/1.md","migration_url":"https://registry.npmjs.org/bull"},{"major":"2","status":"eol","released_at":"2016-11-25","snapshot_path":"knowledge/versions/tech-bull/2.md","migration_url":"https://registry.npmjs.org/bull"},{"major":"3","status":"unknown","released_at":"2017-08-30"},{"major":"4","status":"current","released_at":"2021-10-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Bull job queue library backed by Redis for Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cron-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:get-port
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:ioredis
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:msgpackr
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:uuid
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official OptimalBits/bull LICENSE.md file states MIT license terms for bull.", source_url: "https://github.com/OptimalBits/bull/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official OptimalBits/bull README presents Bull: Bull job queue library backed by Redis for Node.js.", source_url: "https://github.com/OptimalBits/bull/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official OptimalBits/bull release v4.16.5 confirms version 4.16.5 of bull.", source_url: "https://github.com/OptimalBits/bull/releases/tag/v4.16.5", source_tier: "tier1_official_primary", version_scope: "4.16.5", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official OptimalBits/bull repository presents Bull under the OptimalBits account."
    source_url: "https://github.com/OptimalBits/bull"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official OptimalBits/bull package.json lists cron-parser among the dependencies of bull."
    source_url: "https://github.com/OptimalBits/bull/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official OptimalBits/bull package.json lists get-port among the dependencies of bull."
    source_url: "https://github.com/OptimalBits/bull/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official OptimalBits/bull package.json lists ioredis among the dependencies of bull."
    source_url: "https://github.com/OptimalBits/bull/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official OptimalBits/bull package.json lists lodash among the dependencies of bull."
    source_url: "https://github.com/OptimalBits/bull/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official OptimalBits/bull package.json lists msgpackr among the dependencies of bull."
    source_url: "https://github.com/OptimalBits/bull/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official OptimalBits/bull package.json lists semver among the dependencies of bull."
    source_url: "https://github.com/OptimalBits/bull/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official OptimalBits/bull package.json lists uuid among the dependencies of bull."
    source_url: "https://github.com/OptimalBits/bull/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official OptimalBits/bull releases page lists published releases and their dates for Bull."
    source_url: "https://github.com/OptimalBits/bull/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "bull"
  install_command: "npm install bull"
  module_formats: ["cjs"]
maintainer:
  name: manast
  type: unknown
---

# Bull

## Overview
Bull job queue library backed by Redis for Node.js.

## When to use
- You are working on a npm project and need: Bull job queue library backed by Redis for Node.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install bull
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
- Latest stable recorded at creation: 4.16.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists bull version 4.16.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/bull | 2026-12-12 |
| `ev-002` | Demand evidence: 2,172,898 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/bull | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
