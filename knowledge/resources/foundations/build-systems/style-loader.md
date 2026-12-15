---
schema_version: "2.0.0"
id: "tech:style-loader"
record_revision: 2
kind: "runtime_toolchain"
name: "style-loader"
aliases: []
summary: style-loader injects CSS into the DOM for webpack, though it is deprecated because webpack now injects CSS into the DOM itself and no longer needs it.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "style-loader", github_repo: "webpack-contrib/style-loader"}
links:
  official_site: null
  documentation: "https://github.com/webpack-contrib/style-loader/blob/HEAD/README.md"
  repository: "https://github.com/webpack-contrib/style-loader"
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
  note: "Listed on the npm registry at version 4.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-02-24"},{"major":"1","status":"eol","released_at":"2019-08-06"},{"major":"2","status":"eol","released_at":"2020-10-09"},{"major":"3","status":"eol","released_at":"2021-06-24"},{"major":"4","status":"current","released_at":"2024-04-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: style loader module for webpack."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:webpack
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:css-loader"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "style-loader injects CSS into the DOM and commonly chains with css-loader in webpack pipelines."
    status: "conditional"
    evidence_ids: ["ev-007"]
  - target_id: "tech:mini-css-extract-plugin"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "style-loader and mini-css-extract-plugin both integrate CSS with webpack; style-loader injects styles at runtime while mini-css-extract-plugin emits separate CSS files."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official webpack-contrib/style-loader LICENSE file states MIT license terms.", source_url: "https://raw.githubusercontent.com/webpack-contrib/style-loader/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official webpack-contrib/style-loader release v4.0.0 confirms version 4.0.0.", source_url: "https://github.com/webpack-contrib/style-loader/releases/tag/v4.0.0", source_tier: "tier1_official_primary", version_scope: "4.0.0", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official webpack-contrib/style-loader repository hosts the source code for style-loader."
    source_url: "https://github.com/webpack-contrib/style-loader"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official webpack-contrib/style-loader releases page publishes the 4.x release history."
    source_url: "https://github.com/webpack-contrib/style-loader/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official style-loader package.json manifest at HEAD lists webpack ^5.27.0 as a peer dependency."
    source_url: "https://raw.githubusercontent.com/webpack-contrib/style-loader/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/webpack-contrib/style-loader). README for webpack-contrib/style-loader describes “style loader module for webpack.”; install tokens seen: npm, yarn, pnpm.'
    source_url: https://github.com/webpack-contrib/style-loader
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official webpack-contrib/style-loader README documents style-loader for webpack style injection."
    source_url: "https://raw.githubusercontent.com/webpack-contrib/style-loader/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/webpack-contrib/style-loader). README: ''Inject CSS into the DOM.'' and warning ''style-loader is deprecated - webpack injects CSS into the DOM itself and no longer needs it.'''
    source_url: https://github.com/webpack-contrib/style-loader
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
    - webpack loader API
    - runtime style injection into DOM
  native_targets:
    - node
    - web
---

# style-loader

## Overview
style loader module for webpack.

## When to use
- You are working on a npm project and need: style loader module for webpack.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install style-loader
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
- Latest stable recorded at creation: 4.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists style-loader version 4.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/style-loader | 2026-12-12 |
| `ev-002` | Demand evidence: 28,428,924 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/style-loader | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
