---
schema_version: "2.0.0"
id: "tech:compression"
record_revision: 2
kind: "library"
name: "compression"
aliases: []
summary: compression is a Node.js compression middleware supporting deflate, gzip, and br (brotli) compression codings.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "compression", github_repo: "expressjs/compression"}
links:
  official_site: null
  documentation: "https://github.com/expressjs/compression/blob/HEAD/README.md"
  repository: "https://github.com/expressjs/compression"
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
  note: "Listed on the npm registry at version 1.8.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.8.2", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2014-12-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Node.js compression middleware."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: "tech:express"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "compression is Express and Connect middleware that compresses responses for Express applications."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "compression runs as Node.js middleware in Connect and Express servers."
    status: "verified"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official expressjs/compression LICENSE contains the license text for compression.", source_url: "https://raw.githubusercontent.com/expressjs/compression/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official expressjs/compression release v1.8.2 confirms latest stable compression version 1.8.2.", source_url: "https://github.com/expressjs/compression/releases/tag/v1.8.2", source_tier: "tier1_official_primary", version_scope: "1.8.2", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official expressjs/compression repository hosts the compression source code."
    source_url: "https://github.com/expressjs/compression"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official expressjs/compression package.json declares a dependency on debug 2.6.9 for compression."
    source_url: "https://raw.githubusercontent.com/expressjs/compression/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official expressjs/compression releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/expressjs/compression/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/expressjs/compression). npm registry compression@1.8.2 (main/types/exports inspected) plus README for expressjs/compression describing “Node.js compression middlew…'
    source_url: https://github.com/expressjs/compression
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/expressjs/compression). README: ''Node.js compression middleware.'' and ''The following compression codings are supported:'' deflate, gzip, br (brotli).'
    source_url: https://github.com/expressjs/compression
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: expressjs
  type: company
  url: https://github.com/expressjs
spec:
  package_ecosystem: npm
  package_name: compression
  install_command: npm install compression
  module_formats:
    - cjs
  runtime_requirements: Node.js with Connect/Express middleware
  tree_shakeable: null
  typescript_types: definitely_typed
  zero_dependencies: false
---

# compression

## Overview
Node.js compression middleware.

## When to use
- You are working on a npm project and need: Node.js compression middleware.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install compression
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
- Latest stable recorded at creation: 1.8.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists compression version 1.8.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/compression | 2026-12-12 |
| `ev-002` | Demand evidence: 67,937,363 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/compression | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
