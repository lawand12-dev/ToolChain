---
schema_version: "2.0.0"
id: "tech:safe-stable-stringify"
record_revision: 2
kind: "library"
name: "safe-stable-stringify"
aliases: []
summary: "Deterministic and safely JSON.stringify to quickly serialize JavaScript objects."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "safe-stable-stringify", github_repo: "BridgeAR/safe-stable-stringify"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/BridgeAR/safe-stable-stringify"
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
  note: "Listed on the npm registry at version 3.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.0.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2018-01-24"},{"major":"2","status":"unknown","released_at":"2021-09-19"},{"major":"3","status":"current","released_at":"2026-10-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Deterministic and safely JSON.stringify to quickly serialize JavaScript objects."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pino
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:winston
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists safe-stable-stringify version 3.0.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/safe-stable-stringify", "source_tier": "tier2_registry_advisory", "version_scope": "3.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 106,384,137 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/safe-stable-stringify", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms safe-stable-stringify module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/safe-stable-stringify","source_tier":"tier2_registry_advisory","version_scope":"3.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:safe-stable-stringify: maintainer.name, maintainer.type (source: https://registry.npmjs.org/safe-stable-stringify).'
    source_url: https://registry.npmjs.org/safe-stable-stringify
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/safe-stable-stringify). npm time: major 1 last published 2020-04-07; major 2 first published 2021-09-19; zero publishes since'
    source_url: https://registry.npmjs.org/safe-stable-stringify
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:pino for tech:safe-stable-stringify: Reciprocity draft: reverse of original catalog edge tech:pino -requires(unknown)-> tech:safe-stable-stringify (ev-005 on tech:pino); re-fetched evidence_url 2026-12-14…'
    source_url: https://registry.npmjs.org/pino
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:winston for tech:safe-stable-stringify: Reciprocity draft: reverse of original catalog edge tech:winston -requires(unknown)-> tech:safe-stable-stringify (ev-005 on tech:winston); re-fetched evidence_url…'
    source_url: https://registry.npmjs.org/winston
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "safe-stable-stringify"
  install_command: "npm install safe-stable-stringify"
  module_formats: ["esm", "cjs"]
maintainer:
  name: bridgear
  type: unknown
---

# safe-stable-stringify

## Overview
Deterministic and safely JSON.stringify to quickly serialize JavaScript objects.

## When to use
- You are working on a npm project and need: Deterministic and safely JSON.stringify to quickly serialize JavaScript objects.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install safe-stable-stringify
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
- Latest stable recorded at creation: 3.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists safe-stable-stringify version 3.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/safe-stable-stringify | 2026-12-12 |
| `ev-002` | Demand evidence: 106,384,137 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/safe-stable-stringify | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
