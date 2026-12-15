---
schema_version: "2.0.0"
id: "tech:googlemaps-js-api-loader"
record_revision: 3
kind: "library"
name: "Google Maps JS API Loader"
aliases: []
summary: "Google Maps JavaScript API loader utility."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@googlemaps/js-api-loader", github_repo: "googlemaps/js-api-loader"}
links:
  official_site: null
  documentation: "https://github.com/googlemaps/js-api-loader/blob/HEAD/README.md"
  repository: "https://github.com/googlemaps/js-api-loader"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 2.1.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.1.3", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2020-04-10"}, {major: "2", status: "current", released_at: "2025-09-29"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Google Maps JavaScript API loader utility."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The loader loads the Google Maps JavaScript API that React map components such as react-google-maps-api rely on."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "@googlemaps/js-api-loader ships TypeScript declarations, so TypeScript projects can consume it with typed imports."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: tech:react-google-maps-api
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official googlemaps/js-api-loader LICENSE file states Apache License 2.0 terms for Google Maps JS API Loader.", source_url: "https://raw.githubusercontent.com/googlemaps/js-api-loader/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official googlemaps/js-api-loader release v2.1.3 publishes Google Maps JS API Loader version 2.1.3.", source_url: "https://github.com/googlemaps/js-api-loader/releases/tag/v2.1.3", source_tier: "tier1_official_primary", version_scope: "2.1.3", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official googlemaps/js-api-loader package.json at HEAD defines the Google Maps JS API Loader package metadata.", source_url: "https://raw.githubusercontent.com/googlemaps/js-api-loader/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official googlemaps/js-api-loader repository hosts the Google Maps JS API Loader source code."
    source_url: "https://github.com/googlemaps/js-api-loader"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official googlemaps/js-api-loader README describes the Google Maps JavaScript API loader utility."
    source_url: "https://raw.githubusercontent.com/googlemaps/js-api-loader/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@googlemaps/js-api-loader"
  install_command: "npm install @googlemaps/js-api-loader"
  module_formats: ["esm", "cjs"]
maintainer:
  name: google-wombot
  type: unknown
---

# Google Maps JS API Loader

## Overview
Google Maps JavaScript API loader utility.

## When to use
- You are working on a npm project and need: Google Maps JavaScript API loader utility.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @googlemaps/js-api-loader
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
- Latest stable recorded at creation: 2.1.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @googlemaps/js-api-loader version 2.1.3 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@googlemaps%2fjs-api-loader | 2026-12-12 |
| `ev-002` | Demand evidence: 8,855,046 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@googlemaps/js-api-loader | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
