---
schema_version: "2.0.0"
id: "tech:browser-image-compression"
record_revision: 3
kind: "library"
name: "Browser Image Compression"
aliases: []
summary: "Browser image compression library reducing image file sizes."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "browser-image-compression", github_repo: "Donaldcwl/browser-image-compression"}
links:
  official_site: null
  documentation: "https://github.com/Donaldcwl/browser-image-compression/blob/master/README.md"
  repository: "https://github.com/Donaldcwl/browser-image-compression"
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
  note: "Listed on the npm registry at version 2.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.0.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-07-22"},{"major":"1","status":"unknown","released_at":"2019-02-06"},{"major":"2","status":"current","released_at":"2022-04-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Browser image compression library reducing image file sizes."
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
  - target_id: tech:webpack
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:rollup
    relation: works_with
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "Official Donaldcwl/browser-image-compression LICENSE file at master presents the MIT terms governing the project codebase.", "source_url": "https://github.com/Donaldcwl/browser-image-compression/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-002", "claim": "Official Donaldcwl/browser-image-compression repository presents a JavaScript library for compressing images in the browser.", "source_url": "https://github.com/Donaldcwl/browser-image-compression", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-003", "claim": "Official browser-image-compression package.json manifest declares CJS and ESM distribution entry points.", "source_url": "https://github.com/Donaldcwl/browser-image-compression/blob/master/package.json", "source_tier": "tier1_official_primary", "version_scope": "2.0.2", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official browser-image-compression README presents the library's image compression API and usage."
    source_url: "https://github.com/Donaldcwl/browser-image-compression/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official browser-image-compression README states it can be used in frameworks like React, Angular, and Vue."
    source_url: "https://github.com/Donaldcwl/browser-image-compression/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official browser-image-compression README states it can be used in frameworks including Angular."
    source_url: "https://github.com/Donaldcwl/browser-image-compression/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official browser-image-compression README states it can work with bundlers like webpack and rollup."
    source_url: "https://github.com/Donaldcwl/browser-image-compression/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official browser-image-compression README states it can work with bundlers including rollup."
    source_url: "https://github.com/Donaldcwl/browser-image-compression/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Donaldcwl/browser-image-compression releases page publishes the 2.x release history."
    source_url: "https://github.com/Donaldcwl/browser-image-compression/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "browser-image-compression"
  install_command: "npm install browser-image-compression"
  module_formats: ["esm", "cjs"]
maintainer:
  name: donaldcwl
  type: unknown
---

# Browser Image Compression

## Overview
Browser image compression library reducing image file sizes.

## When to use
- You are working on a npm project and need: Browser image compression library reducing image file sizes.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install browser-image-compression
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
- Latest stable recorded at creation: 2.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists browser-image-compression version 2.0.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/browser-image-compression | 2026-12-12 |
| `ev-002` | Demand evidence: 2,081,046 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/browser-image-compression | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
