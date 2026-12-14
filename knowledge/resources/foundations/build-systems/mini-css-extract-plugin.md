---
schema_version: "2.0.0"
id: "tech:mini-css-extract-plugin"
record_revision: 1
kind: "runtime_toolchain"
name: "mini-css-extract-plugin"
aliases: []
summary: mini-css-extract-plugin extracts CSS into separate files, creating a CSS file for each JS file that contains CSS.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "mini-css-extract-plugin", github_repo: "webpack/mini-css-extract-plugin"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/webpack/mini-css-extract-plugin"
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
  note: "Listed on the npm registry at version 2.10.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.10.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-03-07"},{"major":"1","status":"eol","released_at":"2020-10-09"},{"major":"2","status":"current","released_at":"2021-06-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: extracts CSS into separate files."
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
  - target_id: tech:tapable
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists mini-css-extract-plugin version 2.10.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/mini-css-extract-plugin", "source_tier": "tier2_registry_advisory", "version_scope": "2.10.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 21,072,939 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/mini-css-extract-plugin", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:mini-css-extract-plugin: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/webpack/mini-css-extract-plugin).'
    source_url: https://github.com/webpack/mini-css-extract-plugin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:schema-utils for tech:mini-css-extract-plugin: npm registry dependencies of mini-css-extract-plugin@2.10.2: schema-utils ^4.0.0 (source: https://registry.npmjs.org/mini-css-extract-plugin).'
    source_url: https://registry.npmjs.org/mini-css-extract-plugin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:tapable for tech:mini-css-extract-plugin: npm registry dependencies of mini-css-extract-plugin@2.10.2: tapable ^2.2.1 (source: https://registry.npmjs.org/mini-css-extract-plugin).'
    source_url: https://registry.npmjs.org/mini-css-extract-plugin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:mini-css-extract-plugin: versions.tracked_majors (source: https://github.com/webpack/mini-css-extract-plugin/releases).'
    source_url: https://github.com/webpack/mini-css-extract-plugin/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/webpack/mini-css-extract-plugin). README for webpack/mini-css-extract-plugin describes “extracts CSS into separate files.”; install tokens seen: npm, yarn, pnpm.'
    source_url: https://github.com/webpack/mini-css-extract-plugin
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://github.com/webpack/mini-css-extract-plugin). GitHub repo archived (archived_at absent)'
    source_url: https://github.com/webpack/mini-css-extract-plugin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/webpack/mini-css-extract-plugin). README: ''This plugin extracts CSS into separate files. It creates a CSS file for each JS file that contains CSS.'''
    source_url: https://github.com/webpack/mini-css-extract-plugin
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
    - CSS
    - JavaScript
  install_methods:
    - npm
    - yarn
    - pnpm
  lockfile_formats: []
  supported_specs:
    - webpack CSS extraction into separate files
  native_targets:
    - node
---

# mini-css-extract-plugin

## Overview
extracts CSS into separate files.

## When to use
- You are working on a npm project and need: extracts CSS into separate files.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install mini-css-extract-plugin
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
- Latest stable recorded at creation: 2.10.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists mini-css-extract-plugin version 2.10.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/mini-css-extract-plugin | 2026-12-12 |
| `ev-002` | Demand evidence: 21,072,939 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/mini-css-extract-plugin | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
