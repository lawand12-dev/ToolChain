---
schema_version: "2.0.0"
id: "tech:is-installed-globally"
record_revision: 4
kind: "library"
name: "is-installed-globally"
aliases: []
summary: "Check if your package was installed globally."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "is-installed-globally", github_repo: "sindresorhus/is-installed-globally"}
links:
  official_site: null
  documentation: "https://github.com/sindresorhus/is-installed-globally/blob/HEAD/readme.md"
  repository: "https://github.com/sindresorhus/is-installed-globally"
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
  note: "Listed on the npm registry at version 1.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-06-25"},{"major":"1","status":"current","released_at":"2023-11-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Check if your package was installed globally."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cucumber
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:cypress
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:dependency-cruiser
    relation: works_with
    status: conditional
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sindresorhus/is-installed-globally license at v1.0.1 states MIT license terms.", source_url: "https://github.com/sindresorhus/is-installed-globally/blob/v1.0.1/license", source_tier: "tier1_official_primary", version_scope: "1.0.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sindresorhus/is-installed-globally releases page publishes versioned releases and release activity for is-installed-globally.", source_url: "https://github.com/sindresorhus/is-installed-globally/releases", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official sindresorhus/is-installed-globally release v1.0.1 confirms latest stable version 1.0.1.", source_url: "https://github.com/sindresorhus/is-installed-globally/releases/tag/v1.0.1", source_tier: "tier1_official_primary", version_scope: "1.0.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sindresorhus/is-installed-globally repository contains the is-installed-globally source code and project documentation."
    source_url: "https://github.com/sindresorhus/is-installed-globally"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sindresorhus/is-installed-globally releases page lists releases with publication dates used for lifecycle classification of tracked majors."
    source_url: "https://github.com/sindresorhus/is-installed-globally/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official cucumber/cucumber-js package.json at v13.3.0 declares is-installed-globally as a dependency of @cucumber/cucumber@13.3.0."
    source_url: "https://github.com/cucumber/cucumber-js/blob/v13.3.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official cypress-io/cypress cli/package.json at HEAD declares is-installed-globally as a dependency of cypress."
    source_url: "https://github.com/cypress-io/cypress/blob/HEAD/cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official sverweij/dependency-cruiser package.json at v18.9.1 declares is-installed-globally as a dependency of dependency-cruiser@18.9.1."
    source_url: "https://github.com/sverweij/dependency-cruiser/blob/v18.9.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "is-installed-globally"
  install_command: "npm install is-installed-globally"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# is-installed-globally

## Overview
Check if your package was installed globally.

## When to use
- You are working on a npm project and need: Check if your package was installed globally.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install is-installed-globally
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
- Latest stable recorded at creation: 1.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists is-installed-globally version 1.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/is-installed-globally | 2026-12-12 |
| `ev-002` | Demand evidence: 39,609,788 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/is-installed-globally | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
