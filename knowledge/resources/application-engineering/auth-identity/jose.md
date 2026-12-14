---
schema_version: "2.0.0"
id: "tech:jose"
record_revision: 2
kind: "library"
name: "jose"
aliases: []
summary: "JWA, JWS, JWE, JWT, JWK, JWKS for Node.js, Browser, Cloudflare Workers, Deno, Bun, and other Web-interoperable runtimes."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "jose", github_repo: "panva/jose"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/panva/jose"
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
  note: "Listed on the npm registry at version 6.3.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.3.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-09-01"},{"major":"1","status":"eol","released_at":"2019-10-01","snapshot_path":"knowledge/versions/tech-jose/1.md","migration_url":"https://registry.npmjs.org/jose"},{"major":"2","status":"unknown","released_at":"2020-09-08"},{"major":"3","status":"eol","released_at":"2020-11-14","snapshot_path":"knowledge/versions/tech-jose/3.md","migration_url":"https://registry.npmjs.org/jose"},{"major":"4","status":"unknown","released_at":"2021-10-14"},{"major":"5","status":"unknown","released_at":"2023-10-25"},{"major":"6","status":"current","released_at":"2025-02-22"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: JWA, JWS, JWE, JWT, JWK, JWKS for Node.js, Browser, Cloudflare Workers, Deno, Bun, and other Web-interoperable runtimes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Jose provides JWA, JWS, JWE, JWT, JWK and JWKS support for Node.js, browsers, Cloudflare Workers, Deno and Bun.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:jsonwebtoken", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Jose supports JSON Web Tokens with signing and verification functionality, while jsonwebtoken provides JWT signing and verification for Node.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists jose version 6.3.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/jose", "source_tier": "tier2_registry_advisory", "version_scope": "6.3.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 264,130,156 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/jose", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Jose provides JWA, JWS, JWE, JWT, JWK and JWKS support for Node.js, browsers, Cloudflare Workers, Deno and Bun.", "source_url": "https://github.com/panva/jose", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms jose module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/jose","source_tier":"tier2_registry_advisory","version_scope":"6.3.1","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:jose: maintainer.name, maintainer.type (source: https://registry.npmjs.org/jose).'
    source_url: https://registry.npmjs.org/jose
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/jose). npm time: major 0 last published 2015-12-06; major 1 first published 2019-10-01; zero publishes since || npm time: major 1 last published…'
    source_url: https://registry.npmjs.org/jose
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "jose"
  install_command: "npm install jose"
  module_formats: ["esm"]
maintainer:
  name: panva
  type: unknown
---

# jose

## Overview
JWA, JWS, JWE, JWT, JWK, JWKS for Node.js, Browser, Cloudflare Workers, Deno, Bun, and other Web-interoperable runtimes.

## When to use
- You are working on a npm project and need: JWA, JWS, JWE, JWT, JWK, JWKS for Node.js, Browser, Cloudflare Workers, Deno, Bun, and other Web-interoperable runtimes.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install jose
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
- Latest stable recorded at creation: 6.3.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists jose version 6.3.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/jose | 2026-12-12 |
| `ev-002` | Demand evidence: 264,130,156 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/jose | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
