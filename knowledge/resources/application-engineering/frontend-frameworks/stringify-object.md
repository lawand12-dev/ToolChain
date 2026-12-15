---
schema_version: "2.0.0"
id: "tech:stringify-object"
record_revision: 3
kind: "library"
name: "stringify-object"
aliases: []
summary: "Stringify an object/array like JSON.stringify just without all the double-quotes."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "stringify-object", github_repo: "sindresorhus/stringify-object"}
links:
  official_site: null
  documentation: "https://github.com/sindresorhus/stringify-object/blob/HEAD/readme.md"
  repository: "https://github.com/sindresorhus/stringify-object"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 7.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-12-11"},{"major":"1","status":"eol","released_at":"2014-08-14","snapshot_path":"knowledge/versions/tech-stringify-object/1.md","migration_url":"https://registry.npmjs.org/stringify-object"},{"major":"2","status":"eol","released_at":"2015-05-08","snapshot_path":"knowledge/versions/tech-stringify-object/2.md","migration_url":"https://registry.npmjs.org/stringify-object"},{"major":"3","status":"eol","released_at":"2016-11-08","snapshot_path":"knowledge/versions/tech-stringify-object/3.md","migration_url":"https://registry.npmjs.org/stringify-object"},{"major":"4","status":"eol","released_at":"2021-08-22","snapshot_path":"knowledge/versions/tech-stringify-object/4.md","migration_url":"https://registry.npmjs.org/stringify-object"},{"major":"5","status":"eol","released_at":"2023-01-16","snapshot_path":"knowledge/versions/tech-stringify-object/5.md","migration_url":"https://registry.npmjs.org/stringify-object"},{"major":"6","status":"unknown","released_at":"2025-09-07"},{"major":"7","status":"current","released_at":"2026-07-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Stringify an object/array like JSON.stringify just without all the double-quotes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:shadcn-ui
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:serialize-javascript"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "stringify-object and serialize-javascript both serialize JavaScript values; stringify-object targets readable output without double quotes while serialize-javascript targets safe embedding in HTML."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "stringify-object declares a Node.js >=22 engine in its package manifest."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official stringify-object package.json manifest at HEAD lists license BSD-2-Clause.", source_url: "https://raw.githubusercontent.com/sindresorhus/stringify-object/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sindresorhus/stringify-object release v7.0.0 confirms version 7.0.0.", source_url: "https://github.com/sindresorhus/stringify-object/releases/tag/v7.0.0", source_tier: "tier1_official_primary", version_scope: "7.0.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official stringify-object package.json manifest at HEAD lists the package name stringify-object and a Node.js >=22 engine.", source_url: "https://raw.githubusercontent.com/sindresorhus/stringify-object/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sindresorhus/stringify-object repository hosts the source code for stringify-object."
    source_url: "https://github.com/sindresorhus/stringify-object"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sindresorhus/stringify-object releases page publishes the 7.x release history."
    source_url: "https://github.com/sindresorhus/stringify-object/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official stringify-object readme describes stringifying an object like JSON.stringify without double quotes, including circular references."
    source_url: "https://raw.githubusercontent.com/sindresorhus/stringify-object/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "stringify-object"
  install_command: "npm install stringify-object"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# stringify-object

## Overview
Stringify an object/array like JSON.stringify just without all the double-quotes.

## When to use
- You are working on a npm project and need: Stringify an object/array like JSON.stringify just without all the double-quotes.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install stringify-object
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
- Latest stable recorded at creation: 7.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists stringify-object version 7.0.0 under license BSD-2-Clause (accessed 2026-12-12). | registry.npmjs.org/stringify-object | 2026-12-12 |
| `ev-002` | Demand evidence: 41,401,160 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/stringify-object | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
