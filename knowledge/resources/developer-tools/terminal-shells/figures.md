---
schema_version: "2.0.0"
id: "tech:figures"
record_revision: 2
kind: "library"
name: "figures"
aliases: []
summary: "Unicode symbols with fallbacks for older terminals."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "figures", github_repo: "sindresorhus/figures"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/figures"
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
  note: "Listed on the npm registry at version 6.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.1.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-07-10"},{"major":"2","status":"eol","released_at":"2016-10-18","snapshot_path":"knowledge/versions/tech-figures/2.md","migration_url":"https://registry.npmjs.org/figures"},{"major":"3","status":"eol","released_at":"2019-04-17","snapshot_path":"knowledge/versions/tech-figures/3.md","migration_url":"https://registry.npmjs.org/figures"},{"major":"4","status":"eol","released_at":"2021-07-02","snapshot_path":"knowledge/versions/tech-figures/4.md","migration_url":"https://registry.npmjs.org/figures"},{"major":"5","status":"eol","released_at":"2022-08-08","snapshot_path":"knowledge/versions/tech-figures/5.md","migration_url":"https://registry.npmjs.org/figures"},{"major":"6","status":"current","released_at":"2023-10-29"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Unicode symbols with fallbacks for older terminals."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:ava
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:codeceptjs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:cucumber
    relation: works_with
    status: conditional
    evidence_ids: ["ev-008"]
  - target_id: tech:eas-cli
    relation: works_with
    status: conditional
    evidence_ids: ["ev-009"]
  - target_id: tech:nx
    relation: works_with
    status: conditional
    evidence_ids: ["ev-010"]
  - target_id: tech:standard-version
    relation: works_with
    status: conditional
    evidence_ids: ["ev-011"]
  - target_id: tech:yo
    relation: works_with
    status: conditional
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists figures version 6.1.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/figures", "source_tier": "tier2_registry_advisory", "version_scope": "6.1.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 124,556,162 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/figures", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms figures module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/figures","source_tier":"tier2_registry_advisory","version_scope":"6.1.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:figures: maintainer.name, maintainer.type (source: https://registry.npmjs.org/figures).'
    source_url: https://registry.npmjs.org/figures
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/figures). npm time: major 1 last published 2016-05-17; major 3 first published 2019-04-17; zero publishes since || npm time: major 2 last publish…'
    source_url: https://registry.npmjs.org/figures
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:ava for tech:figures: Reciprocity draft: reverse of original catalog edge tech:ava -requires(unknown)-> tech:figures (ev-011 on tech:ava); re-fetched evidence_url 2026-12-14 (HTTP 200): npm registry…'
    source_url: https://registry.npmjs.org/ava
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:codeceptjs for tech:figures: Reciprocity draft: reverse of original catalog edge tech:codeceptjs -requires(unknown)-> tech:figures (ev-015 on tech:codeceptjs); re-fetched evidence_url 2026-12-14 (HTTP…'
    source_url: https://registry.npmjs.org/codeceptjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:cucumber for tech:figures: Reciprocity draft: reverse of original catalog edge tech:cucumber -requires(unknown)-> tech:figures (ev-007 on tech:cucumber); re-fetched evidence_url 2026-12-14 (HTTP 200): npm…'
    source_url: https://registry.npmjs.org/%40cucumber%2Fcucumber
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship works_with tech:eas-cli for tech:figures: Reciprocity draft: reverse of original catalog edge tech:eas-cli -requires(unknown)-> tech:figures (ev-014 on tech:eas-cli); re-fetched evidence_url 2026-12-14 (HTTP 200): npm…'
    source_url: https://registry.npmjs.org/eas-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: relationship works_with tech:nx for tech:figures: Reciprocity draft: reverse of original catalog edge tech:nx -requires(unknown)-> tech:figures (ev-016 on tech:nx); re-fetched evidence_url 2026-12-14 (HTTP 200): tagged…'
    source_url: https://github.com/nrwl/nx/blob/24.1.0/packages/nx/package.json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-011
    claim: 'Staging draft evidence: relationship works_with tech:standard-version for tech:figures: Reciprocity draft: reverse of original catalog edge tech:standard-version -requires(unknown)-> tech:figures (ev-005 on tech:standard-version); re-fetched evidence_url…'
    source_url: https://registry.npmjs.org/standard-version
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-012
    claim: 'Staging draft evidence: relationship works_with tech:yo for tech:figures: Reciprocity draft: reverse of original catalog edge tech:yo -requires(unknown)-> tech:figures (ev-006 on tech:yo); re-fetched evidence_url 2026-12-14 (HTTP 200): npm registry version…'
    source_url: https://registry.npmjs.org/yo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "figures"
  install_command: "npm install figures"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# figures

## Overview
Unicode symbols with fallbacks for older terminals.

## When to use
- You are working on a npm project and need: Unicode symbols with fallbacks for older terminals.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install figures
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
- Latest stable recorded at creation: 6.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists figures version 6.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/figures | 2026-12-12 |
| `ev-002` | Demand evidence: 124,556,162 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/figures | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
