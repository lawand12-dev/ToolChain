---
schema_version: "2.0.0"
id: "tech:okta-okta-auth-js"
record_revision: 3
kind: "library"
name: "Okta Auth JS"
aliases: []
summary: "The Okta Auth SDK (Okta Auth JS package)."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "@okta/okta-auth-js", github_repo: "okta/okta-auth-js"}
links:
  official_site: null
  documentation: "https://developer.okta.com/docs/guides/auth-js/main/"
  repository: "https://github.com/okta/okta-auth-js"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 8.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-06-24"},{"major":"1","status":"eol","released_at":"2016-06-24","snapshot_path":"knowledge/versions/tech-okta-okta-auth-js/1.md","migration_url":"https://registry.npmjs.org/%40okta%2Fokta-auth-js"},{"major":"2","status":"eol","released_at":"2018-08-14","snapshot_path":"knowledge/versions/tech-okta-okta-auth-js/2.md","migration_url":"https://registry.npmjs.org/%40okta%2Fokta-auth-js"},{"major":"3","status":"eol","released_at":"2020-03-04","snapshot_path":"knowledge/versions/tech-okta-okta-auth-js/3.md","migration_url":"https://registry.npmjs.org/%40okta%2Fokta-auth-js"},{"major":"4","status":"eol","released_at":"2020-08-14","snapshot_path":"knowledge/versions/tech-okta-okta-auth-js/4.md","migration_url":"https://registry.npmjs.org/%40okta%2Fokta-auth-js"},{"major":"5","status":"eol","released_at":"2021-04-28","snapshot_path":"knowledge/versions/tech-okta-okta-auth-js/5.md","migration_url":"https://registry.npmjs.org/%40okta%2Fokta-auth-js"},{"major":"6","status":"eol","released_at":"2022-01-21","snapshot_path":"knowledge/versions/tech-okta-okta-auth-js/6.md","migration_url":"https://registry.npmjs.org/%40okta%2Fokta-auth-js"},{"major":"7","status":"unknown","released_at":"2022-09-22"},{"major":"8","status":"current","released_at":"2026-03-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The Okta Auth SDK (Okta Auth JS package)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:js-cookie
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:node-cache
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:okta"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "okta-auth-js is the Okta Auth SDK for browser applications using Okta identity services."
    status: "verified"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official okta/okta-auth-js LICENSE at HEAD states Apache-2.0 terms for Okta Auth JS.", source_url: "https://raw.githubusercontent.com/okta/okta-auth-js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official okta/okta-auth-js README describes Okta Auth JS: The Okta Auth SDK (Okta Auth JS package).", source_url: "https://raw.githubusercontent.com/okta/okta-auth-js/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official okta/okta-auth-js package.json manifest at HEAD identifies the @okta/okta-auth-js package.", source_url: "https://raw.githubusercontent.com/okta/okta-auth-js/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official okta/okta-auth-js repository is published under the okta GitHub account and hosts the Okta Auth JS source."
    source_url: "https://github.com/okta/okta-auth-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official okta/okta-auth-js package.json manifest at HEAD lists js-cookie for the @okta/okta-auth-js package."
    source_url: "https://raw.githubusercontent.com/okta/okta-auth-js/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official okta/okta-auth-js package.json manifest at HEAD lists node-cache for the @okta/okta-auth-js package."
    source_url: "https://raw.githubusercontent.com/okta/okta-auth-js/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official okta/okta-auth-js releases page lists versioned Okta Auth JS releases with their publication history."
    source_url: "https://github.com/okta/okta-auth-js/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Okta developer documentation covers Okta identity services including authentication and SSO."
    source_url: "https://developer.okta.com/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@okta/okta-auth-js"
  install_command: "npm install @okta/okta-auth-js"
  module_formats: ["esm", "cjs"]
maintainer:
  name: oktauploader
  type: unknown
---

# Okta Auth JS

## Overview
The Okta Auth SDK (Okta Auth JS package).

## When to use
- You are working on a npm project and need: The Okta Auth SDK (Okta Auth JS package).

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @okta/okta-auth-js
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
- Latest stable recorded at creation: 8.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @okta/okta-auth-js version 8.0.1 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@okta%2fokta-auth-js | 2026-12-12 |
| `ev-002` | Demand evidence: 1,191,464 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@okta%2Fokta-auth-js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
