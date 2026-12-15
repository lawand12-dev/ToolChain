---
schema_version: "2.0.0"
id: "tech:basic-auth"
record_revision: 3
kind: "library"
name: "basic-auth"
aliases: []
summary: basic-auth parses a basic auth authorization header string, returning an object with name and pass properties or undefined if the string is invalid.
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source"]
external_ids: {npm_package: "basic-auth", github_repo: "jshttp/basic-auth"}
links:
  official_site: null
  documentation: "https://github.com/jshttp/basic-auth/blob/HEAD/README.md"
  repository: "https://github.com/jshttp/basic-auth"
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
  note: "Listed on the npm registry at version 3.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.1.0", lts: null, tracked_majors: [{"major": "3", "status": "current", "released_at": "2026-08-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Basic auth parser (basic-auth package)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:express"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "basic-auth parses credentials that Express middleware can use to protect routes."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:passportjs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "basic-auth parsing can feed credential checks in Passport.js authentication flows."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in jshttp/basic-auth states MIT license terms for basic-auth.", source_url: "https://raw.githubusercontent.com/jshttp/basic-auth/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "3.1.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in jshttp/basic-auth describes basic-auth as a basic auth Authorization header parser.", source_url: "https://raw.githubusercontent.com/jshttp/basic-auth/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official jshttp/basic-auth releases page publishes the version release history for basic-auth.", source_url: "https://github.com/jshttp/basic-auth/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official package.json in jshttp/basic-auth at HEAD lists the basic-auth package manifest including its entry points.", source_url: "https://raw.githubusercontent.com/jshttp/basic-auth/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "3.1.0", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official jshttp/basic-auth repository is the project home of basic-auth."
    source_url: "https://github.com/jshttp/basic-auth"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README in jshttp/basic-auth states that this is a Node.js module available through the npm registry."
    source_url: "https://raw.githubusercontent.com/jshttp/basic-auth/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/jshttp/basic-auth). README: ''Generic basic auth Authorization header field parser for whatever.'' and ''Parse a basic auth authorization header string. This will return an…'
    source_url: https://github.com/jshttp/basic-auth
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official Express site is the project home of the Express web framework."
    source_url: "https://expressjs.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Passport.js site is the project home of the Passport authentication framework."
    source_url: "https://www.passportjs.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "basic-auth"
  install_command: "npm install basic-auth"
  module_formats: ["esm"]
maintainer:
  name: ulisesgascon
  type: unknown
---

# basic-auth

## Overview
Basic auth parser (basic-auth package).

## When to use
- You are working on a npm project and need: Basic auth parser (basic-auth package).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install basic-auth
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
- Latest stable recorded at creation: 3.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists basic-auth version 3.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/basic-auth | 2026-12-12 |
| `ev-002` | Demand evidence: 29,646,324 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/basic-auth | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
