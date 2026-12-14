---
schema_version: "2.0.0"
id: "tech:unbuild"
record_revision: 1
kind: "runtime_toolchain"
name: "unbuild"
aliases: []
summary: 'unbuild is a unified JavaScript build system: a Rollup-based bundler supporting TypeScript that generates CommonJS and module formats plus type declarations, inferring config from package.json.'
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "unbuild", github_repo: "unjs/unbuild"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/unjs/unbuild"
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
  note: "Listed on the npm registry at version 3.6.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.6.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2023-03-31"},{"major":"2","status":"eol","released_at":"2023-08-22","snapshot_path":"knowledge/versions/tech-unbuild/2.md","migration_url":"https://api.github.com/repos/unjs/unbuild/releases?per_page=100&page=1"},{"major":"3","status":"current","released_at":"2024-12-13"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A unified JavaScript build system."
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
  - target_id: tech:rollup-pluginutils
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:citty
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:consola
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:esbuild
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:magic-string
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:rollup
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:rollup-plugin-dts
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists unbuild version 3.6.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/unbuild", "source_tier": "tier2_registry_advisory", "version_scope": "3.6.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 416,913 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/unbuild", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:unbuild: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/unjs/unbuild).'
    source_url: https://github.com/unjs/unbuild
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:rollup-plugin-commonjs for tech:unbuild: npm registry dependencies of unbuild@3.6.1: @rollup/plugin-commonjs ^28.0.6 (source: https://registry.npmjs.org/unbuild).'
    source_url: https://registry.npmjs.org/unbuild
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:rollup-pluginutils for tech:unbuild: npm registry dependencies of unbuild@3.6.1: @rollup/pluginutils ^5.2.0 (source: https://registry.npmjs.org/unbuild).'
    source_url: https://registry.npmjs.org/unbuild
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:citty for tech:unbuild: npm registry dependencies of unbuild@3.6.1: citty ^0.1.6 (source: https://registry.npmjs.org/unbuild).'
    source_url: https://registry.npmjs.org/unbuild
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:consola for tech:unbuild: npm registry dependencies of unbuild@3.6.1: consola ^3.4.2 (source: https://registry.npmjs.org/unbuild).'
    source_url: https://registry.npmjs.org/unbuild
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:esbuild for tech:unbuild: npm registry dependencies of unbuild@3.6.1: esbuild ^0.25.9 (source: https://registry.npmjs.org/unbuild).'
    source_url: https://registry.npmjs.org/unbuild
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:magic-string for tech:unbuild: npm registry dependencies of unbuild@3.6.1: magic-string ^0.30.17 (source: https://registry.npmjs.org/unbuild).'
    source_url: https://registry.npmjs.org/unbuild
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:rollup for tech:unbuild: npm registry dependencies of unbuild@3.6.1: rollup ^4.46.2 (source: https://registry.npmjs.org/unbuild).'
    source_url: https://registry.npmjs.org/unbuild
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:rollup-plugin-dts for tech:unbuild: npm registry dependencies of unbuild@3.6.1: rollup-plugin-dts ^6.2.1 (source: https://registry.npmjs.org/unbuild).'
    source_url: https://registry.npmjs.org/unbuild
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: registry draft applied to tech:unbuild: versions.tracked_majors (source: https://github.com/unjs/unbuild/releases).'
    source_url: https://github.com/unjs/unbuild/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/unjs/unbuild). README for unjs/unbuild describes “A unified JavaScript build system.”; install tokens seen: npm, npx, pnpm.'
    source_url: https://github.com/unjs/unbuild
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-014
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/unjs/unbuild). README: ''> A unified JavaScript build system''; ''Robust rollup based bundler that supports TypeScript and generates CommonJS and module formats + type decl…'
    source_url: https://github.com/unjs/unbuild
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-015
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/unjs/unbuild/releases?per_page=100&page=1). github releases unjs/unbuild: major 1 last tag v1.2.1 published 2023-04-13; major 3 first tag v3.0.…'
    source_url: https://api.github.com/repos/unjs/unbuild/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: unjs
  type: company
  url: https://github.com/unjs
spec:
  role: bundler
  target_languages:
    - JavaScript
    - TypeScript
  install_methods:
    - npm
    - npx
    - pnpm
  lockfile_formats: []
  supported_specs:
    - unified JavaScript build system
    - Rollup-based library builds
  native_targets:
    - node
---

# unbuild

## Overview
A unified JavaScript build system.

## When to use
- You are working on a npm project and need: A unified JavaScript build system.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install unbuild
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
- Latest stable recorded at creation: 3.6.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists unbuild version 3.6.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/unbuild | 2026-12-12 |
| `ev-002` | Demand evidence: 416,913 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/unbuild | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
