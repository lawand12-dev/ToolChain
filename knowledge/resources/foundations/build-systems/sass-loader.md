---
schema_version: "2.0.0"
id: "tech:sass-loader"
record_revision: 3
kind: "runtime_toolchain"
name: "sass-loader"
aliases: []
summary: sass-loader loads a Sass/SCSS file and compiles it to CSS for webpack.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "sass-loader", github_repo: "webpack/sass-loader"}
links:
  official_site: null
  documentation: "https://github.com/webpack/sass-loader/blob/HEAD/README.md"
  repository: "https://github.com/webpack/sass-loader"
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
  note: "Listed on the npm registry at version 17.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"17.1.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-11-17"},{"major":"1","status":"eol","released_at":"2015-03-22","snapshot_path":"knowledge/versions/tech-sass-loader/1.md","migration_url":"https://registry.npmjs.org/sass-loader"},{"major":"2","status":"eol","released_at":"2015-08-06","snapshot_path":"knowledge/versions/tech-sass-loader/2.md","migration_url":"https://registry.npmjs.org/sass-loader"},{"major":"3","status":"eol","released_at":"2015-09-30","snapshot_path":"knowledge/versions/tech-sass-loader/3.md","migration_url":"https://registry.npmjs.org/sass-loader"},{"major":"4","status":"eol","released_at":"2016-06-27","snapshot_path":"knowledge/versions/tech-sass-loader/4.md","migration_url":"https://registry.npmjs.org/sass-loader"},{"major":"5","status":"eol","released_at":"2017-02-13","snapshot_path":"knowledge/versions/tech-sass-loader/5.md","migration_url":"https://registry.npmjs.org/sass-loader"},{"major":"6","status":"eol","released_at":"2017-02-13","snapshot_path":"knowledge/versions/tech-sass-loader/6.md","migration_url":"https://registry.npmjs.org/sass-loader"},{"major":"7","status":"eol","released_at":"2018-04-13","snapshot_path":"knowledge/versions/tech-sass-loader/7.md","migration_url":"https://registry.npmjs.org/sass-loader"},{"major":"8","status":"eol","released_at":"2019-08-29","snapshot_path":"knowledge/versions/tech-sass-loader/8.md","migration_url":"https://registry.npmjs.org/sass-loader"},{"major":"9","status":"eol","released_at":"2020-07-02","snapshot_path":"knowledge/versions/tech-sass-loader/9.md","migration_url":"https://registry.npmjs.org/sass-loader"},{"major":"10","status":"unknown","released_at":"2020-08-24"},{"major":"11","status":"eol","released_at":"2021-02-05","snapshot_path":"knowledge/versions/tech-sass-loader/11.md","migration_url":"https://registry.npmjs.org/sass-loader"},{"major":"12","status":"eol","released_at":"2021-06-01","snapshot_path":"knowledge/versions/tech-sass-loader/12.md","migration_url":"https://registry.npmjs.org/sass-loader"},{"major":"13","status":"unknown","released_at":"2022-05-18"},{"major":"14","status":"unknown","released_at":"2024-01-15"},{"major":"15","status":"unknown","released_at":"2024-07-23"},{"major":"16","status":"unknown","released_at":"2024-07-26"},{"major":"17","status":"current","released_at":"2026-05-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Sass loader for webpack."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:less-loader", relation: "alternative_to", status: "conditional", conditions: "Sass Loader is the Sass loader for webpack, while Less Loader compiles Less to CSS for webpack.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:sass", relation: "works_with", status: "verified", conditions: "sass-loader package.json declares peerDependency sass ^1.3.0 for compiling Sass to CSS.", evidence_ids: ["ev-003"]}
  - {target_id: "tech:webpack", relation: "works_with", status: "verified", conditions: "sass-loader is the Sass loader for webpack per its README and package description.", evidence_ids: ["ev-005"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official webpack/sass-loader LICENSE file states MIT license terms under JS Foundation and contributor copyright notices.", source_url: "https://raw.githubusercontent.com/webpack/sass-loader/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sass-loader package.json describes sass-loader as the Sass loader for webpack.", source_url: "https://raw.githubusercontent.com/webpack/sass-loader/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official sass-loader package.json lists author J. Tangelder and peerDependencies sass and webpack ^5.0.0."
    source_url: "https://raw.githubusercontent.com/webpack/sass-loader/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official webpack/sass-loader releases page publishes the sass-loader release history used to track current majors."
    source_url: "https://github.com/webpack/sass-loader/releases"
    source_tier: "tier1_official_primary"
    version_scope: "17.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/webpack/sass-loader). README for webpack/sass-loader describes “Sass loader for webpack.”; install tokens seen: npm, yarn, pnpm.'
    source_url: https://github.com/webpack/sass-loader
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-006"
    claim: "Official webpack/sass-loader releases page lists versioned sass-loader releases including the 17.x line."
    source_url: "https://github.com/webpack/sass-loader/releases"
    source_tier: "tier1_official_primary"
    version_scope: "17.x"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/webpack/sass-loader). README: ''Loads a Sass/SCSS file and compiles it to CSS.'' (under the sass-loader heading).'
    source_url: https://github.com/webpack/sass-loader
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
    - Sass
    - SCSS
    - CSS
  install_methods:
    - npm
    - yarn
    - pnpm
  lockfile_formats: []
  supported_specs:
    - webpack loader API
    - Sass compilation to CSS
  native_targets:
    - node
---

# sass-loader

## Overview
Sass loader for webpack.

## When to use
- You are working on a npm project and need: Sass loader for webpack.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install sass-loader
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
- Latest stable recorded at creation: 17.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists sass-loader version 17.1.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/sass-loader | 2026-12-12 |
| `ev-002` | Demand evidence: 20,802,454 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/sass-loader | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
