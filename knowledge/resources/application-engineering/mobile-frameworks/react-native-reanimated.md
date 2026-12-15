---
schema_version: "2.0.0"
id: "tech:react-native-reanimated"
record_revision: 3
kind: "library"
name: "React Native Reanimated"
aliases: []
summary: "Animations library for React Native built on worklets for 60fps motion."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-native-reanimated", github_repo: "software-mansion/react-native-reanimated"}
links:
  official_site: "https://docs.swmansion.com/react-native-reanimated"
  documentation: "https://github.com/software-mansion/react-native-reanimated/blob/HEAD/packages/react-native-reanimated/README.md"
  repository: "https://github.com/software-mansion/react-native-reanimated"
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
  note: "Listed on the npm registry at version 4.8.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.8.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2019-04-04"},{"major":"2","status":"eol","released_at":"2021-03-04","snapshot_path":"knowledge/versions/tech-react-native-reanimated/2.md","migration_url":"https://registry.npmjs.org/react-native-reanimated"},{"major":"3","status":"unknown","released_at":"2023-02-28"},{"major":"4","status":"current","released_at":"2025-07-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Animations library for React Native built on worklets for 60fps motion."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:react-native"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "react-native-reanimated declares react-native as a peer dependency."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:react-native-worklets"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "react-native-reanimated declares react-native-worklets as a peer dependency for its worklet runtime."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official software-mansion/react-native-reanimated LICENSE file is the license text for React Native Reanimated (MIT).", source_url: "https://github.com/software-mansion/react-native-reanimated/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official software-mansion/react-native-reanimated release 4.8.1 confirms version 4.8.1 of React Native Reanimated.", source_url: "https://github.com/software-mansion/react-native-reanimated/releases/tag/4.8.1", source_tier: "tier1_official_primary", version_scope: "4.8.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD declares React Native Reanimated: More powerful alternative to Animated library for React Native.", source_url: "https://github.com/software-mansion/react-native-reanimated/blob/HEAD/packages/react-native-reanimated/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official GitHub repository software-mansion/react-native-reanimated is the upstream source repository for React Native Reanimated."
    source_url: "https://github.com/software-mansion/react-native-reanimated"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json at HEAD lists semver among React Native Reanimated's dependency fields."
    source_url: "https://github.com/software-mansion/react-native-reanimated/blob/HEAD/packages/react-native-reanimated/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD is the project README for React Native Reanimated in the software-mansion/react-native-reanimated repository."
    source_url: "https://github.com/software-mansion/react-native-reanimated/blob/HEAD/packages/react-native-reanimated/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-native-reanimated"
  install_command: "npm install react-native-reanimated"
  module_formats: ["esm", "cjs"]
maintainer:
  name: piaskowyk
  type: unknown
---

# React Native Reanimated

## Overview
Animations library for React Native built on worklets for 60fps motion.

## When to use
- You are working on a npm project and need: Animations library for React Native built on worklets for 60fps motion.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-native-reanimated
```

## Configuration and usage
See the upstream documentation at https://docs.swmansion.com/react-native-reanimated; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.8.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-native-reanimated version 4.8.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-native-reanimated | 2026-12-12 |
| `ev-002` | Demand evidence: 15,848,648 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-native-reanimated | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
