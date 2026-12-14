---
schema_version: "2.0.0"
id: "tech:auth0-auth0-react"
record_revision: 2
kind: "library"
name: "Auth0 React SDK"
aliases: []
summary: "Auth0 SDK for React Single Page Applications (SPA)."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "@auth0/auth0-react", github_repo: "auth0/auth0-react"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/auth0/auth0-react"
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
  note: "Listed on the npm registry at version 2.31.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.31.0", lts: null, tracked_majors: [{"major": "2", "status": "current", "released_at": "2023-01-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Auth0 SDK for React Single Page Applications (SPA)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @auth0/auth0-react version 2.31.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@auth0%2fauth0-react", "source_tier": "tier2_registry_advisory", "version_scope": "2.31.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,677,535 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@auth0%2Fauth0-react", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/%40auth0%2Fauth0-react", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms @auth0/auth0-react module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40auth0%2Fauth0-react","source_tier":"tier2_registry_advisory","version_scope":"2.31.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:auth0-auth0-react: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40auth0%2Fauth0-react).'
    source_url: https://registry.npmjs.org/%40auth0%2Fauth0-react
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:react for tech:auth0-auth0-react: npm registry peerDependencies of @auth0/auth0-react@2.31.0: react@^16.11.0 || ^17 || ^18 || ~19.0.1 || ~19.1.2 || ^19.2.1 (source:…'
    source_url: https://registry.npmjs.org/%40auth0%2Fauth0-react
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@auth0/auth0-react"
  install_command: "npm install @auth0/auth0-react"
  module_formats: ["esm", "cjs"]
maintainer:
  name: auth0-oss
  type: unknown
---

# Auth0 React SDK

## Overview
Auth0 SDK for React Single Page Applications (SPA).

## When to use
- You are working on a npm project and need: Auth0 SDK for React Single Page Applications (SPA).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @auth0/auth0-react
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
- Latest stable recorded at creation: 2.31.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @auth0/auth0-react version 2.31.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@auth0%2fauth0-react | 2026-12-12 |
| `ev-002` | Demand evidence: 2,677,535 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@auth0%2Fauth0-react | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
