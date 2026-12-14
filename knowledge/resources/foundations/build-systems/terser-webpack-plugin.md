---
schema_version: "2.0.0"
id: "tech:terser-webpack-plugin"
record_revision: 1
kind: "runtime_toolchain"
name: "terser-webpack-plugin"
aliases: []
summary: The catalogued terser-webpack-plugin repository now hosts minimizer-webpack-plugin, a plugin that minifies assets in a webpack build and ships terser as its default JavaScript minimizer.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "terser-webpack-plugin", github_repo: "webpack/minimizer-webpack-plugin"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/webpack/minimizer-webpack-plugin"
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
  note: "Listed on the npm registry at version 5.6.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.6.1", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2018-08-02"}, {major: "2", status: "unknown", released_at: "2019-09-05"}, {major: "3", status: "unknown", released_at: "2020-05-01"}, {major: "4", status: "unknown", released_at: "2020-08-04"}, {major: "5", status: "current", released_at: "2020-10-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Minimizer plugin for webpack."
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
  - target_id: tech:terser
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists terser-webpack-plugin version 5.6.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/terser-webpack-plugin", "source_tier": "tier2_registry_advisory", "version_scope": "5.6.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 55,479,728 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/terser-webpack-plugin", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:terser-webpack-plugin: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/webpack/minimizer-webpack-plugin).'
    source_url: https://github.com/webpack/minimizer-webpack-plugin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:schema-utils for tech:terser-webpack-plugin: npm registry dependencies of terser-webpack-plugin@5.6.1: schema-utils ^4.3.0 (source: https://registry.npmjs.org/terser-webpack-plugin).'
    source_url: https://registry.npmjs.org/terser-webpack-plugin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:terser for tech:terser-webpack-plugin: npm registry dependencies of terser-webpack-plugin@5.6.1: terser ^5.31.1 (source: https://registry.npmjs.org/terser-webpack-plugin).'
    source_url: https://registry.npmjs.org/terser-webpack-plugin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:terser-webpack-plugin: versions.tracked_majors (source: https://github.com/webpack/minimizer-webpack-plugin/releases).'
    source_url: https://github.com/webpack/minimizer-webpack-plugin/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/webpack/minimizer-webpack-plugin). README for webpack/minimizer-webpack-plugin describes “Minimizer plugin for webpack.”; install tokens seen: npm, yarn, pnpm.'
    source_url: https://github.com/webpack/minimizer-webpack-plugin
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/webpack/minimizer-webpack-plugin). README: ''This plugin minifies your assets in a webpack build. It ships with several built-in minimizers covering JavaScript, JSON, HTM…'
    source_url: https://github.com/webpack/minimizer-webpack-plugin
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
    - JavaScript
  install_methods:
    - npm
    - yarn
    - pnpm
  lockfile_formats: []
  supported_specs:
    - webpack minimizer API
    - Terser JavaScript minification
  native_targets:
    - node
---

# terser-webpack-plugin

## Overview
Minimizer plugin for webpack.

## When to use
- You are working on a npm project and need: Minimizer plugin for webpack.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install terser-webpack-plugin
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
- Latest stable recorded at creation: 5.6.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists terser-webpack-plugin version 5.6.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/terser-webpack-plugin | 2026-12-12 |
| `ev-002` | Demand evidence: 55,479,728 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/terser-webpack-plugin | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
