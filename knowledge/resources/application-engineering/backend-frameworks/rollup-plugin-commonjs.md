---
schema_version: "2.0.0"
id: "tech:rollup-plugin-commonjs"
record_revision: 2
kind: "library"
name: "@rollup/plugin-commonjs"
aliases: []
summary: '@rollup/plugin-commonjs is a Rollup plugin to convert CommonJS modules to ES6, so they can be included in a Rollup bundle.'
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@rollup/plugin-commonjs", github_repo: "rollup/plugins"}
links:
  official_site: null
  documentation: https://github.com/rollup/plugins/tree/master/packages/commonjs/#readme
  repository: "https://github.com/rollup/plugins"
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
  note: "Listed on the npm registry at version 29.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"29.1.1","lts":null,"tracked_majors":[{"major":"11","status":"eol","released_at":"2019-12-21"},{"major":"12","status":"eol","released_at":"2020-05-20","snapshot_path":"knowledge/versions/tech-rollup-plugin-commonjs/12.md","migration_url":"https://registry.npmjs.org/%40rollup%2Fplugin-commonjs"},{"major":"13","status":"eol","released_at":"2020-06-05","snapshot_path":"knowledge/versions/tech-rollup-plugin-commonjs/13.md","migration_url":"https://registry.npmjs.org/%40rollup%2Fplugin-commonjs"},{"major":"14","status":"eol","released_at":"2020-07-13","snapshot_path":"knowledge/versions/tech-rollup-plugin-commonjs/14.md","migration_url":"https://registry.npmjs.org/%40rollup%2Fplugin-commonjs"},{"major":"15","status":"eol","released_at":"2020-08-13","snapshot_path":"knowledge/versions/tech-rollup-plugin-commonjs/15.md","migration_url":"https://registry.npmjs.org/%40rollup%2Fplugin-commonjs"},{"major":"16","status":"eol","released_at":"2020-10-27","snapshot_path":"knowledge/versions/tech-rollup-plugin-commonjs/16.md","migration_url":"https://registry.npmjs.org/%40rollup%2Fplugin-commonjs"},{"major":"17","status":"eol","released_at":"2020-11-30","snapshot_path":"knowledge/versions/tech-rollup-plugin-commonjs/17.md","migration_url":"https://registry.npmjs.org/%40rollup%2Fplugin-commonjs"},{"major":"18","status":"eol","released_at":"2021-03-26","snapshot_path":"knowledge/versions/tech-rollup-plugin-commonjs/18.md","migration_url":"https://registry.npmjs.org/%40rollup%2Fplugin-commonjs"},{"major":"19","status":"eol","released_at":"2021-05-07","snapshot_path":"knowledge/versions/tech-rollup-plugin-commonjs/19.md","migration_url":"https://registry.npmjs.org/%40rollup%2Fplugin-commonjs"},{"major":"20","status":"eol","released_at":"2021-07-30","snapshot_path":"knowledge/versions/tech-rollup-plugin-commonjs/20.md","migration_url":"https://registry.npmjs.org/%40rollup%2Fplugin-commonjs"},{"major":"21","status":"eol","released_at":"2021-10-01","snapshot_path":"knowledge/versions/tech-rollup-plugin-commonjs/21.md","migration_url":"https://registry.npmjs.org/%40rollup%2Fplugin-commonjs"},{"major":"22","status":"eol","released_at":"2022-04-24","snapshot_path":"knowledge/versions/tech-rollup-plugin-commonjs/22.md","migration_url":"https://registry.npmjs.org/%40rollup%2Fplugin-commonjs"},{"major":"23","status":"eol","released_at":"2022-10-09","snapshot_path":"knowledge/versions/tech-rollup-plugin-commonjs/23.md","migration_url":"https://registry.npmjs.org/%40rollup%2Fplugin-commonjs"},{"major":"24","status":"eol","released_at":"2022-12-18","snapshot_path":"knowledge/versions/tech-rollup-plugin-commonjs/24.md","migration_url":"https://registry.npmjs.org/%40rollup%2Fplugin-commonjs"},{"major":"25","status":"unknown","released_at":"2023-05-12"},{"major":"26","status":"unknown","released_at":"2024-06-05"},{"major":"27","status":"unknown","released_at":"2024-09-23"},{"major":"28","status":"unknown","released_at":"2024-09-23"},{"major":"29","status":"current","released_at":"2025-10-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Convert CommonJS modules to ES2015."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rollup", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "The Rollup Plugins repository lists the commonjs plugin as converting CommonJS modules to ES6 for Rollup bundles.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:rollup-pluginutils
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:magic-string
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:picomatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @rollup/plugin-commonjs version 29.1.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@rollup%2fplugin-commonjs", "source_tier": "tier2_registry_advisory", "version_scope": "29.1.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 34,396,176 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@rollup/plugin-commonjs", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "requires tie to tech:rollup documented: The Rollup Plugins repository lists the commonjs plugin as converting CommonJS modules to ES6 for Rollup bundles.", "source_url": "https://github.com/rollup/plugins", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms @rollup/plugin-commonjs module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40rollup%2Fplugin-commonjs","source_tier":"tier2_registry_advisory","version_scope":"29.1.1","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:rollup-plugin-commonjs: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/%40rollup%2Fplugin-commonjs).'
    source_url: https://registry.npmjs.org/%40rollup%2Fplugin-commonjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:rollup-pluginutils for tech:rollup-plugin-commonjs: npm registry dependencies of @rollup/plugin-commonjs@29.1.1: ^5.6.0 (source: https://registry.npmjs.org/%40rollup%2Fplugin-commonjs).'
    source_url: https://registry.npmjs.org/%40rollup%2Fplugin-commonjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:magic-string for tech:rollup-plugin-commonjs: npm registry dependencies of @rollup/plugin-commonjs@29.1.1: ^0.30.3 (source: https://registry.npmjs.org/%40rollup%2Fplugin-commonjs).'
    source_url: https://registry.npmjs.org/%40rollup%2Fplugin-commonjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:picomatch for tech:rollup-plugin-commonjs: npm registry dependencies of @rollup/plugin-commonjs@29.1.1: ^4.0.4 (source: https://registry.npmjs.org/%40rollup%2Fplugin-commonjs).'
    source_url: https://registry.npmjs.org/%40rollup%2Fplugin-commonjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40rollup%2Fplugin-commonjs). npm time: major 11 last published 2020-04-12; major 19 first published 2021-05-07; zero publishes since || npm time…'
    source_url: https://registry.npmjs.org/%40rollup%2Fplugin-commonjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-010
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/rollup/plugins). README at packages/commonjs/README.md: ''A Rollup plugin to convert CommonJS modules to ES6, so they can be included in a Rollup bundle''.'
    source_url: https://github.com/rollup/plugins
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@rollup/plugin-commonjs"
  install_command: "npm install @rollup/plugin-commonjs"
  module_formats: ["esm", "cjs"]
maintainer:
  name: shellscape
  type: unknown
---

# @rollup/plugin-commonjs

## Overview
Convert CommonJS modules to ES2015.

## When to use
- You are working on a npm project and need: Convert CommonJS modules to ES2015.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @rollup/plugin-commonjs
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
- Latest stable recorded at creation: 29.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @rollup/plugin-commonjs version 29.1.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@rollup%2fplugin-commonjs | 2026-12-12 |
| `ev-002` | Demand evidence: 34,396,176 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@rollup/plugin-commonjs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
