---
schema_version: "2.0.0"
id: "tech:openid-client"
record_revision: 3
kind: "library"
name: "openid-client"
aliases: []
summary: "OAuth 2 / OpenID Connect Client API for JavaScript Runtimes."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source"]
external_ids: {npm_package: "openid-client", github_repo: "panva/openid-client"}
links:
  official_site: null
  documentation: "https://github.com/panva/openid-client/blob/HEAD/README.md"
  repository: "https://github.com/panva/openid-client"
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
  note: "Listed on the npm registry at version 6.9.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.9.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-07-08"},{"major":"1","status":"eol","released_at":"2016-11-17","snapshot_path":"knowledge/versions/tech-openid-client/1.md","migration_url":"https://registry.npmjs.org/openid-client"},{"major":"2","status":"eol","released_at":"2018-04-12","snapshot_path":"knowledge/versions/tech-openid-client/2.md","migration_url":"https://registry.npmjs.org/openid-client"},{"major":"3","status":"eol","released_at":"2019-05-11","snapshot_path":"knowledge/versions/tech-openid-client/3.md","migration_url":"https://registry.npmjs.org/openid-client"},{"major":"4","status":"eol","released_at":"2020-09-09","snapshot_path":"knowledge/versions/tech-openid-client/4.md","migration_url":"https://registry.npmjs.org/openid-client"},{"major":"5","status":"unknown","released_at":"2021-10-27"},{"major":"6","status":"current","released_at":"2024-10-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: OAuth 2 / OpenID Connect Client API for JavaScript Runtimes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:jose
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:oauth4webapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:passportjs"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "openid-client is an OpenID Connect relying-party client library while Passport is Express authentication middleware with pluggable strategies."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official panva/openid-client LICENSE.md at HEAD states MIT terms for openid-client.", source_url: "https://raw.githubusercontent.com/panva/openid-client/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official panva/openid-client release v6.9.1 confirms openid-client version 6.9.1.", source_url: "https://github.com/panva/openid-client/releases/tag/v6.9.1", source_tier: "tier1_official_primary", version_scope: "6.9.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official panva/openid-client package.json manifest at HEAD identifies the openid-client package.", source_url: "https://raw.githubusercontent.com/panva/openid-client/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official panva/openid-client repository is published under the panva GitHub account and hosts the openid-client source."
    source_url: "https://github.com/panva/openid-client"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official panva/openid-client package.json manifest at HEAD lists jose for the openid-client package."
    source_url: "https://raw.githubusercontent.com/panva/openid-client/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official panva/openid-client package.json manifest at HEAD lists oauth4webapi for the openid-client package."
    source_url: "https://raw.githubusercontent.com/panva/openid-client/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official panva/openid-client releases page lists versioned openid-client releases with their publication history."
    source_url: "https://github.com/panva/openid-client/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Passport.js documentation describes Passport as authentication middleware for Node.js and Express."
    source_url: "https://www.passportjs.org/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "openid-client"
  install_command: "npm install openid-client"
  module_formats: ["esm"]
maintainer:
  name: panva
  type: unknown
---

# openid-client

## Overview
OAuth 2 / OpenID Connect Client API for JavaScript Runtimes.

## When to use
- You are working on a npm project and need: OAuth 2 / OpenID Connect Client API for JavaScript Runtimes.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install openid-client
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
- Latest stable recorded at creation: 6.9.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists openid-client version 6.9.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/openid-client | 2026-12-12 |
| `ev-002` | Demand evidence: 28,980,698 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/openid-client | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
