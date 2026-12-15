---
schema_version: "2.0.0"
id: "tech:wrap-ansi"
record_revision: 3
kind: "library"
name: "wrap-ansi"
aliases: []
summary: "Wordwrap a string with ANSI escape codes."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "wrap-ansi", github_repo: "chalk/wrap-ansi"}
links:
  official_site: null
  documentation: "https://github.com/chalk/wrap-ansi/blob/main/readme.md"
  repository: "https://github.com/chalk/wrap-ansi"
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
  note: "Listed on the npm registry at version 10.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.0.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-08-19"},{"major":"1","status":"eol","released_at":"2015-10-13","snapshot_path":"knowledge/versions/tech-wrap-ansi/1.md","migration_url":"https://registry.npmjs.org/wrap-ansi"},{"major":"2","status":"eol","released_at":"2015-12-01","snapshot_path":"knowledge/versions/tech-wrap-ansi/2.md","migration_url":"https://registry.npmjs.org/wrap-ansi"},{"major":"3","status":"eol","released_at":"2017-07-23","snapshot_path":"knowledge/versions/tech-wrap-ansi/3.md","migration_url":"https://registry.npmjs.org/wrap-ansi"},{"major":"4","status":"eol","released_at":"2018-08-31","snapshot_path":"knowledge/versions/tech-wrap-ansi/4.md","migration_url":"https://registry.npmjs.org/wrap-ansi"},{"major":"5","status":"eol","released_at":"2019-03-03","snapshot_path":"knowledge/versions/tech-wrap-ansi/5.md","migration_url":"https://registry.npmjs.org/wrap-ansi"},{"major":"6","status":"eol","released_at":"2019-06-11","snapshot_path":"knowledge/versions/tech-wrap-ansi/6.md","migration_url":"https://registry.npmjs.org/wrap-ansi"},{"major":"7","status":"eol","released_at":"2020-04-22","snapshot_path":"knowledge/versions/tech-wrap-ansi/7.md","migration_url":"https://registry.npmjs.org/wrap-ansi"},{"major":"8","status":"eol","released_at":"2021-04-16","snapshot_path":"knowledge/versions/tech-wrap-ansi/8.md","migration_url":"https://registry.npmjs.org/wrap-ansi"},{"major":"9","status":"unknown","released_at":"2023-10-28"},{"major":"10","status":"current","released_at":"2026-02-20"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Wordwrap a string with ANSI escape codes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Wrap-ansi wordwraps a string with ANSI escape codes in a package whose repository requires Node.js 22.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:ansi-styles
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:string-width
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official wrap-ansi package.json at v10.0.2 declares the MIT license.", source_url: "https://raw.githubusercontent.com/chalk/wrap-ansi/v10.0.2/package.json", source_tier: "tier1_official_primary", version_scope: "10.0.2", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official chalk/wrap-ansi repository presents wrap-ansi as a package to wordwrap a string with ANSI escape codes.", source_url: "https://github.com/chalk/wrap-ansi", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Wrap-ansi wordwraps a string with ANSI escape codes in a package whose repository requires Node.js 22.", "source_url": "https://github.com/chalk/wrap-ansi", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official wrap-ansi package.json at v10.0.2 declares type module.", source_url: "https://raw.githubusercontent.com/chalk/wrap-ansi/v10.0.2/package.json", source_tier: "tier1_official_primary", version_scope: "10.0.2", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official chalk/wrap-ansi repository is the project repository for wrap-ansi."
    source_url: "https://github.com/chalk/wrap-ansi"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official wrap-ansi package.json at v10.0.2 lists ansi-styles ^6.2.3 as a dependency."
    source_url: "https://raw.githubusercontent.com/chalk/wrap-ansi/v10.0.2/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "10.0.2"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official wrap-ansi package.json at v10.0.2 lists string-width ^8.2.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/chalk/wrap-ansi/v10.0.2/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "10.0.2"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official chalk/wrap-ansi releases page publishes the wrap-ansi release history used for tracked majors."
    source_url: "https://github.com/chalk/wrap-ansi/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "wrap-ansi"
  install_command: "npm install wrap-ansi"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# wrap-ansi

## Overview
Wordwrap a string with ANSI escape codes.

## When to use
- You are working on a npm project and need: Wordwrap a string with ANSI escape codes.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install wrap-ansi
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
- Latest stable recorded at creation: 10.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official wrap-ansi package.json at v10.0.2 declares the MIT license. | https://raw.githubusercontent.com/chalk/wrap-ansi/v10.0.2/package.json | 2026-12-15 |
| `ev-002` | Official chalk/wrap-ansi repository presents wrap-ansi as a package to wordwrap a string with ANSI escape codes. | https://github.com/chalk/wrap-ansi | 2026-12-15 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
