---
schema_version: "2.0.0"
id: "tech:lottie-react-native"
record_revision: 3
kind: "library"
name: "Lottie React Native"
aliases: []
summary: "Lottie animation rendering for React Native apps."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "lottie-react-native", github_repo: "lottie-react-native/lottie-react-native"}
links:
  official_site: "https://airbnb.io/lottie/#/react-native"
  documentation: "https://github.com/lottie-react-native/lottie-react-native/blob/HEAD/README.md"
  repository: "https://github.com/lottie-react-native/lottie-react-native"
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
  note: "Listed on the npm registry at version 7.5.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.5.2","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2017-02-01"},{"major":"2","status":"eol","released_at":"2017-08-16","snapshot_path":"knowledge/versions/tech-lottie-react-native/2.md","migration_url":"https://registry.npmjs.org/lottie-react-native"},{"major":"3","status":"eol","released_at":"2019-07-09","snapshot_path":"knowledge/versions/tech-lottie-react-native/3.md","migration_url":"https://registry.npmjs.org/lottie-react-native"},{"major":"4","status":"eol","released_at":"2021-04-27","snapshot_path":"knowledge/versions/tech-lottie-react-native/4.md","migration_url":"https://registry.npmjs.org/lottie-react-native"},{"major":"5","status":"eol","released_at":"2021-11-17","snapshot_path":"knowledge/versions/tech-lottie-react-native/5.md","migration_url":"https://registry.npmjs.org/lottie-react-native"},{"major":"6","status":"unknown","released_at":"2023-07-24"},{"major":"7","status":"current","released_at":"2024-09-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Lottie animation rendering for React Native apps."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:react-native
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:lottie-web"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "lottie-react-native and Lottie Web both render Lottie animations; one targets React Native apps while the other targets the web."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official lottie-react-native/lottie-react-native LICENSE at HEAD states Apache-2.0 terms for Lottie React Native.", source_url: "https://raw.githubusercontent.com/lottie-react-native/lottie-react-native/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official lottie-react-native/lottie-react-native release v7.5.2 confirms Lottie React Native version 7.5.2.", source_url: "https://github.com/lottie-react-native/lottie-react-native/releases/tag/v7.5.2", source_tier: "tier1_official_primary", version_scope: "7.5.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official lottie-react-native/lottie-react-native package.json manifest at HEAD identifies the lottie-react-native package.", source_url: "https://raw.githubusercontent.com/lottie-react-native/lottie-react-native/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official lottie-react-native/lottie-react-native repository is published under the lottie-react-native GitHub account and hosts the Lottie React Native source."
    source_url: "https://github.com/lottie-react-native/lottie-react-native"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official lottie-react-native/lottie-react-native package.json manifest at HEAD lists react for the lottie-react-native package."
    source_url: "https://raw.githubusercontent.com/lottie-react-native/lottie-react-native/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official lottie-react-native/lottie-react-native package.json manifest at HEAD lists react-native for the lottie-react-native package."
    source_url: "https://raw.githubusercontent.com/lottie-react-native/lottie-react-native/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official lottie-react-native/lottie-react-native releases page lists versioned Lottie React Native releases with their publication history."
    source_url: "https://github.com/lottie-react-native/lottie-react-native/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official airbnb/lottie-web repository describes a Lottie animation parser and renderer for web apps."
    source_url: "https://github.com/airbnb/lottie-web"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "lottie-react-native"
  install_command: "npm install lottie-react-native"
  module_formats: ["esm", "cjs"]
maintainer:
  name: airbnbeng
  type: unknown
---

# Lottie React Native

## Overview
Lottie animation rendering for React Native apps.

## When to use
- You are working on a npm project and need: Lottie animation rendering for React Native apps.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install lottie-react-native
```

## Configuration and usage
See the upstream documentation at https://airbnb.io/lottie/#/react-native; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 7.5.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists lottie-react-native version 7.5.2 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/lottie-react-native | 2026-12-12 |
| `ev-002` | Demand evidence: 2,398,006 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/lottie-react-native | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
