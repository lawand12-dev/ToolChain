---
schema_version: "2.0.0"
id: "tech:expo-vector-icons"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @expo/vector-icons version 15.1.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@expo%2fvector-icons", "source_tier": "tier2_registry_advisory", "version_scope": "15.1.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 8,119,040 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@expo/vector-icons", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @expo/vector-icons module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40expo%2Fvector-icons","source_tier":"tier2_registry_advisory","version_scope":"15.1.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:expo-vector-icons: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40expo%2Fvector-icons).'
    source_url: https://registry.npmjs.org/%40expo%2Fvector-icons
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:expo-vector-icons: links.documentation (source: https://github.com/expo/vector-icons).'
    source_url: https://github.com/expo/vector-icons
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:react for tech:expo-vector-icons: npm registry peerDependencies of @expo/vector-icons@15.1.1: react@* (source: https://registry.npmjs.org/%40expo%2Fvector-icons).'
    source_url: https://registry.npmjs.org/%40expo%2Fvector-icons
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:react-native for tech:expo-vector-icons: npm registry peerDependencies of @expo/vector-icons@15.1.1: react-native@* (source: https://registry.npmjs.org/%40expo%2Fvector-icons).'
    source_url: https://registry.npmjs.org/%40expo%2Fvector-icons
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40expo%2Fvector-icons). npm time: major 4 last published 2017-05-17; major 7 first published 2018-08-29; zero publishes since || npm time: major…'
    source_url: https://registry.npmjs.org/%40expo%2Fvector-icons
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
