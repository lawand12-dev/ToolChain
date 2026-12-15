---
schema_version: "2.0.0"
id: "tech:compare-versions"
record_revision: 3
kind: "library"
name: "compare-versions"
aliases: []
summary: "Compare semver version strings to find greater, equal or lesser."
primary_category: "data-systems"
subcategory: "lakehouse-formats"
tags: ["open-source"]
external_ids: {npm_package: "compare-versions", github_repo: "omichelsen/compare-versions"}
links:
  official_site: null
  documentation: "https://github.com/omichelsen/compare-versions/blob/HEAD/README.md"
  repository: "https://github.com/omichelsen/compare-versions"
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
  note: "Listed on the npm registry at version 6.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.1.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-03-18"},{"major":"2","status":"eol","released_at":"2015-09-07","snapshot_path":"knowledge/versions/tech-compare-versions/2.md","migration_url":"https://registry.npmjs.org/compare-versions"},{"major":"3","status":"eol","released_at":"2016-08-08","snapshot_path":"knowledge/versions/tech-compare-versions/3.md","migration_url":"https://registry.npmjs.org/compare-versions"},{"major":"4","status":"unknown","released_at":"2021-10-31"},{"major":"5","status":"unknown","released_at":"2022-08-26"},{"major":"6","status":"current","released_at":"2023-07-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Compare semver version strings to find greater, equal or lesser."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react-native
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: "tech:semver"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "compare-versions compares semver strings, while the semver package also parses and ranges version constraints."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "compare-versions runs in Node.js applications."
    status: "verified"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in omichelsen/compare-versions states MIT license terms for compare-versions.", source_url: "https://raw.githubusercontent.com/omichelsen/compare-versions/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "6.1.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in omichelsen/compare-versions describes compare-versions as a tool to compare semver version strings.", source_url: "https://raw.githubusercontent.com/omichelsen/compare-versions/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json in omichelsen/compare-versions at HEAD lists the compare-versions package manifest including its entry points.", source_url: "https://raw.githubusercontent.com/omichelsen/compare-versions/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "6.1.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official omichelsen/compare-versions repository is the project home of compare-versions."
    source_url: "https://github.com/omichelsen/compare-versions"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official README in omichelsen/compare-versions states it runs in the browser as well as Node.js and React Native."
    source_url: "https://raw.githubusercontent.com/omichelsen/compare-versions/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official omichelsen/compare-versions releases page publishes the version release history for compare-versions."
    source_url: "https://github.com/omichelsen/compare-versions/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official npm/node-semver repository is the project home of semver."
    source_url: "https://github.com/npm/node-semver"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Node.js site is the project home of Node.js."
    source_url: "https://nodejs.org/en/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "compare-versions"
  install_command: "npm install compare-versions"
  module_formats: ["esm", "cjs"]
maintainer:
  name: omichelsen
  type: unknown
---

# compare-versions

## Overview
Compare semver version strings to find greater, equal or lesser.

## When to use
- You are working on a npm project and need: Compare semver version strings to find greater, equal or lesser.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install compare-versions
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
| `ev-001` | npm registry lists compare-versions version 6.1.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/compare-versions | 2026-12-12 |
| `ev-002` | Demand evidence: 30,460,529 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/compare-versions | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
