---
schema_version: "2.0.0"
id: "tech:env-paths"
record_revision: 2
kind: "library"
name: "env-paths"
aliases: []
summary: "Get paths for storing things like data, config, cache, etc."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "env-paths", github_repo: "sindresorhus/env-paths"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/env-paths"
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-06-21"},{"major":"1","status":"eol","released_at":"2017-01-10","snapshot_path":"knowledge/versions/tech-env-paths/1.md","migration_url":"https://registry.npmjs.org/env-paths"},{"major":"2","status":"eol","released_at":"2018-11-05","snapshot_path":"knowledge/versions/tech-env-paths/2.md","migration_url":"https://registry.npmjs.org/env-paths"},{"major":"3","status":"eol","released_at":"2021-08-27","snapshot_path":"knowledge/versions/tech-env-paths/3.md","migration_url":"https://registry.npmjs.org/env-paths"},{"major":"4","status":"current","released_at":"2026-01-24"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Get paths for storing things like data, config, cache, etc."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:conf
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:cosmiconfig
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:eas-cli
    relation: works_with
    status: conditional
    evidence_ids: ["ev-008"]
  - target_id: tech:typespec
    relation: works_with
    status: conditional
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists env-paths version 4.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/env-paths", "source_tier": "tier2_registry_advisory", "version_scope": "4.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 157,101,858 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/env-paths", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms env-paths module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/env-paths","source_tier":"tier2_registry_advisory","version_scope":"4.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:env-paths: maintainer.name, maintainer.type (source: https://registry.npmjs.org/env-paths).'
    source_url: https://registry.npmjs.org/env-paths
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/env-paths). npm time: major 0 last published 2016-10-18; major 2 first published 2018-11-05; zero publishes since || npm time: major 1 last publi…'
    source_url: https://registry.npmjs.org/env-paths
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:conf for tech:env-paths: Reciprocity draft: reverse of original catalog edge tech:conf -requires(unknown)-> tech:env-paths (ev-008 on tech:conf); re-fetched evidence_url 2026-12-14 (HTTP 200): npm registry…'
    source_url: https://registry.npmjs.org/conf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:cosmiconfig for tech:env-paths: Reciprocity draft: reverse of original catalog edge tech:cosmiconfig -requires(unknown)-> tech:env-paths (ev-005 on tech:cosmiconfig); re-fetched evidence_url 2026-12-14…'
    source_url: https://registry.npmjs.org/cosmiconfig
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:eas-cli for tech:env-paths: Reciprocity draft: reverse of original catalog edge tech:eas-cli -requires(unknown)-> tech:env-paths (ev-011 on tech:eas-cli); re-fetched evidence_url 2026-12-14 (HTTP 200): npm…'
    source_url: https://registry.npmjs.org/eas-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship works_with tech:typespec for tech:env-paths: Reciprocity draft: reverse of original catalog edge tech:typespec -requires(unknown)-> tech:env-paths (ev-005 on tech:typespec); re-fetched evidence_url 2026-12-14 (HTTP 200):…'
    source_url: https://registry.npmjs.org/%40typespec%2Fcompiler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "env-paths"
  install_command: "npm install env-paths"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# env-paths

## Overview
Get paths for storing things like data, config, cache, etc.

## When to use
- You are working on a npm project and need: Get paths for storing things like data, config, cache, etc.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install env-paths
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
| `ev-001` | npm registry lists env-paths version 4.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/env-paths | 2026-12-12 |
| `ev-002` | Demand evidence: 157,101,858 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/env-paths | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
