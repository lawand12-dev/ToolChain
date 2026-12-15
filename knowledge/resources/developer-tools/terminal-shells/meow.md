---
schema_version: "2.0.0"
id: "tech:meow"
record_revision: 3
kind: "library"
name: "meow"
aliases: []
summary: meow is a CLI app helper that parses arguments, converts flags to camelCase, negates flags with the --no- prefix, and outputs version and help text.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "meow", github_repo: "sindresorhus/meow"}
links:
  official_site: null
  documentation: "https://github.com/sindresorhus/meow/blob/HEAD/readme.md"
  repository: "https://github.com/sindresorhus/meow"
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
  note: "Listed on the npm registry at version 14.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"14.1.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-10-12"},{"major":"2","status":"eol","released_at":"2014-10-21","snapshot_path":"knowledge/versions/tech-meow/2.md","migration_url":"https://registry.npmjs.org/meow"},{"major":"3","status":"eol","released_at":"2015-01-23","snapshot_path":"knowledge/versions/tech-meow/3.md","migration_url":"https://registry.npmjs.org/meow"},{"major":"4","status":"eol","released_at":"2017-11-26","snapshot_path":"knowledge/versions/tech-meow/4.md","migration_url":"https://registry.npmjs.org/meow"},{"major":"5","status":"eol","released_at":"2018-04-25","snapshot_path":"knowledge/versions/tech-meow/5.md","migration_url":"https://registry.npmjs.org/meow"},{"major":"6","status":"eol","released_at":"2019-12-07","snapshot_path":"knowledge/versions/tech-meow/6.md","migration_url":"https://registry.npmjs.org/meow"},{"major":"7","status":"eol","released_at":"2020-05-07","snapshot_path":"knowledge/versions/tech-meow/7.md","migration_url":"https://registry.npmjs.org/meow"},{"major":"8","status":"eol","released_at":"2020-10-28","snapshot_path":"knowledge/versions/tech-meow/8.md","migration_url":"https://registry.npmjs.org/meow"},{"major":"9","status":"eol","released_at":"2021-01-07","snapshot_path":"knowledge/versions/tech-meow/9.md","migration_url":"https://registry.npmjs.org/meow"},{"major":"10","status":"eol","released_at":"2021-05-05","snapshot_path":"knowledge/versions/tech-meow/10.md","migration_url":"https://registry.npmjs.org/meow"},{"major":"11","status":"eol","released_at":"2022-10-11","snapshot_path":"knowledge/versions/tech-meow/11.md","migration_url":"https://registry.npmjs.org/meow"},{"major":"12","status":"eol","released_at":"2023-05-02","snapshot_path":"knowledge/versions/tech-meow/12.md","migration_url":"https://registry.npmjs.org/meow"},{"major":"13","status":"unknown","released_at":"2023-12-22"},{"major":"14","status":"current","released_at":"2025-09-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: CLI app helper (meow package)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:yo
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: "tech:execa"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "meow-based CLIs commonly run alongside execa process helpers."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "meow builds command-line interfaces that run on Node.js."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the meow repository states MIT terms.", source_url: "https://github.com/sindresorhus/meow/blob/HEAD/license", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official meow repository README describes meow and its usage.", source_url: "https://github.com/sindresorhus/meow/blob/HEAD/readme.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json manifest in the meow repository declares the meow package.", source_url: "https://github.com/sindresorhus/meow/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sindresorhus/meow release v14.1.0 confirms meow version 14.1.0 published."
    source_url: "https://github.com/sindresorhus/meow/releases/tag/v14.1.0"
    source_tier: "tier1_official_primary"
    version_scope: "14.1.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official meow documentation describes using meow."
    source_url: "https://github.com/sindresorhus/meow/blob/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/sindresorhus/meow). Repository page: ''CLI app helper.'' README Features: ''Parses arguments'', ''Converts flags to camelCase'', ''Negates flags when using the --no- prefix'', ''…'
    source_url: https://github.com/sindresorhus/meow
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official sindresorhus/meow releases page lists published meow releases."
    source_url: "https://github.com/sindresorhus/meow/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "meow"
  install_command: "npm install meow"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# meow

## Overview
CLI app helper (meow package).

## When to use
- You are working on a npm project and need: CLI app helper (meow package).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install meow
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
- Latest stable recorded at creation: 14.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists meow version 14.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/meow | 2026-12-12 |
| `ev-002` | Demand evidence: 48,929,309 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/meow | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
