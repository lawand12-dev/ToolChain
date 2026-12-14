---
schema_version: "2.0.0"
id: "tech:pkgroll"
record_revision: 1
kind: "runtime_toolchain"
name: "pkgroll"
aliases: []
summary: pkgroll is a JavaScript package bundler powered by Rollup that automatically builds your package from entry-points defined in package.json, with no config necessary.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "pkgroll", github_repo: "privatenumber/pkgroll"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/privatenumber/pkgroll"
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
  note: "Listed on the npm registry at version 2.29.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.29.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2022-03-31"},{"major":"2","status":"current","released_at":"2023-10-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Zero-config rollup bundler."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:rollup-plugin-commonjs
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:cjs-module-lexer
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:esbuild
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:magic-string
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:rollup
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists pkgroll version 2.29.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/pkgroll", "source_tier": "tier2_registry_advisory", "version_scope": "2.29.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 410,756 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/pkgroll", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:pkgroll: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/privatenumber/pkgroll).'
    source_url: https://github.com/privatenumber/pkgroll
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:rollup-plugin-commonjs for tech:pkgroll: npm registry dependencies of pkgroll@2.29.1: @rollup/plugin-commonjs ^29.0.3 (source: https://registry.npmjs.org/pkgroll).'
    source_url: https://registry.npmjs.org/pkgroll
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:cjs-module-lexer for tech:pkgroll: npm registry dependencies of pkgroll@2.29.1: cjs-module-lexer ^2.2.1 (source: https://registry.npmjs.org/pkgroll).'
    source_url: https://registry.npmjs.org/pkgroll
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:esbuild for tech:pkgroll: npm registry dependencies of pkgroll@2.29.1: esbuild ^0.28.2 (source: https://registry.npmjs.org/pkgroll).'
    source_url: https://registry.npmjs.org/pkgroll
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:magic-string for tech:pkgroll: npm registry dependencies of pkgroll@2.29.1: magic-string ^1.2.2 (source: https://registry.npmjs.org/pkgroll).'
    source_url: https://registry.npmjs.org/pkgroll
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:rollup for tech:pkgroll: npm registry dependencies of pkgroll@2.29.1: rollup ^4.62.5 (source: https://registry.npmjs.org/pkgroll).'
    source_url: https://registry.npmjs.org/pkgroll
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:yaml for tech:pkgroll: npm registry dependencies of pkgroll@2.29.1: yaml ^2.9.0 (source: https://registry.npmjs.org/pkgroll).'
    source_url: https://registry.npmjs.org/pkgroll
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: registry draft applied to tech:pkgroll: versions.tracked_majors (source: https://github.com/privatenumber/pkgroll/releases).'
    source_url: https://github.com/privatenumber/pkgroll/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/privatenumber/pkgroll). README for privatenumber/pkgroll describes “Zero-config rollup bundler.”; install tokens seen: npm, npx.'
    source_url: https://github.com/privatenumber/pkgroll
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-012
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/pkgroll). npm time: major 1 last published 2023-09-23; major 3 first published 2026-09-21; zero publishes since'
    source_url: https://registry.npmjs.org/pkgroll
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-013
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/privatenumber/pkgroll). README: ''pkgroll is a JavaScript package bundler powered by Rollup that automatically builds your package from entry-points defined in package.js…'
    source_url: https://github.com/privatenumber/pkgroll
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: privatenumber
  type: unknown
  url: https://github.com/privatenumber
spec:
  role: bundler
  target_languages:
    - JavaScript
    - TypeScript
  install_methods:
    - npm
    - npx
  lockfile_formats: []
  supported_specs:
    - Rollup bundling
    - zero-config package builds
  native_targets:
    - node
---

# pkgroll

## Overview
Zero-config rollup bundler.

## When to use
- You are working on a npm project and need: Zero-config rollup bundler.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install pkgroll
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
- Latest stable recorded at creation: 2.29.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists pkgroll version 2.29.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/pkgroll | 2026-12-12 |
| `ev-002` | Demand evidence: 410,756 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/pkgroll | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
