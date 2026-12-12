---
schema_version: "2.0.0"
id: "tech:rate-limiter-flexible"
record_revision: 2
kind: "library"
name: "Rate Limiter Flexible"
aliases: []
summary: "Rate limiter flexible for Node.js protecting endpoints and APIs."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "rate-limiter-flexible", github_repo: "animir/node-rate-limiter-flexible"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/animir/node-rate-limiter-flexible"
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
  note: "Listed on the npm registry at version 11.7.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "11.7.1", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Rate limiter flexible for Node.js protecting endpoints and APIs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists rate-limiter-flexible version 11.7.1 under license ISC (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/rate-limiter-flexible", "source_tier": "tier2_registry_advisory", "version_scope": "11.7.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 5,750,553 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/rate-limiter-flexible", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms rate-limiter-flexible module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/rate-limiter-flexible","source_tier":"tier2_registry_advisory","version_scope":"11.7.1","observed_at":"2026-12-12"}
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "rate-limiter-flexible"
  install_command: "npm install rate-limiter-flexible"
  module_formats: ["cjs"]
---

# Rate Limiter Flexible

## Overview
Rate limiter flexible for Node.js protecting endpoints and APIs.

## When to use
- You are working on a npm project and need: Rate limiter flexible for Node.js protecting endpoints and APIs.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install rate-limiter-flexible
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
- Latest stable recorded at creation: 11.7.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists rate-limiter-flexible version 11.7.1 under license ISC (accessed 2026-12-12). | registry.npmjs.org/rate-limiter-flexible | 2026-12-12 |
| `ev-002` | Demand evidence: 5,750,553 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/rate-limiter-flexible | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
