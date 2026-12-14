---
schema_version: "2.0.0"
id: "tech:passport-jwt"
record_revision: 2
kind: "library"
name: "passport-jwt"
aliases: []
summary: "Passport authentication strategy using JSON Web Tokens."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "passport-jwt", github_repo: "mikenicholson/passport-jwt"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/mikenicholson/passport-jwt"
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
  note: "Listed on the npm registry at version 4.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-11-12"},{"major":"1","status":"eol","released_at":"2015-03-03","snapshot_path":"knowledge/versions/tech-passport-jwt/1.md","migration_url":"https://registry.npmjs.org/passport-jwt"},{"major":"2","status":"eol","released_at":"2016-02-11","snapshot_path":"knowledge/versions/tech-passport-jwt/2.md","migration_url":"https://registry.npmjs.org/passport-jwt"},{"major":"3","status":"unknown","released_at":"2017-08-16"},{"major":"4","status":"current","released_at":"2018-03-13"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Passport authentication strategy using JSON Web Tokens."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:jsonwebtoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists passport-jwt version 4.0.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/passport-jwt", "source_tier": "tier2_registry_advisory", "version_scope": "4.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 6,099,628 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/passport-jwt", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms passport-jwt module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/passport-jwt","source_tier":"tier2_registry_advisory","version_scope":"4.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:passport-jwt: maintainer.name, maintainer.type (source: https://registry.npmjs.org/passport-jwt).'
    source_url: https://registry.npmjs.org/passport-jwt
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:jsonwebtoken for tech:passport-jwt: npm registry dependencies of passport-jwt@4.0.1: ^9.0.0 (source: https://registry.npmjs.org/passport-jwt).'
    source_url: https://registry.npmjs.org/passport-jwt
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/passport-jwt). npm time: major 0 last published 2015-03-03; major 3 first published 2017-08-16; zero publishes since || npm time: major 1 last pu…'
    source_url: https://registry.npmjs.org/passport-jwt
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "passport-jwt"
  install_command: "npm install passport-jwt"
  module_formats: ["cjs"]
maintainer:
  name: themikenicholson
  type: unknown
---

# passport-jwt

## Overview
Passport authentication strategy using JSON Web Tokens.

## When to use
- You are working on a npm project and need: Passport authentication strategy using JSON Web Tokens.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install passport-jwt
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
- Latest stable recorded at creation: 4.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists passport-jwt version 4.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/passport-jwt | 2026-12-12 |
| `ev-002` | Demand evidence: 6,099,628 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/passport-jwt | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
