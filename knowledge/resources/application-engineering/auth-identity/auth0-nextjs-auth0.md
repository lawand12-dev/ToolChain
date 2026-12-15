---
schema_version: "2.0.0"
id: "tech:auth0-nextjs-auth0"
record_revision: 3
kind: "library"
name: "@auth0/nextjs-auth0"
aliases: []
summary: "Auth0 Next.js SDK (@auth0/nextjs-auth0 package)."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "@auth0/nextjs-auth0", github_repo: "auth0/nextjs-auth0"}
links:
  official_site: null
  documentation: "https://github.com/auth0/nextjs-auth0/blob/main/README.md"
  repository: "https://github.com/auth0/nextjs-auth0"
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
  note: "Listed on the npm registry at version 4.34.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.34.0", lts: null, tracked_majors: [{"major": "4", "status": "current", "released_at": "2025-01-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Auth0 Next.js SDK (@auth0/nextjs-auth0 package)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:auth0", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The repository describes this package as the Next.js SDK for signing in with Auth0.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:nextjs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The SDK is built for Next.js applications, as shown by its Next.js SDK description and topics.", "status": "verified", "evidence_ids": ["ev-004"]}
  - target_id: tech:jose
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:oauth4webapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:openid-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:swr
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "Official auth0/nextjs-auth0 LICENSE file presents the MIT terms governing the project codebase.", "source_url": "https://github.com/auth0/nextjs-auth0/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-002", "claim": "Official auth0/nextjs-auth0 repository describes this package as the Next.js SDK for signing in with Auth0.", "source_url": "https://github.com/auth0/nextjs-auth0", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-003", "claim": "Official auth0/nextjs-auth0 releases page publishes the 4.x release history used for tracked majors.", "source_url": "https://github.com/auth0/nextjs-auth0/releases", "source_tier": "tier1_official_primary", "version_scope": "4.x", "observed_at": "2026-12-15"}
  - {"id": "ev-004", "claim": "integrates_with tie to tech:auth0 documented: The repository describes this package as the Next.js SDK for signing in with Auth0.", "source_url": "https://github.com/auth0/nextjs-auth0", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Official @auth0/nextjs-auth0 package.json manifest declares module type for ESM output.", "source_url": "https://github.com/auth0/nextjs-auth0/blob/main/package.json", "source_tier": "tier1_official_primary", "version_scope": "4.34.0", "observed_at": "2026-12-15"}
  - id: "ev-006"
    claim: "Official auth0/nextjs-auth0 README describes installing and using the Auth0 Next.js SDK."
    source_url: "https://github.com/auth0/nextjs-auth0/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official @auth0/nextjs-auth0 package.json manifest declares the jose dependency."
    source_url: "https://github.com/auth0/nextjs-auth0/blob/main/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official @auth0/nextjs-auth0 package.json manifest declares the oauth4webapi dependency."
    source_url: "https://github.com/auth0/nextjs-auth0/blob/main/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.0"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official @auth0/nextjs-auth0 package.json manifest declares the openid-client dependency."
    source_url: "https://github.com/auth0/nextjs-auth0/blob/main/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.0"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official @auth0/nextjs-auth0 package.json manifest declares the swr dependency."
    source_url: "https://github.com/auth0/nextjs-auth0/blob/main/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.34.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@auth0/nextjs-auth0"
  install_command: "npm install @auth0/nextjs-auth0"
  module_formats: ["esm"]
maintainer:
  name: auth0-oss
  type: unknown
---

# @auth0/nextjs-auth0

## Overview
Auth0 Next.js SDK (@auth0/nextjs-auth0 package).

## When to use
- You are working on a npm project and need: Auth0 Next.js SDK (@auth0/nextjs-auth0 package).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @auth0/nextjs-auth0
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
- Latest stable recorded at creation: 4.34.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @auth0/nextjs-auth0 version 4.34.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@auth0%2fnextjs-auth0 | 2026-12-12 |
| `ev-002` | Demand evidence: 1,378,049 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@auth0%2Fnextjs-auth0 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
