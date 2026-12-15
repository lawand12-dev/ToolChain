---
schema_version: "2.0.0"
id: "tech:libphonenumber-js"
record_revision: 3
kind: "library"
name: "Libphonenumber.js"
aliases: []
summary: "Libphonenumber-js phone number parsing and formatting library."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "libphonenumber-js"}
links:
  official_site: null
  documentation: https://gitlab.com/catamphetamine/libphonenumber-js/-/blob/master/README.md
  repository: https://gitlab.com/catamphetamine/libphonenumber-js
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
  note: "Listed on the npm registry at version 1.13.18 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.13.18", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2016-11-23"}, {major: "1", status: "current", released_at: "2018-01-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Libphonenumber-js phone number parsing and formatting library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:typescript
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: "tech:phonenumbers"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "libphonenumber-js and phonenumbers both port Google's libphonenumber parsing logic, in JavaScript and Python respectively."
    status: "conditional"
    evidence_ids: ["ev-006", "ev-004"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "libphonenumber-js is a JavaScript and TypeScript library usable from Node.js applications."
    status: "conditional"
    evidence_ids: ["ev-007", "ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official libphonenumber-js package.json on GitLab lists libphonenumber-js at version 1.13.18 under the MIT license.", source_url: "https://gitlab.com/catamphetamine/libphonenumber-js/-/raw/master/package.json", source_tier: "tier1_official_primary", version_scope: "1.13.18", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official libphonenumber-js LICENSE file on GitLab states the MIT license terms for the library.", source_url: "https://gitlab.com/catamphetamine/libphonenumber-js/-/raw/master/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official GitLab project is the canonical source repository for libphonenumber-js.", source_url: "https://gitlab.com/catamphetamine/libphonenumber-js", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official libphonenumber-js README on GitLab describes it as a smaller rewrite of Google's libphonenumber library in JavaScript and TypeScript."
    source_url: "https://gitlab.com/catamphetamine/libphonenumber-js/-/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official libphonenumber-js README describes the library as written in JavaScript and TypeScript, supporting its TypeScript usage."
    source_url: "https://gitlab.com/catamphetamine/libphonenumber-js/-/raw/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official phonenumbers repository on GitHub presents phonenumbers as a Python library."
    source_url: "https://github.com/daviddrysdale/python-phonenumbers"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Node.js site presents Node.js as an open-source, cross-platform JavaScript runtime."
    source_url: "https://nodejs.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "libphonenumber-js"
  install_command: "npm install libphonenumber-js"
  module_formats: ["esm", "cjs"]
maintainer:
  name: catamphetamine
  type: unknown
---

# Libphonenumber.js

## Overview
Libphonenumber-js phone number parsing and formatting library.

## When to use
- You are working on a npm project and need: Libphonenumber-js phone number parsing and formatting library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install libphonenumber-js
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
- Latest stable recorded at creation: 1.13.18 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists libphonenumber-js version 1.13.18 under license MIT (accessed 2026-12-12). | registry.npmjs.org/libphonenumber-js | 2026-12-12 |
| `ev-002` | Demand evidence: 49,845,695 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/libphonenumber-js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
