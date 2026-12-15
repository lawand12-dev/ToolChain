---
schema_version: "2.0.0"
id: "tech:validate-npm-package-name"
record_revision: 3
kind: "library"
name: "validate-npm-package-name"
aliases: []
summary: "Give me a string and I'll tell you if it's a valid npm package name."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source"]
external_ids: {npm_package: "validate-npm-package-name", github_repo: "npm/validate-npm-package-name"}
links:
  official_site: null
  documentation: "https://github.com/npm/validate-npm-package-name/blob/HEAD/README.md"
  repository: "https://github.com/npm/validate-npm-package-name"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 8.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-11-12"},{"major":"2","status":"eol","released_at":"2015-01-20","snapshot_path":"knowledge/versions/tech-validate-npm-package-name/2.md","migration_url":"https://registry.npmjs.org/validate-npm-package-name"},{"major":"3","status":"eol","released_at":"2017-02-13","snapshot_path":"knowledge/versions/tech-validate-npm-package-name/3.md","migration_url":"https://registry.npmjs.org/validate-npm-package-name"},{"major":"4","status":"eol","released_at":"2022-03-29","snapshot_path":"knowledge/versions/tech-validate-npm-package-name/4.md","migration_url":"https://registry.npmjs.org/validate-npm-package-name"},{"major":"5","status":"unknown","released_at":"2022-10-14"},{"major":"6","status":"unknown","released_at":"2024-09-25"},{"major":"7","status":"unknown","released_at":"2025-10-22"},{"major":"8","status":"current","released_at":"2026-05-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Give me a string and I'll tell you if it's a valid npm package name."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:npm
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "validate-npm-package-name checks whether a string is a valid npm package name for Node.js tooling."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:yarn"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Package-name validation rules like those in validate-npm-package-name gate package publishing in registries and package managers such as Yarn."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official npm/validate-npm-package-name LICENSE file and package.json manifest state ISC license terms.", source_url: "https://raw.githubusercontent.com/npm/validate-npm-package-name/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official npm/validate-npm-package-name release v8.0.0 confirms version 8.0.0.", source_url: "https://github.com/npm/validate-npm-package-name/releases/tag/v8.0.0", source_tier: "tier1_official_primary", version_scope: "8.0.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official validate-npm-package-name package.json manifest at HEAD lists the package name validate-npm-package-name.", source_url: "https://raw.githubusercontent.com/npm/validate-npm-package-name/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official npm/validate-npm-package-name repository hosts the source code for validate-npm-package-name."
    source_url: "https://github.com/npm/validate-npm-package-name"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official npm/validate-npm-package-name releases page publishes the 8.x release history."
    source_url: "https://github.com/npm/validate-npm-package-name/releases"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official validate-npm-package-name README describes checking whether a string is a valid npm package name."
    source_url: "https://raw.githubusercontent.com/npm/validate-npm-package-name/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "validate-npm-package-name"
  install_command: "npm install validate-npm-package-name"
  module_formats: ["cjs"]
maintainer:
  name: saquibkhan
  type: unknown
---

# validate-npm-package-name

## Overview
Give me a string and I'll tell you if it's a valid npm package name.

## When to use
- You are working on a npm project and need: Give me a string and I'll tell you if it's a valid npm package name.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install validate-npm-package-name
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
- Latest stable recorded at creation: 8.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists validate-npm-package-name version 8.0.0 under license ISC (accessed 2026-12-12). | registry.npmjs.org/validate-npm-package-name | 2026-12-12 |
| `ev-002` | Demand evidence: 79,587,443 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/validate-npm-package-name | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
