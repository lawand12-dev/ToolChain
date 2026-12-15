---
schema_version: "2.0.0"
id: "tech:fastify-cors"
record_revision: 3
kind: "library"
name: "@fastify/cors"
aliases: []
summary: '@fastify/cors enables the use of CORS in a Fastify application, registering as a plugin with an onRequest hook and wildcard options route.'
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@fastify/cors", github_repo: "fastify/fastify-cors"}
links:
  official_site: null
  documentation: "https://github.com/fastify/fastify-cors/blob/HEAD/README.md"
  repository: "https://github.com/fastify/fastify-cors"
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
  note: "Listed on the npm registry at version 11.4.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.4.3","lts":null,"tracked_majors":[{"major":"7","status":"eol","released_at":"2022-04-27"},{"major":"8","status":"unknown","released_at":"2022-05-11"},{"major":"9","status":"unknown","released_at":"2024-01-26"},{"major":"10","status":"unknown","released_at":"2024-09-04"},{"major":"11","status":"current","released_at":"2025-02-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Fastify CORS (@fastify/cors package)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:fastify", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "@fastify/cors enables the use of CORS in a Fastify application and is registered as a Fastify plugin.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:cors", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "cors and @fastify/cors both enable CORS, for Express and Connect and for Fastify respectively.", "status": "conditional", "evidence_ids": ["ev-007"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "@fastify/cors is a Fastify plugin that enables CORS in a Fastify application.", "status": "verified", "evidence_ids": ["ev-007"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official fastify/fastify-cors LICENSE contains the license text for @fastify/cors.", source_url: "https://raw.githubusercontent.com/fastify/fastify-cors/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official fastify/fastify-cors release v11.4.3 confirms latest stable @fastify/cors version 11.4.3.", source_url: "https://github.com/fastify/fastify-cors/releases/tag/v11.4.3", source_tier: "tier1_official_primary", version_scope: "11.4.3", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "requires tie to tech:fastify documented: @fastify/cors enables the use of CORS in a Fastify application and is registered as a Fastify plugin.", "source_url": "https://github.com/fastify/fastify-cors", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official fastify/fastify-cors package.json declares the @fastify/cors package with type and main entry fields.", source_url: "https://raw.githubusercontent.com/fastify/fastify-cors/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official fastify/fastify-cors repository hosts the @fastify/cors source code."
    source_url: "https://github.com/fastify/fastify-cors"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official fastify/fastify-cors releases page publishes the 11.x release history used for tracked majors."
    source_url: "https://github.com/fastify/fastify-cors/releases"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/fastify/fastify-cors). README: ''@fastify/cors enables the use of CORS in a Fastify application.'' and ''It adds an onRequest hook and a wildcard options route.'''
    source_url: https://github.com/fastify/fastify-cors
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@fastify/cors"
  install_command: "npm install @fastify/cors"
  module_formats: ["cjs"]
maintainer:
  name: matteo.collina
  type: unknown
---

# @fastify/cors

## Overview
Fastify CORS (@fastify/cors package).

## When to use
- You are working on a npm project and need: Fastify CORS (@fastify/cors package).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @fastify/cors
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
- Latest stable recorded at creation: 11.4.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @fastify/cors version 11.4.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@fastify%2fcors | 2026-12-12 |
| `ev-002` | Demand evidence: 11,444,881 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@fastify%2Fcors | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
