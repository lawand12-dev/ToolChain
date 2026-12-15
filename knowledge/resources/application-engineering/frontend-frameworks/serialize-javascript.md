---
schema_version: "2.0.0"
id: "tech:serialize-javascript"
record_revision: 3
kind: "library"
name: "serialize-javascript"
aliases: []
summary: "Serialize JavaScript to a superset of JSON that includes regular expressions and functions."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "serialize-javascript", github_repo: "yahoo/serialize-javascript"}
links:
  official_site: null
  documentation: "https://github.com/yahoo/serialize-javascript/blob/HEAD/README.md"
  repository: "https://github.com/yahoo/serialize-javascript"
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
  note: "Listed on the npm registry at version 7.1.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.1.5","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-09-16"},{"major":"2","status":"eol","released_at":"2019-09-04","snapshot_path":"knowledge/versions/tech-serialize-javascript/2.md","migration_url":"https://registry.npmjs.org/serialize-javascript"},{"major":"3","status":"eol","released_at":"2020-02-16","snapshot_path":"knowledge/versions/tech-serialize-javascript/3.md","migration_url":"https://registry.npmjs.org/serialize-javascript"},{"major":"4","status":"eol","released_at":"2020-06-08","snapshot_path":"knowledge/versions/tech-serialize-javascript/4.md","migration_url":"https://registry.npmjs.org/serialize-javascript"},{"major":"5","status":"eol","released_at":"2020-09-09","snapshot_path":"knowledge/versions/tech-serialize-javascript/5.md","migration_url":"https://registry.npmjs.org/serialize-javascript"},{"major":"6","status":"unknown","released_at":"2021-06-21"},{"major":"7","status":"current","released_at":"2025-10-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Serialize JavaScript to a superset of JSON that includes regular expressions and functions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:copy-webpack-plugin
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:webpack"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "serialize-javascript is used by webpack tooling such as copy-webpack-plugin to serialize JavaScript values into bundles."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "serialize-javascript is a CommonJS package (main index.js) for Node.js projects."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official yahoo/serialize-javascript LICENSE file is the license text for serialize-javascript (BSD-3-Clause).", source_url: "https://github.com/yahoo/serialize-javascript/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official yahoo/serialize-javascript release v7.1.5 confirms version 7.1.5 of serialize-javascript.", source_url: "https://github.com/yahoo/serialize-javascript/releases/tag/v7.1.5", source_tier: "tier1_official_primary", version_scope: "7.1.5", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD declares serialize-javascript: Serialize JavaScript to a superset of JSON that includes regular expressions and functions.", source_url: "https://github.com/yahoo/serialize-javascript/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official GitHub repository yahoo/serialize-javascript is the upstream source repository for serialize-javascript."
    source_url: "https://github.com/yahoo/serialize-javascript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official README at HEAD presents serialize-javascript as serialization to a superset of JSON that includes regular expressions, dates and functions."
    source_url: "https://github.com/yahoo/serialize-javascript/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD presents Serialize JavaScript as serializing to a superset of JSON that includes regular expressions, dates and functions."
    source_url: "https://github.com/yahoo/serialize-javascript/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "serialize-javascript"
  install_command: "npm install serialize-javascript"
  module_formats: ["cjs"]
maintainer:
  name: okuryu
  type: unknown
---

# serialize-javascript

## Overview
Serialize JavaScript to a superset of JSON that includes regular expressions and functions.

## When to use
- You are working on a npm project and need: Serialize JavaScript to a superset of JSON that includes regular expressions and functions.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install serialize-javascript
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
- Latest stable recorded at creation: 7.1.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists serialize-javascript version 7.1.5 under license BSD-3-Clause (accessed 2026-12-12). | registry.npmjs.org/serialize-javascript | 2026-12-12 |
| `ev-002` | Demand evidence: 62,171,212 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/serialize-javascript | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
