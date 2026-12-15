---
schema_version: "2.0.0"
id: "tech:adonisjs-auth"
record_revision: 3
kind: "library"
name: "@adonisjs/auth"
aliases: []
summary: "Official authentication provider for Adonis framework."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "@adonisjs/auth", github_repo: "adonisjs/auth"}
links:
  official_site: null
  documentation: https://docs.adonisjs.com/guides/authentication/introduction
  repository: "https://github.com/adonisjs/auth"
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
  note: "Listed on the npm registry at version 10.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "10.1.1", lts: null, tracked_majors: [{"major": "10", "status": "current", "released_at": "2026-02-25"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Official authentication provider for Adonis framework."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:adonisjs", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "The repository describes this package as the Official Authentication package for AdonisJS, so it is configured inside an AdonisJS application.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {target_id: "tech:better-auth", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "@adonisjs/auth provides authentication inside AdonisJS while Better Auth is a framework-agnostic TypeScript authentication library.", status: "conditional", evidence_ids: ["ev-006"]}
  - target_id: tech:basic-auth
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official adonisjs/auth LICENSE.md file states MIT License terms for @adonisjs/auth.", source_url: "https://raw.githubusercontent.com/adonisjs/auth/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official adonisjs/auth release v10.1.1 confirms @adonisjs/auth version 10.1.1.", source_url: "https://github.com/adonisjs/auth/releases/tag/v10.1.1", source_tier: "tier1_official_primary", version_scope: "10.1.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official adonisjs/auth repository presents @adonisjs/auth: the official authentication provider for AdonisJS.", source_url: "https://github.com/adonisjs/auth", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "requires tie to tech:adonisjs documented: The repository describes this package as the Official Authentication package for AdonisJS, so it is configured inside an AdonisJS application.", "source_url": "https://github.com/adonisjs/auth", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official @adonisjs/auth documentation describes the official authentication provider for AdonisJS.", source_url: "https://docs.adonisjs.com/guides/authentication/introduction", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official adonisjs/auth repository is the canonical source repository for @adonisjs/auth."
    source_url: "https://github.com/adonisjs/auth"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official AdonisJS authentication documentation describes the basic auth guard for @adonisjs/auth."
    source_url: "https://docs.adonisjs.com/guides/authentication/basic-auth"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official @adonisjs/auth documentation is published for the @adonisjs/auth project."
    source_url: "https://docs.adonisjs.com/guides/authentication/introduction"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@adonisjs/auth"
  install_command: "npm install @adonisjs/auth"
  module_formats: ["esm"]
maintainer:
  name: romainlanz
  type: unknown
---

# @adonisjs/auth

## Overview
Official authentication provider for Adonis framework.

## When to use
- You are working on a npm project and need: Official authentication provider for Adonis framework.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @adonisjs/auth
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
- Latest stable recorded at creation: 10.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @adonisjs/auth version 10.1.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@adonisjs%2fauth | 2026-12-12 |
| `ev-002` | Demand evidence: 207,325 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@adonisjs%2Fauth | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
