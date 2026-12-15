---
schema_version: "2.0.0"
id: "tech:set-cookie-parser"
record_revision: 3
kind: "library"
name: "set-cookie-parser"
aliases: []
summary: set-cookie-parser parses set-cookie headers into JavaScript objects, accepting a header value, an array of values, a Node.js response object, or a fetch() Response object.
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "set-cookie-parser", github_repo: "nfriedly/set-cookie-parser"}
links:
  official_site: null
  documentation: https://www.npmjs.com/package/set-cookie-parser
  repository: "https://github.com/nfriedly/set-cookie-parser"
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
  note: "Listed on the npm registry at version 4.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-07-01"},{"major":"2","status":"unknown","released_at":"2016-12-13"},{"major":"3","status":"unknown","released_at":"2026-01-12"},{"major":"4","status":"current","released_at":"2026-11-18"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Parses set-cookie headers into objects."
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
    evidence_ids: ["ev-007"]
  - target_id: "tech:cookie"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "set-cookie-parser parses Set-Cookie response headers into objects, while the cookie package parses Cookie request headers and serializes cookies for HTTP servers."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - target_id: "tech:tough-cookie"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "set-cookie-parser returns parsed cookie objects from headers, while tough-cookie implements an RFC6265 cookie jar for Node.js."
    status: "conditional"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official nfriedly/set-cookie-parser release v4.0.0 confirms latest stable version 4.0.0.", source_url: "https://github.com/nfriedly/set-cookie-parser/releases/tag/v4.0.0", source_tier: "tier1_official_primary", version_scope: "4.0.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official nfriedly/set-cookie-parser LICENSE states The MIT License (MIT) terms.", source_url: "https://raw.githubusercontent.com/nfriedly/set-cookie-parser/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD lists set-cookie-parser described as parsing set-cookie headers into objects.", source_url: "https://raw.githubusercontent.com/nfriedly/set-cookie-parser/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official nfriedly/set-cookie-parser repository contains the set-cookie-parser source code."
    source_url: "https://github.com/nfriedly/set-cookie-parser"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official nfriedly/set-cookie-parser releases page publishes the 4.x release history."
    source_url: "https://github.com/nfriedly/set-cookie-parser/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official nfriedly/set-cookie-parser source tree at v4.0.0 contains the 4.0.0 release tree."
    source_url: "https://github.com/nfriedly/set-cookie-parser/tree/v4.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "4.0.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official README states set-cookie-parser parses set-cookie headers into JavaScript objects and accepts a Node.js response object."
    source_url: "https://raw.githubusercontent.com/nfriedly/set-cookie-parser/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/nfriedly/set-cookie-parser). README: ''Parses set-cookie headers into JavaScript objects'' and ''Accepts a single set-cookie header value, an array of set-cookie header val…'
    source_url: https://github.com/nfriedly/set-cookie-parser
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "set-cookie-parser"
  install_command: "npm install set-cookie-parser"
  module_formats: ["esm", "cjs"]
maintainer:
  name: nfriedly
  type: unknown
---

# set-cookie-parser

## Overview
Parses set-cookie headers into objects.

## When to use
- You are working on a npm project and need: Parses set-cookie headers into objects.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install set-cookie-parser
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
- Latest stable recorded at creation: 4.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists set-cookie-parser version 4.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/set-cookie-parser | 2026-12-12 |
| `ev-002` | Demand evidence: 117,398,978 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/set-cookie-parser | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
