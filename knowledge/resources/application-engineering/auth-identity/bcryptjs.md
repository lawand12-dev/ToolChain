---
schema_version: "2.0.0"
id: "tech:bcryptjs"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists bcryptjs version 3.0.3 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/bcryptjs", "source_tier": "tier2_registry_advisory", "version_scope": "3.0.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 21,138,798 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/bcryptjs", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: bcrypt.js is a pure-JavaScript bcrypt implementation whose documented compatibility notes cover the C++ binding on Node.js.", "source_url": "https://github.com/dcodeIO/bcrypt.js", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/bcryptjs", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"npm registry confirms bcryptjs module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/bcryptjs","source_tier":"tier2_registry_advisory","version_scope":"3.0.3","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:bcryptjs: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/bcryptjs).'
    source_url: https://registry.npmjs.org/bcryptjs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
