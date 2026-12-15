---
schema_version: "2.0.0"
id: "tech:eslint-plugin-import"
record_revision: 2
kind: "developer_tool"
name: "eslint-plugin-import"
aliases: []
summary: "Import with sanity (eslint-plugin-import package)."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "eslint-plugin-import", github_repo: "import-js/eslint-plugin-import"}
links:
  official_site: null
  documentation: "https://github.com/import-js/eslint-plugin-import/tree/main/docs"
  repository: "https://github.com/import-js/eslint-plugin-import"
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
  note: "Listed on the npm registry at version 2.32.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.32.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-03-17"},{"major":"1","status":"eol","released_at":"2016-02-25","snapshot_path":"knowledge/versions/tech-eslint-plugin-import/1.md","migration_url":"https://api.github.com/repos/import-js/eslint-plugin-import/releases?per_page=100&page=1"},{"major":"2","status":"current","released_at":"2021-02-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Import with sanity (eslint-plugin-import package)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official import-js/eslint-plugin-import LICENSE at v2.32.0 states MIT license terms.", source_url: "https://github.com/import-js/eslint-plugin-import/blob/v2.32.0/LICENSE", source_tier: "tier1_official_primary", version_scope: "2.32.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official import-js/eslint-plugin-import releases page publishes versioned releases and release activity for eslint-plugin-import.", source_url: "https://github.com/import-js/eslint-plugin-import/releases", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official import-js/eslint-plugin-import repository contains the eslint-plugin-import source code and project documentation."
    source_url: "https://github.com/import-js/eslint-plugin-import"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official import-js/eslint-plugin-import package.json at v2.32.0 declares debug as a dependency of eslint-plugin-import@2.32.0."
    source_url: "https://github.com/import-js/eslint-plugin-import/blob/v2.32.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official import-js/eslint-plugin-import package.json at v2.32.0 declares minimatch as a dependency of eslint-plugin-import@2.32.0."
    source_url: "https://github.com/import-js/eslint-plugin-import/blob/v2.32.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official import-js/eslint-plugin-import package.json at v2.32.0 declares semver as a dependency of eslint-plugin-import@2.32.0."
    source_url: "https://github.com/import-js/eslint-plugin-import/blob/v2.32.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official import-js/eslint-plugin-import releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/import-js/eslint-plugin-import/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/import-js/eslint-plugin-import). README for import-js/eslint-plugin-import describes “Import with sanity (eslint-plugin-import package).” (heading: eslint-plugin-i…'
    source_url: https://github.com/import-js/eslint-plugin-import
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-009"
    claim: "Official import-js/eslint-plugin-import releases page lists releases with publication dates used for lifecycle classification of tracked majors."
    source_url: "https://github.com/import-js/eslint-plugin-import/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: import-js
  type: company
  url: https://github.com/import-js
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - import_lint_rules
    - module_resolution_checks
  config_files:
    - eslint.config.js
    - .eslintrc
    - .eslintrc.js
    - .eslintrc.yml
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# eslint-plugin-import

## Overview
Import with sanity (eslint-plugin-import package).

## When to use
- You are working on a npm project and need: Import with sanity (eslint-plugin-import package).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install eslint-plugin-import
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
- Latest stable recorded at creation: 2.32.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists eslint-plugin-import version 2.32.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/eslint-plugin-import | 2026-12-12 |
| `ev-002` | Demand evidence: 80,760,002 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/eslint-plugin-import | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
