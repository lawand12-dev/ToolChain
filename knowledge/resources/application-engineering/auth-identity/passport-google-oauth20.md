---
schema_version: "2.0.0"
id: "tech:passport-google-oauth20"
record_revision: 3
kind: "library"
name: "passport-google-oauth20"
aliases: []
summary: "Google (OAuth 2.0) authentication strategy for Passport."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "passport-google-oauth20", github_repo: "jaredhanson/passport-google-oauth2"}
links:
  official_site: null
  documentation: https://www.passportjs.org/packages/passport-google-oauth20/?utm_source=github&utm_medium=referral&utm_campaign=passport-google-oauth20&utm_content=about
  repository: "https://github.com/jaredhanson/passport-google-oauth2"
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
  note: "Listed on the npm registry at version 2.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-02-04"},{"major":"2","status":"current","released_at":"2019-03-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Google (OAuth 2.0) authentication strategy for Passport."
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
    evidence_ids: ["ev-006"]
  - target_id: tech:passportjs
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "resource:oauth-2-specification"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The passport-google-oauth20 README describes authenticating with Google using OAuth 2.0."
    status: "verified"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jaredhanson/passport-google-oauth2 LICENSE file contains The MIT License text.", source_url: "https://raw.githubusercontent.com/jaredhanson/passport-google-oauth2/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jaredhanson/passport-google-oauth2 release v2.0.0 is the passport-google-oauth20 2.0.0 release recorded for this package.", source_url: "https://github.com/jaredhanson/passport-google-oauth2/releases/tag/v2.0.0", source_tier: "tier1_official_primary", version_scope: "2.0.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at tag v2.0.0 sets name passport-google-oauth20, version 2.0.0, license MIT and main ./lib.", source_url: "https://raw.githubusercontent.com/jaredhanson/passport-google-oauth2/v2.0.0/package.json", source_tier: "tier1_official_primary", version_scope: "2.0.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official package.json at tag v2.0.0 lists Jared Hanson as the passport-google-oauth20 author."
    source_url: "https://raw.githubusercontent.com/jaredhanson/passport-google-oauth2/v2.0.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "2.0.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jaredhanson/passport-google-oauth2 repository contains the Google Passport strategy source code."
    source_url: "https://github.com/jaredhanson/passport-google-oauth2"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official passport-google-oauth20 README states Sign In with Google integrates into applications supporting Connect-style middleware, including Express."
    source_url: "https://raw.githubusercontent.com/jaredhanson/passport-google-oauth2/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official passport-google-oauth20 README describes plugging into Passport for Google authentication in Node.js applications."
    source_url: "https://raw.githubusercontent.com/jaredhanson/passport-google-oauth2/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official jaredhanson/passport-google-oauth2 releases page lists the 2.x release history for this package."
    source_url: "https://github.com/jaredhanson/passport-google-oauth2/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "passport-google-oauth20"
  install_command: "npm install passport-google-oauth20"
  module_formats: ["cjs"]
maintainer:
  name: jaredhanson
  type: unknown
---

# passport-google-oauth20

## Overview
Google (OAuth 2.0) authentication strategy for Passport.

## When to use
- You are working on a npm project and need: Google (OAuth 2.0) authentication strategy for Passport.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install passport-google-oauth20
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
- Latest stable recorded at creation: 2.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists passport-google-oauth20 version 2.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/passport-google-oauth20 | 2026-12-12 |
| `ev-002` | Demand evidence: 1,920,270 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/passport-google-oauth20 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
