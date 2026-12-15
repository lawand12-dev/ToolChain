---
schema_version: "2.0.0"
id: "tech:node-cache"
record_revision: 3
kind: "library"
name: "Node Cache"
aliases: []
summary: "NodeCache simple in-memory caching module for Node.js."
primary_category: "data-systems"
subcategory: "caching-kv"
tags: ["open-source"]
external_ids: {npm_package: "node-cache", github_repo: "node-cache/node-cache"}
links:
  official_site: null
  documentation: "https://github.com/node-cache/node-cache/blob/HEAD/README.md"
  repository: "https://github.com/node-cache/node-cache"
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
  note: "Listed on the npm registry at version 5.1.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.1.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-10-20"},{"major":"1","status":"eol","released_at":"2014-04-09","snapshot_path":"knowledge/versions/tech-node-cache/1.md","migration_url":"https://registry.npmjs.org/node-cache"},{"major":"2","status":"eol","released_at":"2015-04-17","snapshot_path":"knowledge/versions/tech-node-cache/2.md","migration_url":"https://registry.npmjs.org/node-cache"},{"major":"3","status":"eol","released_at":"2015-05-29","snapshot_path":"knowledge/versions/tech-node-cache/3.md","migration_url":"https://registry.npmjs.org/node-cache"},{"major":"4","status":"unknown","released_at":"2016-09-20"},{"major":"5","status":"current","released_at":"2019-10-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: NodeCache simple in-memory caching module for Node.js."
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
  - target_id: "tech:express"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "node-cache stores cached values and responses in Express applications."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:redis"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "node-cache provides in-process caching as an alternative to a Redis-backed cache."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the node-cache repository states MIT terms.", source_url: "https://github.com/node-cache/node-cache/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official node-cache repository README describes node-cache and its usage.", source_url: "https://github.com/node-cache/node-cache/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json manifest in the node-cache repository declares the node-cache package.", source_url: "https://github.com/node-cache/node-cache/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official node-cache/node-cache release v5.1.2 confirms node-cache version 5.1.2 published."
    source_url: "https://github.com/node-cache/node-cache/releases/tag/v5.1.2"
    source_tier: "tier1_official_primary"
    version_scope: "5.1.2"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official node-cache documentation describes using node-cache."
    source_url: "https://github.com/node-cache/node-cache/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official node-cache/node-cache releases page lists published node-cache releases."
    source_url: "https://github.com/node-cache/node-cache/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "node-cache"
  install_command: "npm install node-cache"
  module_formats: ["cjs"]
maintainer:
  name: erdii
  type: unknown
---

# Node Cache

## Overview
NodeCache simple in-memory caching module for Node.js.

## When to use
- You are working on a npm project and need: NodeCache simple in-memory caching module for Node.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install node-cache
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
- Latest stable recorded at creation: 5.1.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists node-cache version 5.1.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/node-cache | 2026-12-12 |
| `ev-002` | Demand evidence: 6,479,181 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/node-cache | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
