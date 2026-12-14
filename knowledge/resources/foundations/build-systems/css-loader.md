---
schema_version: "2.0.0"
id: "tech:css-loader"
record_revision: 1
kind: "developer_tool"
name: "css-loader"
aliases: []
summary: css-loader interprets @import and url() like import/require() and resolves them for webpack.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "css-loader", github_repo: "webpack/css-loader"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/webpack/css-loader"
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
  note: "Listed on the npm registry at version 7.1.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.1.5","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-11-17"},{"major":"1","status":"eol","released_at":"2018-07-06"},{"major":"2","status":"eol","released_at":"2018-12-07"},{"major":"3","status":"eol","released_at":"2019-06-11"},{"major":"4","status":"eol","released_at":"2020-07-25"},{"major":"5","status":"eol","released_at":"2020-10-13"},{"major":"6","status":"eol","released_at":"2021-07-15"},{"major":"7","status":"current","released_at":"2024-04-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: css loader module for webpack."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:postcss
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists css-loader version 7.1.5 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/css-loader", "source_tier": "tier2_registry_advisory", "version_scope": "7.1.5", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 37,141,960 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/css-loader", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:css-loader: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/webpack/css-loader).'
    source_url: https://github.com/webpack/css-loader
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:postcss for tech:css-loader: npm registry dependencies of css-loader@7.1.5: postcss ^8.4.40 (source: https://registry.npmjs.org/css-loader).'
    source_url: https://registry.npmjs.org/css-loader
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:css-loader: npm registry dependencies of css-loader@7.1.5: semver ^7.6.3 (source: https://registry.npmjs.org/css-loader).'
    source_url: https://registry.npmjs.org/css-loader
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:css-loader: versions.tracked_majors (source: https://github.com/webpack/css-loader/releases).'
    source_url: https://github.com/webpack/css-loader/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/webpack/css-loader). README for webpack/css-loader describes “css loader module for webpack.” (heading: css-loader); install tokens seen: npm, yarn, pnpm; config f…'
    source_url: https://github.com/webpack/css-loader
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://github.com/webpack/css-loader). GitHub repo archived (archived_at absent)'
    source_url: https://github.com/webpack/css-loader
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/webpack/css-loader). README: ''The css-loader interprets @import and url() like import/require() and resolves them.'' and ''add the loader to your webpack configuration.'''
    source_url: https://github.com/webpack/css-loader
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
  interface: cli
  install_methods:
    - npm
    - yarn
    - pnpm
  primary_workflows:
    - webpack_css_loading
    - css_modules_processing
  config_files:
    - webpack.config.js
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# css-loader

## Overview
css loader module for webpack.

## When to use
- You are working on a npm project and need: css loader module for webpack.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install css-loader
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
| `ev-001` | npm registry lists css-loader version 7.1.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/css-loader | 2026-12-12 |
| `ev-002` | Demand evidence: 37,141,960 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/css-loader | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
