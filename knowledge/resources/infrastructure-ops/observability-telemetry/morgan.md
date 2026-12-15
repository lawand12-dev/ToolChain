---
schema_version: "2.0.0"
id: "tech:morgan"
record_revision: 2
kind: "library"
name: "morgan"
aliases: []
summary: "HTTP request logger middleware for node.js."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "morgan", github_repo: "expressjs/morgan"}
links:
  official_site: null
  documentation: "https://github.com/expressjs/morgan/blob/HEAD/README.md"
  repository: "https://github.com/expressjs/morgan"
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
  note: "Listed on the npm registry at version 1.12.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.12.1", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2014-05-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: HTTP request logger middleware for node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:basic-auth
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: "tech:express"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "morgan provides HTTP request logging middleware for Express applications."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official expressjs/morgan LICENSE contains the license text for morgan.", source_url: "https://raw.githubusercontent.com/expressjs/morgan/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official expressjs/morgan release 1.12.1 confirms latest stable morgan version 1.12.1.", source_url: "https://github.com/expressjs/morgan/releases/tag/1.12.1", source_tier: "tier1_official_primary", version_scope: "1.12.1", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official expressjs/morgan repository hosts the morgan source code."
    source_url: "https://github.com/expressjs/morgan"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official expressjs/morgan package.json declares a dependency on basic-auth for morgan."
    source_url: "https://raw.githubusercontent.com/expressjs/morgan/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official expressjs/morgan package.json declares a dependency on debug for morgan."
    source_url: "https://raw.githubusercontent.com/expressjs/morgan/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official expressjs/morgan release 1.12.1 is a 1.x release of morgan used for tracked majors."
    source_url: "https://github.com/expressjs/morgan/releases/tag/1.12.1"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/expressjs/morgan). npm registry morgan@1.12.1 (main/types/exports inspected) plus README for expressjs/morgan describing “HTTP request logger middleware for node.j…'
    source_url: https://github.com/expressjs/morgan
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
  package_name: morgan
  install_command: npm install morgan
  module_formats:
    - cjs
  runtime_requirements: Node.js with Connect/Express middleware
  tree_shakeable: null
  typescript_types: definitely_typed
  zero_dependencies: false
---

# morgan

## Overview
HTTP request logger middleware for node.js.

## When to use
- You are working on a npm project and need: HTTP request logger middleware for node.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install morgan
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
- Latest stable recorded at creation: 1.12.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists morgan version 1.12.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/morgan | 2026-12-12 |
| `ev-002` | Demand evidence: 19,892,947 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/morgan | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
