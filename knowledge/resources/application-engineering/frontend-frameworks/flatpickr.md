---
schema_version: "2.0.0"
id: "tech:flatpickr"
record_revision: 4
kind: "library"
name: "Flatpickr"
aliases: []
summary: "Flatpickr lightweight date picker library."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "flatpickr", github_repo: "chmln/flatpickr"}
links:
  official_site: "https://flatpickr.js.org"
  documentation: "https://github.com/chmln/flatpickr/blob/HEAD/README.md"
  repository: "https://github.com/chmln/flatpickr"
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
  note: "Listed on the npm registry at version 4.6.13 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.6.13","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-01-29"},{"major":"2","status":"unknown","released_at":"2016-09-21"},{"major":"3","status":"unknown","released_at":"2017-06-03"},{"major":"4","status":"current","released_at":"2017-10-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Flatpickr lightweight date picker library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:vue
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:angular
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:emberjs
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official flatpickr/flatpickr LICENSE.md at v4.6.13 states MIT license terms.", source_url: "https://github.com/flatpickr/flatpickr/blob/v4.6.13/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "4.6.13", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official flatpickr/flatpickr releases page publishes versioned releases and release activity for Flatpickr.", source_url: "https://github.com/flatpickr/flatpickr/releases", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official flatpickr/flatpickr release v4.6.13 confirms latest stable version 4.6.13.", source_url: "https://github.com/flatpickr/flatpickr/releases/tag/v4.6.13", source_tier: "tier1_official_primary", version_scope: "4.6.13", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official flatpickr/flatpickr repository contains the Flatpickr source code and project documentation."
    source_url: "https://github.com/flatpickr/flatpickr"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official flatpickr/flatpickr README states libraries are available for React, Angular, Vue, Ember, and more."
    source_url: "https://raw.githubusercontent.com/flatpickr/flatpickr/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official flatpickr/flatpickr README states libraries are available for React, Angular, Vue, Ember, and more."
    source_url: "https://raw.githubusercontent.com/flatpickr/flatpickr/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official flatpickr/flatpickr README states libraries are available for React, Angular, Vue, Ember, and more."
    source_url: "https://raw.githubusercontent.com/flatpickr/flatpickr/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official flatpickr/flatpickr releases page lists releases with publication dates used for lifecycle classification of tracked majors."
    source_url: "https://github.com/flatpickr/flatpickr/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "flatpickr"
  install_command: "npm install flatpickr"
  module_formats: ["esm", "cjs"]
maintainer:
  name: chmln
  type: unknown
---

# Flatpickr

## Overview
Flatpickr lightweight date picker library.

## When to use
- You are working on a npm project and need: Flatpickr lightweight date picker library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install flatpickr
```

## Configuration and usage
See the upstream documentation at https://flatpickr.js.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.6.13 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists flatpickr version 4.6.13 under license MIT (accessed 2026-12-12). | registry.npmjs.org/flatpickr | 2026-12-12 |
| `ev-002` | Demand evidence: 2,650,182 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/flatpickr | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
