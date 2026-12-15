---
schema_version: "2.0.0"
id: "tech:postcss-loader"
record_revision: 2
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
  documentation: "https://webpack.js.org/loaders/postcss-loader/"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: "tech:postcss"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "postcss-loader processes CSS with PostCSS inside webpack builds."
    status: "verified"
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official webpack/postcss-loader LICENSE at HEAD states MIT terms for postcss-loader.", source_url: "https://raw.githubusercontent.com/webpack/postcss-loader/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official webpack/postcss-loader release v8.2.2 confirms postcss-loader version 8.2.2.", source_url: "https://github.com/webpack/postcss-loader/releases/tag/v8.2.2", source_tier: "tier1_official_primary", version_scope: "8.2.2", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official webpack/postcss-loader repository is published under the webpack GitHub account and hosts the postcss-loader source."
    source_url: "https://github.com/webpack/postcss-loader"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official webpack/postcss-loader package.json manifest at HEAD lists cosmiconfig for the postcss-loader package."
    source_url: "https://raw.githubusercontent.com/webpack/postcss-loader/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official webpack/postcss-loader package.json manifest at HEAD lists semver for the postcss-loader package."
    source_url: "https://raw.githubusercontent.com/webpack/postcss-loader/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official webpack/postcss-loader releases page publishes the 8.x release history used for tracked majors."
    source_url: "https://github.com/webpack/postcss-loader/releases"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/webpack/postcss-loader). README for webpack/postcss-loader describes “PostCSS loader for webpack.”; install tokens seen: npm, yarn, pnpm.'
    source_url: https://github.com/webpack/postcss-loader
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official webpack/postcss-loader releases page lists versioned postcss-loader releases with their publication history."
    source_url: "https://github.com/webpack/postcss-loader/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/webpack/postcss-loader). README: ''A loader to process CSS using PostCSS.'' and ''You need webpack v5 to use the latest version.'''
    source_url: https://github.com/webpack/postcss-loader
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-010"
    claim: "Official PostCSS site describes PostCSS as a CSS transformation tool and parser."
    source_url: "https://postcss.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
