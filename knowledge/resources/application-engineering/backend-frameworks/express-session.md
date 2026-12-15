---
schema_version: "2.0.0"
id: "tech:express-session"
record_revision: 2
kind: "library"
name: "express-session"
aliases: []
summary: express-session creates a session middleware with given options, storing session data server-side rather than in the cookie itself, which holds only the session ID.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "express-session", github_repo: "expressjs/session"}
links:
  official_site: null
  documentation: "https://github.com/expressjs/session/blob/HEAD/README.md"
  repository: "https://github.com/expressjs/session"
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
  note: "Listed on the npm registry at version 1.19.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.19.0", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2014-05-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Simple session middleware for Express."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cookie
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: "tech:express"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "express-session adds server-side session middleware to Express applications."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official expressjs/session LICENSE contains the license text for express-session.", source_url: "https://raw.githubusercontent.com/expressjs/session/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official expressjs/session release v1.19.0 confirms latest stable express-session version 1.19.0.", source_url: "https://github.com/expressjs/session/releases/tag/v1.19.0", source_tier: "tier1_official_primary", version_scope: "1.19.0", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official expressjs/session repository hosts the express-session source code."
    source_url: "https://github.com/expressjs/session"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official expressjs/session package.json declares a dependency on cookie for express-session."
    source_url: "https://raw.githubusercontent.com/expressjs/session/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official expressjs/session package.json declares a dependency on debug for express-session."
    source_url: "https://raw.githubusercontent.com/expressjs/session/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official expressjs/session release v1.19.0 is a 1.x release of express-session used for tracked majors."
    source_url: "https://github.com/expressjs/session/releases/tag/v1.19.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/expressjs/session). npm registry express-session@1.19.0 (main/types/exports inspected) plus README for expressjs/session describing “Simple session middleware for…'
    source_url: https://github.com/expressjs/session
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/expressjs/session). README: ''Create a session middleware with the given options.'' ''Session data is not saved in the cookie itself, just the session ID. Session data is s…'
    source_url: https://github.com/expressjs/session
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
  package_name: express-session
  install_command: npm install express-session
  module_formats:
    - cjs
  runtime_requirements: Node.js with Connect/Express middleware
  tree_shakeable: null
  typescript_types: definitely_typed
  zero_dependencies: false
---

# express-session

## Overview
Simple session middleware for Express.

## When to use
- You are working on a npm project and need: Simple session middleware for Express.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install express-session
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
- Latest stable recorded at creation: 1.19.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists express-session version 1.19.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/express-session | 2026-12-12 |
| `ev-002` | Demand evidence: 6,560,870 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/express-session | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
