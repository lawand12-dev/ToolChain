---
schema_version: "2.0.0"
id: "tech:make-dir"
record_revision: 3
kind: "library"
name: "make-dir"
aliases: []
summary: "Make a directory and its parents if needed - Think mkdir -p."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "make-dir", github_repo: "sindresorhus/make-dir"}
links:
  official_site: null
  documentation: "https://github.com/sindresorhus/make-dir/blob/HEAD/readme.md"
  repository: "https://github.com/sindresorhus/make-dir"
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
  note: "Listed on the npm registry at version 5.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.1.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2017-05-09"},{"major":"2","status":"eol","released_at":"2019-02-04","snapshot_path":"knowledge/versions/tech-make-dir/2.md","migration_url":"https://registry.npmjs.org/make-dir"},{"major":"3","status":"eol","released_at":"2019-04-01","snapshot_path":"knowledge/versions/tech-make-dir/3.md","migration_url":"https://registry.npmjs.org/make-dir"},{"major":"4","status":"unknown","released_at":"2023-06-23"},{"major":"5","status":"current","released_at":"2024-05-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Make a directory and its parents if needed - Think mkdir -p."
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
  - target_id: "tech:mkdirp"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both create directories recursively, while make-dir README highlights its Promise API and fixes over mkdirp."
    status: "conditional"
    evidence_ids: ["ev-007"]
  - target_id: "tech:fs-extra"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both ease filesystem work in Node.js, while make-dir focuses on recursive directory creation and fs-extra provides broader filesystem utilities."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official make-dir license file states MIT License terms for make-dir.", source_url: "https://raw.githubusercontent.com/sindresorhus/make-dir/HEAD/license", source_tier: "tier1_official_primary", version_scope: "5.1.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official make-dir README describes making a directory and its parents if needed, like mkdir -p.", source_url: "https://github.com/sindresorhus/make-dir/blob/HEAD/readme.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official make-dir package.json defines make-dir version 5.1.0.", source_url: "https://raw.githubusercontent.com/sindresorhus/make-dir/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "5.1.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sindresorhus/make-dir releases page publishes the project versioned release history."
    source_url: "https://github.com/sindresorhus/make-dir/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sindresorhus/make-dir releases page lists published releases used to track the current release line."
    source_url: "https://github.com/sindresorhus/make-dir/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official make-dir README states it uses the native fs.mkdir recursive option in Node.js unless overridden."
    source_url: "https://raw.githubusercontent.com/sindresorhus/make-dir/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official isaacs/node-mkdirp repository publishes the mkdirp directory creation source code."
    source_url: "https://github.com/isaacs/node-mkdirp"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official jprichardson/node-fs-extra repository publishes the fs-extra filesystem utilities source code."
    source_url: "https://github.com/jprichardson/node-fs-extra"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "make-dir"
  install_command: "npm install make-dir"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# make-dir

## Overview
Make a directory and its parents if needed - Think mkdir -p.

## When to use
- You are working on a npm project and need: Make a directory and its parents if needed - Think mkdir -p.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install make-dir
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
- Latest stable recorded at creation: 5.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists make-dir version 5.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/make-dir | 2026-12-12 |
| `ev-002` | Demand evidence: 187,663,232 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/make-dir | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
