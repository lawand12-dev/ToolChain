---
schema_version: "2.0.0"
id: "tech:auth0-auth0-react"
record_revision: 3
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
  documentation: "https://auth0.com/docs/libraries/auth0-react"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: "tech:auth0-nextjs-auth0"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Auth0 React SDK serves React single page applications, while @auth0/nextjs-auth0 serves Next.js applications."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Auth0 React SDK can be used from TypeScript React projects."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in auth0/auth0-react states MIT license terms for Auth0 React SDK.", source_url: "https://raw.githubusercontent.com/auth0/auth0-react/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "2.31.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in auth0/auth0-react describes the Auth0 SDK for React single page applications.", source_url: "https://raw.githubusercontent.com/auth0/auth0-react/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official auth0/auth0-react releases page publishes the version release history for Auth0 React SDK.", source_url: "https://github.com/auth0/auth0-react/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official package.json in auth0/auth0-react at HEAD lists the @auth0/auth0-react package manifest including its entry points.", source_url: "https://raw.githubusercontent.com/auth0/auth0-react/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "2.31.0", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official auth0/auth0-react repository is the project home of Auth0 React SDK."
    source_url: "https://github.com/auth0/auth0-react"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official package.json in auth0/auth0-react at HEAD lists react in its peerDependencies."
    source_url: "https://raw.githubusercontent.com/auth0/auth0-react/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official auth0/nextjs-auth0 repository is the project home of @auth0/nextjs-auth0."
    source_url: "https://github.com/auth0/nextjs-auth0"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official TypeScript site describes TypeScript as JavaScript with syntax for types."
    source_url: "https://www.typescriptlang.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
