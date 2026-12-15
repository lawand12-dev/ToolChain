---
schema_version: "2.0.0"
id: "tech:cors"
record_revision: 3
kind: "library"
name: "cors"
aliases: []
summary: cors is a Node.js middleware for Express/Connect that sets CORS response headers telling browsers which origins can read responses from your server.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "cors", github_repo: "expressjs/cors"}
links:
  official_site: null
  documentation: "https://github.com/expressjs/cors/blob/HEAD/README.md"
  repository: "https://github.com/expressjs/cors"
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
  note: "Listed on the npm registry at version 2.8.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.8.6", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2013-01-31"}, {major: "1", status: "unknown", released_at: "2013-04-28"}, {major: "2", status: "current", released_at: "2013-10-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Node.js CORS middleware."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:express
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:fastify-cors"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "cors and @fastify/cors both set CORS response headers, for Express and Connect and for Fastify respectively."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "cors is a Node.js middleware for Express and Connect applications."
    status: "verified"
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official expressjs/cors LICENSE contains the license text for cors.", source_url: "https://raw.githubusercontent.com/expressjs/cors/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official expressjs/cors release v2.8.6 confirms latest stable cors version 2.8.6.", source_url: "https://github.com/expressjs/cors/releases/tag/v2.8.6", source_tier: "tier1_official_primary", version_scope: "2.8.6", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official expressjs/cors package.json declares the cors package with main entry fields.", source_url: "https://raw.githubusercontent.com/expressjs/cors/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official expressjs/cors repository hosts the cors source code."
    source_url: "https://github.com/expressjs/cors"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official expressjs/cors README states CORS is a Node.js middleware for Express and Connect."
    source_url: "https://github.com/expressjs/cors/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/expressjs/cors). README: ''CORS is a Node.js middleware for Express/Connect that sets CORS response headers. These headers tell browsers which origins can read responses…'
    source_url: https://github.com/expressjs/cors
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "cors"
  install_command: "npm install cors"
  module_formats: ["cjs"]
maintainer:
  name: dougwilson
  type: unknown
---

# cors

## Overview
Node.js CORS middleware.

## When to use
- You are working on a npm project and need: Node.js CORS middleware.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cors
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
- Latest stable recorded at creation: 2.8.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cors version 2.8.6 under license MIT (accessed 2026-12-12). | registry.npmjs.org/cors | 2026-12-12 |
| `ev-002` | Demand evidence: 139,384,529 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cors | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
