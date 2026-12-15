---
schema_version: "2.0.0"
id: "tech:paralleldrive-cuid2"
record_revision: 3
kind: "library"
name: "@paralleldrive/cuid2"
aliases: []
summary: "[![aidd Framework](https://img.shields.io/badge/✨_aidd_Framework-black)](https://github.com/paralleldrive/aidd)[![Parallel."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@paralleldrive/cuid2", github_repo: "ericelliott/cuid2"}
links:
  official_site: null
  documentation: "https://github.com/ericelliott/cuid2/blob/HEAD/README.md"
  repository: "https://github.com/ericelliott/cuid2"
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
  note: "Listed on the npm registry at version 3.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.3.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2022-12-31"},{"major":"2","status":"unknown","released_at":"2023-01-09"},{"major":"3","status":"current","released_at":"2025-10-18"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: [![aidd Framework](https://img.shields.io/badge/✨_aidd_Framework-black)](https://github.com/paralleldrive/aidd)[![Parallel."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:uuid", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both generate unique identifiers, with Cuid2 presented as a collision-resistant ID generator designed around modern requirements differing from UUIDs per the evidence and the uuid catalog record describing RFC 4122 generation utilities…", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:nanoid", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "cuid2 and nanoid both generate unique string identifiers for JavaScript applications.", "status": "conditional", "evidence_ids": ["ev-003"]}
  - target_id: tech:bignumber-js
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official ericelliott/cuid2 LICENSE contains the license text for @paralleldrive/cuid2.", source_url: "https://raw.githubusercontent.com/ericelliott/cuid2/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official ericelliott/cuid2 release v3.3.0 confirms latest stable @paralleldrive/cuid2 version 3.3.0.", source_url: "https://github.com/ericelliott/cuid2/releases/tag/v3.3.0", source_tier: "tier1_official_primary", version_scope: "3.3.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:uuid documented: Both generate unique identifiers, with Cuid2 presented as a collision-resistant ID generator designed around modern requirements differing from UUIDs per the evidence and the uuid catalog record describing RFC…", "source_url": "https://github.com/ericelliott/cuid2", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official ericelliott/cuid2 package.json declares the package name @paralleldrive/cuid2.", source_url: "https://raw.githubusercontent.com/ericelliott/cuid2/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official ericelliott/cuid2 repository hosts the @paralleldrive/cuid2 source code."
    source_url: "https://github.com/ericelliott/cuid2"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official ericelliott/cuid2 package.json declares a dependency on bignumber.js for @paralleldrive/cuid2."
    source_url: "https://raw.githubusercontent.com/ericelliott/cuid2/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official ericelliott/cuid2 release v3.3.0 is a 3.x release of @paralleldrive/cuid2."
    source_url: "https://github.com/ericelliott/cuid2/releases/tag/v3.3.0"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@paralleldrive/cuid2"
  install_command: "npm install @paralleldrive/cuid2"
  module_formats: ["esm"]
maintainer:
  name: ericelliott
  type: unknown
---

# @paralleldrive/cuid2

## Overview
[![aidd Framework](https://img.shields.io/badge/✨_aidd_Framework-black)](https://github.com/paralleldrive/aidd)[![Parallel.

## When to use
- You are working on a npm project and need: [![aidd Framework](https://img.shields.io/badge/✨_aidd_Framework-black)](https://github.com/paralleldrive/aidd)[![Parallel.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @paralleldrive/cuid2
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
- Latest stable recorded at creation: 3.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @paralleldrive/cuid2 version 3.3.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@paralleldrive%2fcuid2 | 2026-12-12 |
| `ev-002` | Demand evidence: 33,568,908 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@paralleldrive/cuid2 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
