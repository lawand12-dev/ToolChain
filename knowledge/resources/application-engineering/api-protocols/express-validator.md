---
schema_version: "2.0.0"
id: "tech:express-validator"
record_revision: 3
kind: "library"
name: "Express Validator"
aliases: []
summary: "Express middleware for server-side input validation."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "express-validator", github_repo: "express-validator/express-validator"}
links:
  official_site: "https://express-validator.github.io"
  documentation: "https://express-validator.github.io/docs/"
  repository: "https://github.com/express-validator/express-validator"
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
  note: "Listed on the npm registry at version 7.3.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.3.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-10-05"},{"major":"1","status":"eol","released_at":"2013-11-11","snapshot_path":"knowledge/versions/tech-express-validator/1.md","migration_url":"https://registry.npmjs.org/express-validator"},{"major":"2","status":"eol","released_at":"2014-03-10","snapshot_path":"knowledge/versions/tech-express-validator/2.md","migration_url":"https://registry.npmjs.org/express-validator"},{"major":"3","status":"eol","released_at":"2016-11-24","snapshot_path":"knowledge/versions/tech-express-validator/3.md","migration_url":"https://registry.npmjs.org/express-validator"},{"major":"4","status":"eol","released_at":"2017-08-27","snapshot_path":"knowledge/versions/tech-express-validator/4.md","migration_url":"https://registry.npmjs.org/express-validator"},{"major":"5","status":"eol","released_at":"2018-02-10","snapshot_path":"knowledge/versions/tech-express-validator/5.md","migration_url":"https://registry.npmjs.org/express-validator"},{"major":"6","status":"unknown","released_at":"2019-06-20"},{"major":"7","status":"current","released_at":"2023-04-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Express middleware for server-side input validation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:validator
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:express"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "express-validator provides validation middleware for Express applications."
    status: "verified"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official express-validator/express-validator LICENSE at HEAD states MIT terms for Express Validator.", source_url: "https://raw.githubusercontent.com/express-validator/express-validator/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official express-validator/express-validator release v7.3.2 confirms Express Validator version 7.3.2.", source_url: "https://github.com/express-validator/express-validator/releases/tag/v7.3.2", source_tier: "tier1_official_primary", version_scope: "7.3.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official express-validator/express-validator package.json manifest at HEAD identifies the express-validator package.", source_url: "https://raw.githubusercontent.com/express-validator/express-validator/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official express-validator/express-validator repository is published under the express-validator GitHub account and hosts the Express Validator source."
    source_url: "https://github.com/express-validator/express-validator"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official express-validator/express-validator package.json manifest at HEAD lists lodash for the express-validator package."
    source_url: "https://raw.githubusercontent.com/express-validator/express-validator/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official express-validator/express-validator package.json manifest at HEAD lists validator for the express-validator package."
    source_url: "https://raw.githubusercontent.com/express-validator/express-validator/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official express-validator/express-validator releases page lists versioned Express Validator releases with their publication history."
    source_url: "https://github.com/express-validator/express-validator/releases"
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
  package_name: "express-validator"
  install_command: "npm install express-validator"
  module_formats: ["cjs"]
maintainer:
  name: ctavan
  type: unknown
---

# Express Validator

## Overview
Express middleware for server-side input validation.

## When to use
- You are working on a npm project and need: Express middleware for server-side input validation.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install express-validator
```

## Configuration and usage
See the upstream documentation at https://express-validator.github.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 7.3.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists express-validator version 7.3.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/express-validator | 2026-12-12 |
| `ev-002` | Demand evidence: 2,168,074 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/express-validator | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
