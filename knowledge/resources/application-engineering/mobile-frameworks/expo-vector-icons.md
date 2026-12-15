---
schema_version: "2.0.0"
id: "tech:expo-vector-icons"
record_revision: 3
kind: "library"
name: "Vector Icons"
aliases: []
summary: "Expo vector icon fonts and components for React Native."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@expo/vector-icons", github_repo: "expo/vector-icons"}
links:
  official_site: "https://expo.github.io/vector-icons"
  documentation: https://icons.expo.fyi
  repository: "https://github.com/expo/vector-icons"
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
  note: "Listed on the npm registry at version 15.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"15.1.1","lts":null,"tracked_majors":[{"major":"4","status":"eol","released_at":"2017-03-03"},{"major":"5","status":"eol","released_at":"2017-05-17","snapshot_path":"knowledge/versions/tech-expo-vector-icons/5.md","migration_url":"https://registry.npmjs.org/%40expo%2Fvector-icons"},{"major":"6","status":"eol","released_at":"2017-10-22","snapshot_path":"knowledge/versions/tech-expo-vector-icons/6.md","migration_url":"https://registry.npmjs.org/%40expo%2Fvector-icons"},{"major":"8","status":"eol","released_at":"2018-10-03","snapshot_path":"knowledge/versions/tech-expo-vector-icons/8.md","migration_url":"https://registry.npmjs.org/%40expo%2Fvector-icons"},{"major":"9","status":"eol","released_at":"2019-01-04","snapshot_path":"knowledge/versions/tech-expo-vector-icons/9.md","migration_url":"https://registry.npmjs.org/%40expo%2Fvector-icons"},{"major":"10","status":"eol","released_at":"2019-03-13","snapshot_path":"knowledge/versions/tech-expo-vector-icons/10.md","migration_url":"https://registry.npmjs.org/%40expo%2Fvector-icons"},{"major":"11","status":"eol","released_at":"2020-04-25","snapshot_path":"knowledge/versions/tech-expo-vector-icons/11.md","migration_url":"https://registry.npmjs.org/%40expo%2Fvector-icons"},{"major":"12","status":"eol","released_at":"2020-12-02","snapshot_path":"knowledge/versions/tech-expo-vector-icons/12.md","migration_url":"https://registry.npmjs.org/%40expo%2Fvector-icons"},{"major":"13","status":"eol","released_at":"2022-04-20","snapshot_path":"knowledge/versions/tech-expo-vector-icons/13.md","migration_url":"https://registry.npmjs.org/%40expo%2Fvector-icons"},{"major":"14","status":"unknown","released_at":"2024-01-05"},{"major":"15","status":"current","released_at":"2025-08-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Expo vector icon fonts and components for React Native."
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
  - target_id: tech:react-native
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:expo"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The @expo/vector-icons package description says it is a wrapper made compatible with Expo."
    status: "verified"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official expo/vector-icons LICENSE file contains The MIT License text for @expo/vector-icons.", source_url: "https://raw.githubusercontent.com/expo/vector-icons/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official expo/vector-icons release v15.1.1 is the @expo/vector-icons 15.1.1 release recorded for this package.", source_url: "https://github.com/expo/vector-icons/releases/tag/v15.1.1", source_tier: "tier1_official_primary", version_scope: "15.1.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at tag v15.1.1 sets name @expo/vector-icons, version 15.1.1, license MIT, main build/IconsLazy.js and module build/Icons.js.", source_url: "https://raw.githubusercontent.com/expo/vector-icons/v15.1.1/package.json", source_tier: "tier1_official_primary", version_scope: "15.1.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official package.json at tag v15.1.1 describes @expo/vector-icons as a wrapper around react-native-vector-icons made compatible with Expo."
    source_url: "https://raw.githubusercontent.com/expo/vector-icons/v15.1.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "15.1.1"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official @expo/vector-icons README states that as of Expo SDK 56 the team recommends react-native-vector-icons packages instead."
    source_url: "https://raw.githubusercontent.com/expo/vector-icons/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official package.json at tag v15.1.1 lists react as a peer dependency of @expo/vector-icons."
    source_url: "https://raw.githubusercontent.com/expo/vector-icons/v15.1.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "15.1.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official package.json at tag v15.1.1 lists react-native as a peer dependency of @expo/vector-icons."
    source_url: "https://raw.githubusercontent.com/expo/vector-icons/v15.1.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "15.1.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official expo/vector-icons releases page lists the 15.x release history for this package."
    source_url: "https://github.com/expo/vector-icons/releases"
    source_tier: "tier1_official_primary"
    version_scope: "15.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@expo/vector-icons"
  install_command: "npm install @expo/vector-icons"
  module_formats: ["esm", "cjs"]
maintainer:
  name: ide
  type: unknown
---

# Vector Icons

## Overview
Expo vector icon fonts and components for React Native.

## When to use
- You are working on a npm project and need: Expo vector icon fonts and components for React Native.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @expo/vector-icons
```

## Configuration and usage
See the upstream documentation at https://expo.github.io/vector-icons; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 15.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @expo/vector-icons version 15.1.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@expo%2fvector-icons | 2026-12-12 |
| `ev-002` | Demand evidence: 8,119,040 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@expo/vector-icons | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
