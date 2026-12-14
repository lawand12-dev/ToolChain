---
schema_version: "2.0.0"
id: "tech:tsup"
record_revision: 1
kind: "runtime_toolchain"
name: "tsup"
aliases: []
summary: "Bundle your TypeScript library with no config, powered by esbuild."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "tsup", github_repo: "egoist/tsup"}
links:
  official_site: "https://tsup.egoist.dev/"
  documentation: null
  repository: "https://github.com/egoist/tsup"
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
  note: "Listed on the npm registry at version 9.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2020-05-10"},{"major":"2","status":"eol","released_at":"2020-07-10","snapshot_path":"knowledge/versions/tech-tsup/2.md","migration_url":"https://registry.npmjs.org/tsup"},{"major":"3","status":"eol","released_at":"2020-07-20","snapshot_path":"knowledge/versions/tech-tsup/3.md","migration_url":"https://registry.npmjs.org/tsup"},{"major":"4","status":"eol","released_at":"2021-02-17","snapshot_path":"knowledge/versions/tech-tsup/4.md","migration_url":"https://registry.npmjs.org/tsup"},{"major":"5","status":"eol","released_at":"2021-09-15","snapshot_path":"knowledge/versions/tech-tsup/5.md","migration_url":"https://registry.npmjs.org/tsup"},{"major":"6","status":"eol","released_at":"2022-05-25","snapshot_path":"knowledge/versions/tech-tsup/6.md","migration_url":"https://registry.npmjs.org/tsup"},{"major":"7","status":"eol","released_at":"2023-06-16","snapshot_path":"knowledge/versions/tech-tsup/7.md","migration_url":"https://registry.npmjs.org/tsup"},{"major":"8","status":"unknown","released_at":"2023-11-19"},{"major":"9","status":"current","released_at":"2026-10-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Bundle your TypeScript library with no config, powered by esbuild."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cac
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:chokidar
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:consola
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:esbuild
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:picocolors
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:postcss-load-config
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:rollup
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:tree-kill
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists tsup version 9.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/tsup", "source_tier": "tier2_registry_advisory", "version_scope": "9.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 13,610,388 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/tsup", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:tsup: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/egoist/tsup).'
    source_url: https://github.com/egoist/tsup
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:cac for tech:tsup: npm registry dependencies of tsup@9.0.0: cac ^7.1.0 (source: https://registry.npmjs.org/tsup).'
    source_url: https://registry.npmjs.org/tsup
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:chokidar for tech:tsup: npm registry dependencies of tsup@9.0.0: chokidar ^5.0.0 (source: https://registry.npmjs.org/tsup).'
    source_url: https://registry.npmjs.org/tsup
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:consola for tech:tsup: npm registry dependencies of tsup@9.0.0: consola ^3.4.2 (source: https://registry.npmjs.org/tsup).'
    source_url: https://registry.npmjs.org/tsup
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:esbuild for tech:tsup: npm registry dependencies of tsup@9.0.0: esbuild ^0.28.2 (source: https://registry.npmjs.org/tsup).'
    source_url: https://registry.npmjs.org/tsup
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:picocolors for tech:tsup: npm registry dependencies of tsup@9.0.0: picocolors ^1.1.1 (source: https://registry.npmjs.org/tsup).'
    source_url: https://registry.npmjs.org/tsup
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:postcss-load-config for tech:tsup: npm registry dependencies of tsup@9.0.0: postcss-load-config ^6.0.1 (source: https://registry.npmjs.org/tsup).'
    source_url: https://registry.npmjs.org/tsup
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:rollup for tech:tsup: npm registry dependencies of tsup@9.0.0: rollup ^4.64.6 (source: https://registry.npmjs.org/tsup).'
    source_url: https://registry.npmjs.org/tsup
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:tree-kill for tech:tsup: npm registry dependencies of tsup@9.0.0: tree-kill ^1.2.2 (source: https://registry.npmjs.org/tsup).'
    source_url: https://registry.npmjs.org/tsup
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: registry draft applied to tech:tsup: versions.tracked_majors (source: https://github.com/egoist/tsup/releases).'
    source_url: https://github.com/egoist/tsup/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/egoist/tsup). README for egoist/tsup describes “Bundle your TypeScript library with no config, powered by esbuild.”; install tokens seen: npm, yarn, pnpm.'
    source_url: https://github.com/egoist/tsup
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-014
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/tsup). npm time: major 1 last published 2020-06-29; major 5 first published 2021-09-15; zero publishes since || npm time: major 2 last published…'
    source_url: https://registry.npmjs.org/tsup
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: egoist
  type: unknown
  url: https://github.com/egoist
spec:
  role: bundler
  target_languages:
    - TypeScript
    - JavaScript
  install_methods:
    - npm
    - yarn
    - pnpm
  lockfile_formats: []
  supported_specs:
    - esbuild-powered bundling
    - zero-config library builds
  native_targets:
    - node
---

# tsup

## Overview
Bundle your TypeScript library with no config, powered by esbuild.

## When to use
- You are working on a npm project and need: Bundle your TypeScript library with no config, powered by esbuild.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install tsup
```

## Configuration and usage
See the upstream documentation at https://tsup.egoist.dev/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 9.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists tsup version 9.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/tsup | 2026-12-12 |
| `ev-002` | Demand evidence: 13,610,388 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/tsup | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
