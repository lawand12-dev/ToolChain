---
schema_version: "2.0.0"
id: "tech:tough-cookie"
record_revision: 3
kind: "library"
name: "tough-cookie"
aliases: []
summary: "RFC6265 Cookies and Cookie Jar for node.js."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "tough-cookie", github_repo: "salesforce/tough-cookie"}
links:
  official_site: null
  documentation: "https://github.com/salesforce/tough-cookie/blob/HEAD/README.md"
  repository: "https://github.com/salesforce/tough-cookie"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.1.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-10-21"},{"major":"1","status":"eol","released_at":"2015-04-28","snapshot_path":"knowledge/versions/tech-tough-cookie/1.md","migration_url":"https://registry.npmjs.org/tough-cookie"},{"major":"2","status":"eol","released_at":"2015-06-10","snapshot_path":"knowledge/versions/tech-tough-cookie/2.md","migration_url":"https://registry.npmjs.org/tough-cookie"},{"major":"3","status":"eol","released_at":"2019-01-08","snapshot_path":"knowledge/versions/tech-tough-cookie/3.md","migration_url":"https://registry.npmjs.org/tough-cookie"},{"major":"4","status":"unknown","released_at":"2020-03-19"},{"major":"5","status":"unknown","released_at":"2024-09-09"},{"major":"6","status":"current","released_at":"2025-08-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: RFC6265 Cookies and Cookie Jar for node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Tough-cookie provides RFC6265 cookies and a CookieJar for Node.js.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:cookie", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both handle HTTP cookies in JavaScript; tough-cookie provides an RFC6265 CookieJar while cookie focuses on parsing and serializing cookie headers.", "status": "conditional", "evidence_ids": ["ev-002", "ev-007"]}
  - {"target_id": "tech:axios", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "tough-cookie CookieJar can persist cookies for HTTP clients such as Axios in Node.js applications.", "status": "conditional", "evidence_ids": ["ev-008"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official tough-cookie LICENSE file states BSD-style redistribution terms for the package.", source_url: "https://raw.githubusercontent.com/salesforce/tough-cookie/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official salesforce/tough-cookie release v6.1.1 confirms tough-cookie version 6.1.1.", source_url: "https://github.com/salesforce/tough-cookie/releases/tag/v6.1.1", source_tier: "tier1_official_primary", version_scope: "6.1.1", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Tough-cookie provides RFC6265 cookies and a CookieJar for Node.js.", "source_url": "https://github.com/salesforce/tough-cookie", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official tough-cookie package.json at HEAD declares the tough-cookie package.", source_url: "https://raw.githubusercontent.com/salesforce/tough-cookie/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official salesforce/tough-cookie repository publishes the tough-cookie source code."
    source_url: "https://github.com/salesforce/tough-cookie"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official salesforce/tough-cookie releases page publishes the 6.x release history used for tracked majors."
    source_url: "https://github.com/salesforce/tough-cookie/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official cookie repository describes cookie as an HTTP server cookie parsing and serialization utility."
    source_url: "https://github.com/jshttp/cookie"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Axios repository describes Axios as a promise-based HTTP client for browsers and Node.js."
    source_url: "https://github.com/axios/axios"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "tough-cookie"
  install_command: "npm install tough-cookie"
  module_formats: ["esm", "cjs"]
maintainer:
  name: awaterma
  type: unknown
---

# tough-cookie

## Overview
RFC6265 Cookies and Cookie Jar for node.js.

## When to use
- You are working on a npm project and need: RFC6265 Cookies and Cookie Jar for node.js.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install tough-cookie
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
- Latest stable recorded at creation: 6.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists tough-cookie version 6.1.1 under license BSD-3-Clause (accessed 2026-12-12). | registry.npmjs.org/tough-cookie | 2026-12-12 |
| `ev-002` | Demand evidence: 215,586,017 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/tough-cookie | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
