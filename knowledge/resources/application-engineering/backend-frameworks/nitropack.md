---
schema_version: "2.0.0"
id: "tech:nitropack"
record_revision: 1
kind: "framework"
name: "nitro (nitropack)"
aliases: []
summary: "Build and Deploy Universal JavaScript Servers."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "nitropack", github_repo: "nitrojs/nitro-v2"}
links:
  official_site: null
  documentation: https://v2.nitro.build/
  repository: "https://github.com/nitrojs/nitro-v2"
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
  note: "Listed on the npm registry at version 2.14.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.14.0", lts: null, tracked_majors: [{major: "2", status: "current", released_at: "2026-11-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Build and Deploy Universal JavaScript Servers."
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
  - target_id: tech:chokidar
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
  - target_id: tech:crossws
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:dot-prop
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:esbuild
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:escape-string-regexp
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:globby
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:magic-string
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:ofetch
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:rollup
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:rollup-plugin-visualizer
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:serve-static
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:unenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists nitropack version 2.14.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/nitropack", "source_tier": "tier2_registry_advisory", "version_scope": "2.14.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 4,161,490 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/nitropack", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:nitropack: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/nitrojs/nitro-v2).'
    source_url: https://github.com/nitrojs/nitro-v2
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:rollup-plugin-commonjs for tech:nitropack: npm registry dependencies of nitropack@2.14.0: @rollup/plugin-commonjs ^29.0.3 (source: https://registry.npmjs.org/nitropack).'
    source_url: https://registry.npmjs.org/nitropack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:chokidar for tech:nitropack: npm registry dependencies of nitropack@2.14.0: chokidar ^5.0.0 (source: https://registry.npmjs.org/nitropack).'
    source_url: https://registry.npmjs.org/nitropack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:citty for tech:nitropack: npm registry dependencies of nitropack@2.14.0: citty ^0.2.2 (source: https://registry.npmjs.org/nitropack).'
    source_url: https://registry.npmjs.org/nitropack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:consola for tech:nitropack: npm registry dependencies of nitropack@2.14.0: consola ^3.4.2 (source: https://registry.npmjs.org/nitropack).'
    source_url: https://registry.npmjs.org/nitropack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:crossws for tech:nitropack: npm registry dependencies of nitropack@2.14.0: crossws ^0.3.5 (source: https://registry.npmjs.org/nitropack).'
    source_url: https://registry.npmjs.org/nitropack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:dot-prop for tech:nitropack: npm registry dependencies of nitropack@2.14.0: dot-prop ^10.2.0 (source: https://registry.npmjs.org/nitropack).'
    source_url: https://registry.npmjs.org/nitropack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:esbuild for tech:nitropack: npm registry dependencies of nitropack@2.14.0: esbuild ^0.28.2 (source: https://registry.npmjs.org/nitropack).'
    source_url: https://registry.npmjs.org/nitropack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:escape-string-regexp for tech:nitropack: npm registry dependencies of nitropack@2.14.0: escape-string-regexp ^5.0.0 (source: https://registry.npmjs.org/nitropack).'
    source_url: https://registry.npmjs.org/nitropack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:globby for tech:nitropack: npm registry dependencies of nitropack@2.14.0: globby ^16.2.4 (source: https://registry.npmjs.org/nitropack).'
    source_url: https://registry.npmjs.org/nitropack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:magic-string for tech:nitropack: npm registry dependencies of nitropack@2.14.0: magic-string ^1.4.5 (source: https://registry.npmjs.org/nitropack).'
    source_url: https://registry.npmjs.org/nitropack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:ofetch for tech:nitropack: npm registry dependencies of nitropack@2.14.0: ofetch ^1.5.1 (source: https://registry.npmjs.org/nitropack).'
    source_url: https://registry.npmjs.org/nitropack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:rollup for tech:nitropack: npm registry dependencies of nitropack@2.14.0: rollup ^4.68.8 (source: https://registry.npmjs.org/nitropack).'
    source_url: https://registry.npmjs.org/nitropack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:rollup-plugin-visualizer for tech:nitropack: npm registry dependencies of nitropack@2.14.0: rollup-plugin-visualizer ^7.1.3 (source: https://registry.npmjs.org/nitropack).'
    source_url: https://registry.npmjs.org/nitropack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:nitropack: npm registry dependencies of nitropack@2.14.0: semver ^7.8.6 (source: https://registry.npmjs.org/nitropack).'
    source_url: https://registry.npmjs.org/nitropack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:serve-static for tech:nitropack: npm registry dependencies of nitropack@2.14.0: serve-static ^2.2.1 (source: https://registry.npmjs.org/nitropack).'
    source_url: https://registry.npmjs.org/nitropack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:unenv for tech:nitropack: npm registry dependencies of nitropack@2.14.0: unenv 2.0.0-rc.24 (source: https://registry.npmjs.org/nitropack).'
    source_url: https://registry.npmjs.org/nitropack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: registry draft applied to tech:nitropack: versions.tracked_majors (source: https://github.com/nitrojs/nitro-v2/releases).'
    source_url: https://github.com/nitrojs/nitro-v2/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/nitrojs/nitro-v2). README for nitrojs/nitro-v2 describes “Build and Deploy Universal JavaScript Servers.”; model/capabilities taken from README feature description…'
    source_url: https://github.com/nitrojs/nitro-v2
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: nitrojs
  type: company
  url: https://github.com/nitrojs
spec:
  domain: universal_server_framework
  primary_languages:
    - TypeScript
  rendering_or_execution_model: Build and deploy universal JavaScript server apps and APIs with file-based routing, storage and caching
  install_command: npm install nitropack
  routing_model: file_system_routing
  deployment_targets:
    - node
    - serverless
    - edge
  built_in_capabilities:
    - file_based_routing
    - storage
    - caching
    - serverless_and_edge_deployment
  starter_cli: null
---

# nitro (nitropack)

## Overview
Build and Deploy Universal JavaScript Servers.

## When to use
- You are working on a npm project and need: Build and Deploy Universal JavaScript Servers.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install nitropack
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
- Latest stable recorded at creation: 2.14.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists nitropack version 2.14.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/nitropack | 2026-12-12 |
| `ev-002` | Demand evidence: 4,161,490 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/nitropack | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
