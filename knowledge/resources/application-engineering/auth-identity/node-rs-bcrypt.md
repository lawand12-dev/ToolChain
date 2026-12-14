---
schema_version: "2.0.0"
id: "tech:node-rs-bcrypt"
record_revision: 2
kind: "library"
name: "@node-rs/bcrypt"
aliases: []
summary: '@node-rs/bcrypt is listed in the node-rs packages table as the fastest bcrypt implementation, binding Rust crates to Node.js via napi-rs.'
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "@node-rs/bcrypt", github_repo: "napi-rs/node-rs"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/napi-rs/node-rs"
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
  note: "Listed on the npm registry at version 2.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-05-15"},{"major":"1","status":"unknown","released_at":"2020-12-29"},{"major":"2","status":"current","released_at":"2026-10-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Rust bcrypt binding."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:bcryptjs", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both provide bcrypt password hashing for Node.js, with @node-rs/bcrypt listed as the fastest bcrypt implementation in the node-rs packages table per the evidence and the bcryptjs catalog record describing pure-JavaScript bcrypt password…", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "@node-rs/bcrypt is presented among Node.js bindings to Rust crates in the napi-rs node-rs repository.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @node-rs/bcrypt version 2.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@node-rs%2fbcrypt", "source_tier": "tier2_registry_advisory", "version_scope": "2.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 466,827 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@node-rs%2Fbcrypt", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:bcryptjs documented: Both provide bcrypt password hashing for Node.js, with @node-rs/bcrypt listed as the fastest bcrypt implementation in the node-rs packages table per the evidence and the bcryptjs catalog record describing…", "source_url": "https://github.com/napi-rs/node-rs", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms @node-rs/bcrypt module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40node-rs%2Fbcrypt","source_tier":"tier2_registry_advisory","version_scope":"2.0.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:node-rs-bcrypt: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40node-rs%2Fbcrypt).'
    source_url: https://registry.npmjs.org/%40node-rs%2Fbcrypt
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40node-rs%2Fbcrypt). npm time: major 0 last published 2020-09-04; major 2 first published 2026-10-06; zero publishes since'
    source_url: https://registry.npmjs.org/%40node-rs%2Fbcrypt
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/napi-rs/node-rs). README: ''Make rust crates binding to Node.js use napi-rs'' and Packages table row: ''`@node-rs/bcrypt` | Fastest bcrypt implementation''.'
    source_url: https://github.com/napi-rs/node-rs
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@node-rs/bcrypt"
  install_command: "npm install @node-rs/bcrypt"
  module_formats: ["cjs"]
maintainer:
  name: broooooklyn
  type: unknown
---

# @node-rs/bcrypt

## Overview
Rust bcrypt binding.

## When to use
- You are working on a npm project and need: Rust bcrypt binding.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @node-rs/bcrypt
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
- Latest stable recorded at creation: 2.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @node-rs/bcrypt version 2.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@node-rs%2fbcrypt | 2026-12-12 |
| `ev-002` | Demand evidence: 466,827 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@node-rs%2Fbcrypt | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
