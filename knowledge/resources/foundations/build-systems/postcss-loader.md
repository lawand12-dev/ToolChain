---
schema_version: "2.0.0"
id: "tech:postcss-loader"
record_revision: 1
kind: "runtime_toolchain"
name: "postcss-loader"
aliases: []
summary: postcss-loader is a loader for webpack to process CSS using PostCSS, requiring webpack v5 for the current version.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "postcss-loader", github_repo: "webpack/postcss-loader"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/webpack/postcss-loader"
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
  note: "Listed on the npm registry at version 8.2.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.2.2","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2017-05-08"},{"major":"3","status":"eol","released_at":"2018-08-08","snapshot_path":"knowledge/versions/tech-postcss-loader/3.md","migration_url":"https://registry.npmjs.org/postcss-loader"},{"major":"4","status":"eol","released_at":"2020-09-07","snapshot_path":"knowledge/versions/tech-postcss-loader/4.md","migration_url":"https://registry.npmjs.org/postcss-loader"},{"major":"5","status":"eol","released_at":"2021-02-02","snapshot_path":"knowledge/versions/tech-postcss-loader/5.md","migration_url":"https://registry.npmjs.org/postcss-loader"},{"major":"6","status":"eol","released_at":"2021-06-10","snapshot_path":"knowledge/versions/tech-postcss-loader/6.md","migration_url":"https://registry.npmjs.org/postcss-loader"},{"major":"7","status":"unknown","released_at":"2022-05-18"},{"major":"8","status":"current","released_at":"2024-01-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: PostCSS loader for webpack."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cosmiconfig
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists postcss-loader version 8.2.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/postcss-loader", "source_tier": "tier2_registry_advisory", "version_scope": "8.2.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 23,580,916 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/postcss-loader", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:postcss-loader: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/webpack/postcss-loader).'
    source_url: https://github.com/webpack/postcss-loader
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:cosmiconfig for tech:postcss-loader: npm registry dependencies of postcss-loader@8.2.2: cosmiconfig ^9.0.0 (source: https://registry.npmjs.org/postcss-loader).'
    source_url: https://registry.npmjs.org/postcss-loader
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:postcss-loader: npm registry dependencies of postcss-loader@8.2.2: semver ^7.6.2 (source: https://registry.npmjs.org/postcss-loader).'
    source_url: https://registry.npmjs.org/postcss-loader
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:postcss-loader: versions.tracked_majors (source: https://github.com/webpack/postcss-loader/releases).'
    source_url: https://github.com/webpack/postcss-loader/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/webpack/postcss-loader). README for webpack/postcss-loader describes “PostCSS loader for webpack.”; install tokens seen: npm, yarn, pnpm.'
    source_url: https://github.com/webpack/postcss-loader
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/postcss-loader). npm time: major 2 last published 2018-07-10; major 4 first published 2020-09-07; zero publishes since || npm time: major 3 last…'
    source_url: https://registry.npmjs.org/postcss-loader
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/webpack/postcss-loader). README: ''A loader to process CSS using PostCSS.'' and ''You need webpack v5 to use the latest version.'''
    source_url: https://github.com/webpack/postcss-loader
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
  role: compiler
  target_languages:
    - CSS
  install_methods:
    - npm
    - yarn
    - pnpm
  lockfile_formats: []
  supported_specs:
    - webpack loader API
    - PostCSS processing pipeline
  native_targets:
    - node
---

# postcss-loader

## Overview
PostCSS loader for webpack.

## When to use
- You are working on a npm project and need: PostCSS loader for webpack.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install postcss-loader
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
- Latest stable recorded at creation: 8.2.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists postcss-loader version 8.2.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/postcss-loader | 2026-12-12 |
| `ev-002` | Demand evidence: 23,580,916 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/postcss-loader | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
