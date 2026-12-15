---
schema_version: "2.0.0"
id: "tech:bcryptjs"
record_revision: 3
kind: "library"
name: "bcryptjs"
aliases: []
summary: "Pure-JavaScript bcrypt password hashing implementation for Node and browsers."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: [open-source]
external_ids: {npm_package: "bcryptjs", github_repo: "dcodeIO/bcrypt"}
links:
  official_site: null
  documentation: https://github.com/dcodeIO/bcrypt.js#readme
  repository: "https://github.com/dcodeIO/bcrypt"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 3.0.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.0.3", lts: null, tracked_majors: [{"major": "3", "status": "current", "released_at": "2025-02-13"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Pure-JavaScript bcrypt password hashing implementation for Node and browsers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "bcrypt.js is a pure-JavaScript bcrypt implementation whose documented compatibility notes cover the C++ binding on Node.js.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {target_id: "tech:bcrypt", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "bcryptjs is pure-JavaScript bcrypt while node.bcrypt.js provides bcrypt through a native Node.js binding.", status: "conditional", evidence_ids: ["ev-003", "ev-007"]}
  - {target_id: "tech:argon2", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "bcryptjs implements bcrypt password hashing in pure JavaScript while Argon2 hashes passwords with the Argon2 algorithm.", status: "conditional", evidence_ids: ["ev-003", "ev-008"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official dcodeIO/bcrypt.js LICENSE file contains copyright notices and redistribution terms for bcrypt.js.", source_url: "https://github.com/dcodeIO/bcrypt.js/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official dcodeIO/bcrypt.js repository presents bcrypt.js as a pure-JavaScript bcrypt implementation for Node and browsers.", source_url: "https://github.com/dcodeIO/bcrypt.js", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: bcrypt.js is a pure-JavaScript bcrypt implementation whose documented compatibility notes cover the C++ binding on Node.js.", "source_url": "https://github.com/dcodeIO/bcrypt.js", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official dcodeIO/bcrypt.js release v3.0.3 confirms bcryptjs version 3.0.3.", source_url: "https://github.com/dcodeIO/bcrypt.js/releases/tag/v3.0.3", source_tier: "tier1_official_primary", version_scope: "3.0.3", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official bcrypt.js README documents the API for hashing passwords and comparing password hashes.", source_url: "https://github.com/dcodeIO/bcrypt.js/blob/master/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official dcodeIO/bcrypt.js repository contains the bcrypt.js pure-JavaScript source code."
    source_url: "https://github.com/dcodeIO/bcrypt.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official kelektiv node.bcrypt.js repository presents bcrypt as a native Node.js binding for bcrypt hashing."
    source_url: "https://github.com/kelektiv/node.bcrypt.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official node-argon2 repository presents Argon2 password hashing for Node.js."
    source_url: "https://github.com/ranisalt/node-argon2"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "bcryptjs"
  install_command: "npm install bcryptjs"
  module_formats: ["esm"]
maintainer:
  name: dcode
  type: unknown
---

# bcryptjs

## Overview
Pure-JavaScript bcrypt password hashing implementation for Node and browsers.

## When to use
- You are working on a npm project and need: Pure-JavaScript bcrypt password hashing implementation for Node and browsers.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install bcryptjs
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
- Latest stable recorded at creation: 3.0.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists bcryptjs version 3.0.3 under license BSD-3-Clause (accessed 2026-12-12). | registry.npmjs.org/bcryptjs | 2026-12-12 |
| `ev-002` | Demand evidence: 21,138,798 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/bcryptjs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
