---
schema_version: "2.0.0"
id: "tech:types-express"
record_revision: 1
kind: "library"
name: "@types/express"
aliases: []
summary: '@types/express contains type definitions for express (expressjs.com), with files exported from DefinitelyTyped''s types/express directory for TypeScript projects using express.'
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source"]
external_ids: {npm_package: "@types/express", github_repo: "DefinitelyTyped/DefinitelyTyped"}
links:
  official_site: null
  documentation: null
  repository: https://github.com/DefinitelyTyped/DefinitelyTyped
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
  note: "Listed on the npm registry at version 5.0.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.0.6", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2019-09-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: TypeScript definitions for express."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:express
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @types/express version 5.0.6 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@types%2fexpress", "source_tier": "tier2_registry_advisory", "version_scope": "5.0.6", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 101,406,346 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@types%2Fexpress", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:types-express: links.repository (source: https://github.com/DefinitelyTyped/DefinitelyTyped).'
    source_url: https://github.com/DefinitelyTyped/DefinitelyTyped
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:types-express: versions.tracked_majors (source: https://github.com/DefinitelyTyped/DefinitelyTyped/releases).'
    source_url: https://github.com/DefinitelyTyped/DefinitelyTyped/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:express for tech:types-express: npm registry description for @types/express: "Type definitions for Express 4.x from https://www.github.com/DefinitelyTyped/DefinitelyTyped" - type definitions for Express.…'
    source_url: https://registry.npmjs.org/@types%2Fexpress
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://registry.npmjs.org/%40types%2Fexpress). npm registry @types/express@5.0.6 (main/types/exports inspected) plus README for DefinitelyTyped/DefinitelyTyped describing “TypeScrip…'
    source_url: https://registry.npmjs.org/%40types%2Fexpress
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://www.npmjs.com/package/@types/express). Registry channel=registry (npm package page for @types/express; spec.package_name matches): ''This package contains type definitions for expre…'
    source_url: https://www.npmjs.com/package/@types/express
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: DefinitelyTyped
  type: company
  url: https://github.com/DefinitelyTyped
spec:
  package_ecosystem: npm
  package_name: '@types/express'
  install_command: npm install @types/express
  module_formats:
    - d.ts
  runtime_requirements: null
  tree_shakeable: null
  typescript_types: definitely_typed
  zero_dependencies: false
---

# @types/express

## Overview
TypeScript definitions for express.

## When to use
- You are working on a npm project and need: TypeScript definitions for express.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @types/express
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
- Latest stable recorded at creation: 5.0.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @types/express version 5.0.6 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@types%2fexpress | 2026-12-12 |
| `ev-002` | Demand evidence: 101,406,346 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@types%2Fexpress | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
