---
schema_version: "2.0.0"
id: "tech:is-installed-globally"
record_revision: 2
kind: "library"
name: "is-installed-globally"
aliases: []
summary: "Check if your package was installed globally."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "is-installed-globally", github_repo: "sindresorhus/is-installed-globally"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/is-installed-globally"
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
  note: "Listed on the npm registry at version 1.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-06-25"},{"major":"1","status":"current","released_at":"2023-11-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Check if your package was installed globally."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cucumber
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:cypress
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:dependency-cruiser
    relation: works_with
    status: conditional
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists is-installed-globally version 1.0.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/is-installed-globally", "source_tier": "tier2_registry_advisory", "version_scope": "1.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 39,609,788 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/is-installed-globally", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms is-installed-globally module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/is-installed-globally","source_tier":"tier2_registry_advisory","version_scope":"1.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:is-installed-globally: maintainer.name, maintainer.type (source: https://registry.npmjs.org/is-installed-globally).'
    source_url: https://registry.npmjs.org/is-installed-globally
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/is-installed-globally). npm time: major 0 last published 2021-01-17; major 1 first published 2023-11-06; zero publishes since'
    source_url: https://registry.npmjs.org/is-installed-globally
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cucumber for tech:is-installed-globally: Reciprocity draft: reverse of original catalog edge tech:cucumber -requires(unknown)-> tech:is-installed-globally (ev-008 on tech:cucumber); re-fetched evidence_url…'
    source_url: https://registry.npmjs.org/%40cucumber%2Fcucumber
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:cypress for tech:is-installed-globally: Reciprocity draft: reverse of original catalog edge tech:cypress -requires(unknown)-> tech:is-installed-globally (ev-012 on tech:cypress); re-fetched evidence_url…'
    source_url: https://registry.npmjs.org/cypress
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:dependency-cruiser for tech:is-installed-globally: Reciprocity draft: reverse of original catalog edge tech:dependency-cruiser -requires(unknown)-> tech:is-installed-globally (ev-009 on…'
    source_url: https://registry.npmjs.org/dependency-cruiser
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "is-installed-globally"
  install_command: "npm install is-installed-globally"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# is-installed-globally

## Overview
Check if your package was installed globally.

## When to use
- You are working on a npm project and need: Check if your package was installed globally.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install is-installed-globally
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
- Latest stable recorded at creation: 1.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists is-installed-globally version 1.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/is-installed-globally | 2026-12-12 |
| `ev-002` | Demand evidence: 39,609,788 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/is-installed-globally | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
