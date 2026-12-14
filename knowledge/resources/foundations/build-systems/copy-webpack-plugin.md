---
schema_version: "2.0.0"
id: "tech:copy-webpack-plugin"
record_revision: 1
kind: "runtime_toolchain"
name: "copy-webpack-plugin"
aliases: []
summary: copy-webpack-plugin copies existing individual files or entire directories to the webpack build directory.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "copy-webpack-plugin", github_repo: "webpack/copy-webpack-plugin"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/webpack/copy-webpack-plugin"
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
  note: "Listed on the npm registry at version 14.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"14.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-10-23"},{"major":"2","status":"eol","released_at":"2016-10-23"},{"major":"3","status":"eol","released_at":"2016-10-23"},{"major":"4","status":"eol","released_at":"2016-10-23"},{"major":"5","status":"eol","released_at":"2019-02-20"},{"major":"6","status":"eol","released_at":"2020-05-15"},{"major":"7","status":"eol","released_at":"2020-12-10"},{"major":"8","status":"eol","released_at":"2021-03-04"},{"major":"9","status":"eol","released_at":"2021-05-21"},{"major":"10","status":"eol","released_at":"2021-11-17"},{"major":"11","status":"eol","released_at":"2022-05-17"},{"major":"12","status":"eol","released_at":"2024-01-10"},{"major":"13","status":"eol","released_at":"2025-02-27"},{"major":"14","status":"current","released_at":"2026-03-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Copy files && directories with webpack."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:schema-utils
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:serialize-javascript
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists copy-webpack-plugin version 14.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/copy-webpack-plugin", "source_tier": "tier2_registry_advisory", "version_scope": "14.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 16,137,257 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/copy-webpack-plugin", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:copy-webpack-plugin: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/webpack/copy-webpack-plugin).'
    source_url: https://github.com/webpack/copy-webpack-plugin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:schema-utils for tech:copy-webpack-plugin: npm registry dependencies of copy-webpack-plugin@14.0.0: schema-utils ^4.2.0 (source: https://registry.npmjs.org/copy-webpack-plugin).'
    source_url: https://registry.npmjs.org/copy-webpack-plugin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:serialize-javascript for tech:copy-webpack-plugin: npm registry dependencies of copy-webpack-plugin@14.0.0: serialize-javascript ^7.0.3 (source: https://registry.npmjs.org/copy-webpack-plugin).'
    source_url: https://registry.npmjs.org/copy-webpack-plugin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:copy-webpack-plugin: versions.tracked_majors (source: https://github.com/webpack/copy-webpack-plugin/releases).'
    source_url: https://github.com/webpack/copy-webpack-plugin/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/webpack/copy-webpack-plugin). README for webpack/copy-webpack-plugin describes “Copy files && directories with webpack.”; install tokens seen: npm, yarn, pnpm.'
    source_url: https://github.com/webpack/copy-webpack-plugin
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://github.com/webpack/copy-webpack-plugin). GitHub repo archived (archived_at absent)'
    source_url: https://github.com/webpack/copy-webpack-plugin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/webpack/copy-webpack-plugin). README: ''Copies existing individual files or entire directories to the build directory.'''
    source_url: https://github.com/webpack/copy-webpack-plugin
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: webpack
  type: company
  url: https://github.com/webpack
spec:
  role: bundler
  target_languages:
    - JavaScript
  install_methods:
    - npm
    - yarn
    - pnpm
  lockfile_formats: []
  supported_specs:
    - webpack 5 copy patterns API
  native_targets:
    - node
---

# copy-webpack-plugin

## Overview
Copy files && directories with webpack.

## When to use
- You are working on a npm project and need: Copy files && directories with webpack.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install copy-webpack-plugin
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
- Latest stable recorded at creation: 14.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists copy-webpack-plugin version 14.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/copy-webpack-plugin | 2026-12-12 |
| `ev-002` | Demand evidence: 16,137,257 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/copy-webpack-plugin | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
