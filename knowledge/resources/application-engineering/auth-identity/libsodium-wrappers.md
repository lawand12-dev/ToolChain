---
schema_version: "2.0.0"
id: "tech:libsodium-wrappers"
record_revision: 2
kind: "library"
name: "Libsodium Wrappers"
aliases: []
summary: "Libsodium wrappers for modern cryptography in JavaScript."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "libsodium-wrappers", github_repo: "jedisct1/libsodium"}
links:
  official_site: null
  documentation: https://github.com/jedisct1/libsodium.js
  repository: "https://github.com/jedisct1/libsodium"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 0.8.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.8.4", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2015-01-25"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Libsodium wrappers for modern cryptography in JavaScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:firebase-tools
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists libsodium-wrappers version 0.8.4 under license ISC (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/libsodium-wrappers", "source_tier": "tier2_registry_advisory", "version_scope": "0.8.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 8,439,611 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/libsodium-wrappers", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms libsodium-wrappers module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/libsodium-wrappers","source_tier":"tier2_registry_advisory","version_scope":"0.8.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:libsodium-wrappers: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/libsodium-wrappers).'
    source_url: https://registry.npmjs.org/libsodium-wrappers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:firebase-tools for tech:libsodium-wrappers: Reciprocity draft: reverse of original catalog edge tech:firebase-tools -requires(unknown)-> tech:libsodium-wrappers (ev-023 on tech:firebase-tools); re-fetched…'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "libsodium-wrappers"
  install_command: "npm install libsodium-wrappers"
  module_formats: ["esm", "cjs"]
maintainer:
  name: jedisct1
  type: unknown
---

# Libsodium Wrappers

## Overview
Libsodium wrappers for modern cryptography in JavaScript.

## When to use
- You are working on a npm project and need: Libsodium wrappers for modern cryptography in JavaScript.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install libsodium-wrappers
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
- Latest stable recorded at creation: 0.8.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists libsodium-wrappers version 0.8.4 under license ISC (accessed 2026-12-12). | registry.npmjs.org/libsodium-wrappers | 2026-12-12 |
| `ev-002` | Demand evidence: 8,439,611 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/libsodium-wrappers | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
