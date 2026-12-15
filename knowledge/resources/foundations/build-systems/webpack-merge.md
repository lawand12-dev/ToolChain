---
schema_version: "2.0.0"
id: "tech:webpack-merge"
record_revision: 2
kind: "runtime_toolchain"
name: "webpack-merge"
aliases: []
summary: "Variant of merge that's useful for webpack configuration."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "webpack-merge", github_repo: "survivejs/webpack-merge"}
links:
  official_site: null
  documentation: https://www.npmjs.com/package/webpack-merge
  repository: "https://github.com/survivejs/webpack-merge"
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
  note: "Listed on the npm registry at version 6.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "6.0.1", lts: null, tracked_majors: [{major: "6", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Variant of merge that's useful for webpack configuration."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:clone-deep
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: "tech:webpack"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "webpack-merge provides a merge function for combining webpack configuration objects and arrays."
    status: "verified"
    evidence_ids: ["ev-002", "ev-005"]
  - target_id: "tech:deepmerge"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both deep-merge JavaScript objects; webpack-merge specializes in merging webpack configuration while deepmerge is a general-purpose recursive merge."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official survivejs/webpack-merge package.json at v6.0.1 lists webpack-merge version 6.0.1 under the MIT license.", source_url: "https://github.com/survivejs/webpack-merge/blob/v6.0.1/package.json", source_tier: "tier1_official_primary", version_scope: "6.0.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official webpack-merge README describes webpack-merge as merge designed for Webpack that concatenates arrays and merges objects.", source_url: "https://github.com/survivejs/webpack-merge/blob/v6.0.1/README.md", source_tier: "tier1_official_primary", version_scope: "6.0.1", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official survivejs/webpack-merge repository contains the webpack-merge source code and README documentation."
    source_url: "https://github.com/survivejs/webpack-merge"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official survivejs/webpack-merge package.json at v6.0.1 lists clone-deep ^4.0.1 as a dependency of webpack-merge."
    source_url: "https://github.com/survivejs/webpack-merge/blob/v6.0.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.0.1"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/survivejs/webpack-merge). README for survivejs/webpack-merge describes “Variant of merge that''s useful for webpack configuration.”; install tokens seen: npm.'
    source_url: https://github.com/survivejs/webpack-merge
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-006"
    claim: "Official TehShrike/deepmerge repository is a library for deep (recursive) merging of Javascript objects."
    source_url: "https://github.com/TehShrike/deepmerge"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: survivejs
  type: company
  url: https://github.com/survivejs
spec:
  role: bundler
  target_languages:
    - JavaScript
    - TypeScript
  install_methods:
    - npm
  lockfile_formats: []
  supported_specs:
    - webpack configuration merging utilities
  native_targets:
    - node
---

# webpack-merge

## Overview
Variant of merge that's useful for webpack configuration.

## When to use
- You are working on a npm project and need: Variant of merge that's useful for webpack configuration.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install webpack-merge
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
- Latest stable recorded at creation: 6.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists webpack-merge version 6.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/webpack-merge | 2026-12-12 |
| `ev-002` | Demand evidence: 27,629,255 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/webpack-merge | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
