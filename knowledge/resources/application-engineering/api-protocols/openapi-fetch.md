---
schema_version: "2.0.0"
id: "tech:openapi-fetch"
record_revision: 2
kind: "library"
name: "openapi-fetch"
aliases: []
summary: "Fast, type-safe fetch client for your OpenAPI schema. Only 6 kb (min). Works with React, Vue, Svelte, or vanilla JS."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "openapi-fetch", github_repo: "openapi-ts/openapi-typescript"}
links:
  official_site: "https://openapi-ts.dev"
  documentation: null
  repository: https://github.com/openapi-ts/openapi-typescript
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
  note: "Listed on the npm registry at version 0.17.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.17.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2023-03-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Fast, type-safe fetch client for your OpenAPI schema. Only 6 kb (min). Works with React, Vue, Svelte, or vanilla JS."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:openapi-typescript
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists openapi-fetch version 0.17.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/openapi-fetch", "source_tier": "tier2_registry_advisory", "version_scope": "0.17.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 19,850,303 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/openapi-fetch", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms openapi-fetch module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/openapi-fetch","source_tier":"tier2_registry_advisory","version_scope":"0.17.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:openapi-fetch: maintainer.name, maintainer.type (source: https://registry.npmjs.org/openapi-fetch).'
    source_url: https://registry.npmjs.org/openapi-fetch
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:openapi-fetch: links.repository (source: https://github.com/openapi-ts/openapi-typescript).'
    source_url: https://github.com/openapi-ts/openapi-typescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:openapi-typescript for tech:openapi-fetch: README presents openapi-fetch as the fetch client companion to openapi-typescript-generated types in this repo. (source:…'
    source_url: https://raw.githubusercontent.com/openapi-ts/openapi-typescript/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "openapi-fetch"
  install_command: "npm install openapi-fetch"
  module_formats: ["esm", "cjs"]
maintainer:
  name: drewpowers
  type: unknown
---

# openapi-fetch

## Overview
Fast, type-safe fetch client for your OpenAPI schema. Only 6 kb (min). Works with React, Vue, Svelte, or vanilla JS.

## When to use
- You are working on a npm project and need: Fast, type-safe fetch client for your OpenAPI schema. Only 6 kb (min). Works with React, Vue, Svelte, or vanilla JS.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install openapi-fetch
```

## Configuration and usage
See the upstream documentation at https://openapi-ts.dev; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.17.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists openapi-fetch version 0.17.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/openapi-fetch | 2026-12-12 |
| `ev-002` | Demand evidence: 19,850,303 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/openapi-fetch | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
