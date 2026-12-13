---
schema_version: "2.0.0"
id: "tech:argon2"
record_revision: 3
kind: "library"
name: "Argon2"
aliases: []
summary: "Argon2 password hashing library for Node.js."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "argon2", github_repo: "ranisalt/node-argon2"}
links:
  official_site: null
  documentation: https://npmjs.com/package/argon2
  repository: "https://github.com/ranisalt/node-argon2"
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
  note: "Listed on the npm registry at version 0.45.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.45.2", lts: null, tracked_majors: [{"major": "0", "status": "current", "released_at": "2015-12-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Argon2 password hashing library for Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:bcrypt", relation: "alternative_to", status: "conditional", conditions: "Argon2 for Node.js hashes passwords with the Argon2 algorithm, while bcrypt hashes passwords with the bcrypt algorithm.", evidence_ids: ["ev-001"]}
  - target_id: tech:cross-env
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists argon2 version 0.45.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/argon2", "source_tier": "tier2_registry_advisory", "version_scope": "0.45.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 3,866,178 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/argon2", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/argon2", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms argon2 module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/argon2","source_tier":"tier2_registry_advisory","version_scope":"0.45.3","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:argon2: maintainer.name, maintainer.type (source: https://registry.npmjs.org/argon2).'
    source_url: https://registry.npmjs.org/argon2
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:cross-env for tech:argon2: npm registry dependencies of argon2@0.45.3: ^10.1.0 (source: https://registry.npmjs.org/argon2).'
    source_url: https://registry.npmjs.org/argon2
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:argon2: links.documentation (source: https://github.com/ranisalt/node-argon2).'
    source_url: https://github.com/ranisalt/node-argon2
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "argon2"
  install_command: "npm install argon2"
  module_formats: ["cjs"]
maintainer:
  name: ranisalt
  type: unknown
---

# Argon2

## Overview
Argon2 password hashing library for Node.js.

## When to use
- You are working on a npm project and need: Argon2 password hashing library for Node.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install argon2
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
- Latest stable recorded at creation: 0.45.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists argon2 version 0.45.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/argon2 | 2026-12-12 |
| `ev-002` | Demand evidence: 3,866,178 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/argon2 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
