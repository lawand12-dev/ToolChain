---
schema_version: "2.0.0"
id: "tech:http-proxy-middleware"
record_revision: 3
kind: "library"
name: "http-proxy-middleware"
aliases: []
summary: "The one-liner node.js proxy middleware for connect, express, next.js and more."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source"]
external_ids: {npm_package: "http-proxy-middleware", github_repo: "chimurai/http-proxy-middleware"}
links:
  official_site: null
  documentation: "https://github.com/chimurai/http-proxy-middleware/blob/HEAD/README.md"
  repository: "https://github.com/chimurai/http-proxy-middleware"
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
  note: "Listed on the npm registry at version 4.2.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.2.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-03-14"},{"major":"1","status":"eol","released_at":"2020-02-18","snapshot_path":"knowledge/versions/tech-http-proxy-middleware/1.md","migration_url":"https://registry.npmjs.org/http-proxy-middleware"},{"major":"2","status":"unknown","released_at":"2021-05-07"},{"major":"3","status":"unknown","released_at":"2024-04-01"},{"major":"4","status":"current","released_at":"2026-05-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The one-liner node.js proxy middleware for connect, express, next.js and more."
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
    evidence_ids: ["ev-005"]
  - target_id: tech:micromatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:express"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "http-proxy-middleware provides proxy middleware for Express and Connect applications."
    status: "verified"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official chimurai/http-proxy-middleware LICENSE at HEAD states MIT terms for http-proxy-middleware.", source_url: "https://raw.githubusercontent.com/chimurai/http-proxy-middleware/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official chimurai/http-proxy-middleware release v4.2.2 confirms http-proxy-middleware version 4.2.2.", source_url: "https://github.com/chimurai/http-proxy-middleware/releases/tag/v4.2.2", source_tier: "tier1_official_primary", version_scope: "4.2.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official chimurai/http-proxy-middleware package.json manifest at HEAD identifies the http-proxy-middleware package.", source_url: "https://raw.githubusercontent.com/chimurai/http-proxy-middleware/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official chimurai/http-proxy-middleware repository is published under the chimurai GitHub account and hosts the http-proxy-middleware source."
    source_url: "https://github.com/chimurai/http-proxy-middleware"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official chimurai/http-proxy-middleware package.json manifest at HEAD lists debug for the http-proxy-middleware package."
    source_url: "https://raw.githubusercontent.com/chimurai/http-proxy-middleware/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official chimurai/http-proxy-middleware package.json manifest at HEAD lists micromatch for the http-proxy-middleware package."
    source_url: "https://raw.githubusercontent.com/chimurai/http-proxy-middleware/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official chimurai/http-proxy-middleware releases page lists versioned http-proxy-middleware releases with their publication history."
    source_url: "https://github.com/chimurai/http-proxy-middleware/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Express site describes Express as a fast, unopinionated Node.js web framework."
    source_url: "https://expressjs.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "http-proxy-middleware"
  install_command: "npm install http-proxy-middleware"
  module_formats: ["esm"]
maintainer:
  name: chimurai
  type: unknown
---

# http-proxy-middleware

## Overview
The one-liner node.js proxy middleware for connect, express, next.js and more.

## When to use
- You are working on a npm project and need: The one-liner node.js proxy middleware for connect, express, next.js and more.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install http-proxy-middleware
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
- Latest stable recorded at creation: 4.2.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists http-proxy-middleware version 4.2.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/http-proxy-middleware | 2026-12-12 |
| `ev-002` | Demand evidence: 32,297,872 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/http-proxy-middleware | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
