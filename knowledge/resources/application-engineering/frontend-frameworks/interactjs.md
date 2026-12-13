---
schema_version: "2.0.0"
id: "tech:interactjs"
record_revision: 2
kind: "library"
name: "InteractJS"
aliases: []
summary: "Interact.js drag, drop, resize and gesture interactions for the web."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "interactjs", github_repo: "taye/interact"}
links:
  official_site: "https://interactjs.io"
  documentation: null
  repository: "https://github.com/taye/interact"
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
  note: "Listed on the npm registry at version 1.10.29 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.10.29", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2016-11-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Interact.js drag, drop, resize and gesture interactions for the web."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists interactjs version 1.10.29 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/interactjs", "source_tier": "tier2_registry_advisory", "version_scope": "1.10.29", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,112,088 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/interactjs", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms interactjs module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/interactjs","source_tier":"tier2_registry_advisory","version_scope":"1.10.29","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:interactjs: maintainer.name, maintainer.type (source: https://registry.npmjs.org/interactjs).'
    source_url: https://registry.npmjs.org/interactjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "interactjs"
  install_command: "npm install interactjs"
  module_formats: ["cjs"]
maintainer:
  name: taye
  type: unknown
---

# InteractJS

## Overview
Interact.js drag, drop, resize and gesture interactions for the web.

## When to use
- You are working on a npm project and need: Interact.js drag, drop, resize and gesture interactions for the web.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install interactjs
```

## Configuration and usage
See the upstream documentation at https://interactjs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.10.29 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists interactjs version 1.10.29 under license MIT (accessed 2026-12-12). | registry.npmjs.org/interactjs | 2026-12-12 |
| `ev-002` | Demand evidence: 1,112,088 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/interactjs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
