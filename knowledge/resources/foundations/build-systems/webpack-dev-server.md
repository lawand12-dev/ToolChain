---
schema_version: "2.0.0"
id: "tech:webpack-dev-server"
record_revision: 1
kind: "runtime_toolchain"
name: "webpack-dev-server"
aliases: []
summary: "Serves a webpack app. Updates the browser on changes."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "webpack-dev-server", github_repo: "webpack/webpack-dev-server"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/webpack/webpack-dev-server"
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
  note: "Listed on the npm registry at version 6.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.2.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-10-30"},{"major":"2","status":"eol","released_at":"2017-01-17","snapshot_path":"knowledge/versions/tech-webpack-dev-server/2.md","migration_url":"https://registry.npmjs.org/webpack-dev-server"},{"major":"3","status":"eol","released_at":"2018-02-25","snapshot_path":"knowledge/versions/tech-webpack-dev-server/3.md","migration_url":"https://registry.npmjs.org/webpack-dev-server"},{"major":"4","status":"unknown","released_at":"2021-08-18"},{"major":"5","status":"unknown","released_at":"2024-02-12"},{"major":"6","status":"current","released_at":"2026-07-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Serves a webpack app. Updates the browser on changes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:types-express
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:chokidar
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:compression
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:express
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:graceful-fs
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:http-proxy-middleware
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:open
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:p-retry
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:schema-utils
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:ws
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists webpack-dev-server version 6.2.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/webpack-dev-server", "source_tier": "tier2_registry_advisory", "version_scope": "6.2.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 21,240,963 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/webpack-dev-server", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:webpack-dev-server: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/webpack/webpack-dev-server).'
    source_url: https://github.com/webpack/webpack-dev-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:types-express for tech:webpack-dev-server: npm registry dependencies of webpack-dev-server@6.2.1: @types/express ^5.0.6 (source: https://registry.npmjs.org/webpack-dev-server).'
    source_url: https://registry.npmjs.org/webpack-dev-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:chokidar for tech:webpack-dev-server: npm registry dependencies of webpack-dev-server@6.2.1: chokidar ^5.0.0 (source: https://registry.npmjs.org/webpack-dev-server).'
    source_url: https://registry.npmjs.org/webpack-dev-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:compression for tech:webpack-dev-server: npm registry dependencies of webpack-dev-server@6.2.1: compression ^1.8.2 (source: https://registry.npmjs.org/webpack-dev-server).'
    source_url: https://registry.npmjs.org/webpack-dev-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:express for tech:webpack-dev-server: npm registry dependencies of webpack-dev-server@6.2.1: express ^5.3.0 (source: https://registry.npmjs.org/webpack-dev-server).'
    source_url: https://registry.npmjs.org/webpack-dev-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:graceful-fs for tech:webpack-dev-server: npm registry dependencies of webpack-dev-server@6.2.1: graceful-fs ^4.2.12 (source: https://registry.npmjs.org/webpack-dev-server).'
    source_url: https://registry.npmjs.org/webpack-dev-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:http-proxy-middleware for tech:webpack-dev-server: npm registry dependencies of webpack-dev-server@6.2.1: http-proxy-middleware ^4.2.2 (source: https://registry.npmjs.org/webpack-dev-server).'
    source_url: https://registry.npmjs.org/webpack-dev-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:open for tech:webpack-dev-server: npm registry dependencies of webpack-dev-server@6.2.1: open ^11.0.4 (source: https://registry.npmjs.org/webpack-dev-server).'
    source_url: https://registry.npmjs.org/webpack-dev-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:p-retry for tech:webpack-dev-server: npm registry dependencies of webpack-dev-server@6.2.1: p-retry ^9.0.0 (source: https://registry.npmjs.org/webpack-dev-server).'
    source_url: https://registry.npmjs.org/webpack-dev-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:schema-utils for tech:webpack-dev-server: npm registry dependencies of webpack-dev-server@6.2.1: schema-utils ^4.8.6 (source: https://registry.npmjs.org/webpack-dev-server).'
    source_url: https://registry.npmjs.org/webpack-dev-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:ws for tech:webpack-dev-server: npm registry dependencies of webpack-dev-server@6.2.1: ws ^8.23.1 (source: https://registry.npmjs.org/webpack-dev-server).'
    source_url: https://registry.npmjs.org/webpack-dev-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: registry draft applied to tech:webpack-dev-server: versions.tracked_majors (source: https://github.com/webpack/webpack-dev-server/releases).'
    source_url: https://github.com/webpack/webpack-dev-server/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/webpack/webpack-dev-server). README for webpack/webpack-dev-server describes “Serves a webpack app. Updates the browser on changes.”; install tokens seen: npm, npx…'
    source_url: https://github.com/webpack/webpack-dev-server
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-016
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/webpack-dev-server). npm time: major 1 last published 2017-04-26; major 4 first published 2020-11-27; zero publishes since || npm time: major 2 l…'
    source_url: https://registry.npmjs.org/webpack-dev-server
    source_tier: tier2_registry_advisory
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
    - JavaScript
  install_methods:
    - npm
    - npx
    - yarn
    - pnpm
  lockfile_formats: []
  supported_specs:
    - webpack serving and hot module replacement
  native_targets:
    - node
    - web
---

# webpack-dev-server

## Overview
Serves a webpack app. Updates the browser on changes.

## When to use
- You are working on a npm project and need: Serves a webpack app. Updates the browser on changes.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install webpack-dev-server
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
- Latest stable recorded at creation: 6.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists webpack-dev-server version 6.2.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/webpack-dev-server | 2026-12-12 |
| `ev-002` | Demand evidence: 21,240,963 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/webpack-dev-server | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
