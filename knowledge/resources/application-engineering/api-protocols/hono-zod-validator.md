---
schema_version: "2.0.0"
id: "tech:hono-zod-validator"
record_revision: 2
kind: "library"
name: "@hono/zod-validator"
aliases: []
summary: The Zod validator middleware for Hono validates incoming values using a Zod schema, by default with .safeParseAsync.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@hono/zod-validator", github_repo: "honojs/middleware"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/honojs/middleware"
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
  note: "Listed on the npm registry at version 0.9.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.9.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2023-01-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Validator middleware using Zod."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:hono", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The package is described as Zod validator middleware for Hono applications.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:zod", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The usage example writes validation schemas with Zod and passes them to zValidator from @hono/zod-validator.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @hono/zod-validator version 0.9.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@hono%2fzod-validator", "source_tier": "tier2_registry_advisory", "version_scope": "0.9.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 9,376,608 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@hono%2Fzod-validator", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:hono documented: The package is described as Zod validator middleware for Hono applications.", "source_url": "https://github.com/honojs/middleware/tree/main/packages/zod-validator", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms @hono/zod-validator module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40hono%2Fzod-validator","source_tier":"tier2_registry_advisory","version_scope":"0.9.1","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:hono-zod-validator: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40hono%2Fzod-validator).'
    source_url: https://registry.npmjs.org/%40hono%2Fzod-validator
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/honojs/middleware). packages/zod-validator/README.md: ''The validator middleware using Zod for Hono applications. You can write a schema with Zod and validate the incomin…'
    source_url: https://github.com/honojs/middleware
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@hono/zod-validator"
  install_command: "npm install @hono/zod-validator"
  module_formats: ["esm", "cjs"]
maintainer:
  name: yusukebe
  type: unknown
---

# @hono/zod-validator

## Overview
Validator middleware using Zod.

## When to use
- You are working on a npm project and need: Validator middleware using Zod.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @hono/zod-validator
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
- Latest stable recorded at creation: 0.9.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @hono/zod-validator version 0.9.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@hono%2fzod-validator | 2026-12-12 |
| `ev-002` | Demand evidence: 9,376,608 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@hono%2Fzod-validator | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
