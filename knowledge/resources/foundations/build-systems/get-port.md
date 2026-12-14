---
schema_version: "2.0.0"
id: "tech:get-port"
record_revision: 2
kind: "library"
name: "get-port"
aliases: []
summary: get-port gets an available TCP port, returning a Promise for a port number, with helpers for preferred ports and ranges.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "get-port", github_repo: "sindresorhus/get-port"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/get-port"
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
  note: "Listed on the npm registry at version 7.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-04-06"},{"major":"1","status":"eol","released_at":"2014-08-13","snapshot_path":"knowledge/versions/tech-get-port/1.md","migration_url":"https://registry.npmjs.org/get-port"},{"major":"2","status":"eol","released_at":"2015-10-26","snapshot_path":"knowledge/versions/tech-get-port/2.md","migration_url":"https://registry.npmjs.org/get-port"},{"major":"3","status":"eol","released_at":"2017-03-11","snapshot_path":"knowledge/versions/tech-get-port/3.md","migration_url":"https://registry.npmjs.org/get-port"},{"major":"4","status":"eol","released_at":"2018-07-24","snapshot_path":"knowledge/versions/tech-get-port/4.md","migration_url":"https://registry.npmjs.org/get-port"},{"major":"5","status":"eol","released_at":"2019-04-05","snapshot_path":"knowledge/versions/tech-get-port/5.md","migration_url":"https://registry.npmjs.org/get-port"},{"major":"6","status":"eol","released_at":"2021-10-03","snapshot_path":"knowledge/versions/tech-get-port/6.md","migration_url":"https://registry.npmjs.org/get-port"},{"major":"7","status":"current","released_at":"2023-06-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Get an available port."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:bull
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:parcel
    relation: works_with
    status: conditional
    evidence_ids: ["ev-008"]
  - target_id: tech:testcontainers
    relation: works_with
    status: conditional
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists get-port version 7.2.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/get-port", "source_tier": "tier2_registry_advisory", "version_scope": "7.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 38,061,649 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/get-port", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms get-port module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/get-port","source_tier":"tier2_registry_advisory","version_scope":"7.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:get-port: maintainer.name, maintainer.type (source: https://registry.npmjs.org/get-port).'
    source_url: https://registry.npmjs.org/get-port
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/get-port). npm time: major 0 last published 2014-04-06; major 2 first published 2015-10-26; zero publishes since || npm time: major 1 last publis…'
    source_url: https://registry.npmjs.org/get-port
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/sindresorhus/get-port). README: ''Get an available TCP port.'' ''Returns a Promise for a port number.'' ''Use the portNumbers() helper in case you need a port in a certain ra…'
    source_url: https://github.com/sindresorhus/get-port
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:bull for tech:get-port: Reciprocity draft: reverse of original catalog edge tech:bull -requires(unknown)-> tech:get-port (ev-006 on tech:bull); re-fetched evidence_url 2026-12-14 (HTTP 200): npm registry…'
    source_url: https://registry.npmjs.org/bull
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:parcel for tech:get-port: Reciprocity draft: reverse of original catalog edge tech:parcel -requires(unknown)-> tech:get-port (ev-012 on tech:parcel); re-fetched evidence_url 2026-12-14 (HTTP 200): npm…'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship works_with tech:testcontainers for tech:get-port: Reciprocity draft: reverse of original catalog edge tech:testcontainers -requires(unknown)-> tech:get-port (ev-006 on tech:testcontainers); re-fetched evidence_url…'
    source_url: https://registry.npmjs.org/testcontainers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "get-port"
  install_command: "npm install get-port"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# get-port

## Overview
Get an available port.

## When to use
- You are working on a npm project and need: Get an available port.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install get-port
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
- Latest stable recorded at creation: 7.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists get-port version 7.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/get-port | 2026-12-12 |
| `ev-002` | Demand evidence: 38,061,649 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/get-port | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
