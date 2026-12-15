---
schema_version: "2.0.0"
id: "tech:react-native-screens"
record_revision: 3
kind: "library"
name: "React Native Screens"
aliases: []
summary: "Native screen primitives and navigation optimizations for React Native."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-native-screens", github_repo: "software-mansion/react-native-screens"}
links:
  official_site: null
  documentation: https://docs.swmansion.com/react-native-screens/
  repository: "https://github.com/software-mansion/react-native-screens"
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
  note: "Listed on the npm registry at version 4.31.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.31.0","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2020-02-26"},{"major":"3","status":"unknown","released_at":"2021-03-30"},{"major":"4","status":"current","released_at":"2024-11-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Native screen primitives and navigation optimizations for React Native."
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
    conditions: "The react-native-screens README states screens are already integrated with Expo."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official software-mansion/react-native-screens LICENSE file contains The MIT License text.", source_url: "https://raw.githubusercontent.com/software-mansion/react-native-screens/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official software-mansion/react-native-screens release 4.31.0 is the react-native-screens 4.31.0 release recorded for this package.", source_url: "https://github.com/software-mansion/react-native-screens/releases/tag/4.31.0", source_tier: "tier1_official_primary", version_scope: "4.31.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at tag 4.31.0 sets name react-native-screens, version 4.31.0, license MIT and description native navigation primitives for React Native.", source_url: "https://raw.githubusercontent.com/software-mansion/react-native-screens/4.31.0/package.json", source_tier: "tier1_official_primary", version_scope: "4.31.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official package.json at tag 4.31.0 lists Krzysztof Magiera as a react-native-screens author."
    source_url: "https://raw.githubusercontent.com/software-mansion/react-native-screens/4.31.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.31.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official react-native-screens README states screens are already integrated with react-navigation and Expo."
    source_url: "https://raw.githubusercontent.com/software-mansion/react-native-screens/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official package.json at tag 4.31.0 lists react * as a peer dependency."
    source_url: "https://raw.githubusercontent.com/software-mansion/react-native-screens/4.31.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.31.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official package.json at tag 4.31.0 lists react-native * as a peer dependency."
    source_url: "https://raw.githubusercontent.com/software-mansion/react-native-screens/4.31.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.31.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official software-mansion/react-native-screens releases page lists the 4.x release history for this package."
    source_url: "https://github.com/software-mansion/react-native-screens/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-native-screens"
  install_command: "npm install react-native-screens"
  module_formats: ["esm", "cjs"]
maintainer:
  name: kkafar
  type: unknown
---

# React Native Screens

## Overview
Native screen primitives and navigation optimizations for React Native.

## When to use
- You are working on a npm project and need: Native screen primitives and navigation optimizations for React Native.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-native-screens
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
- Latest stable recorded at creation: 4.31.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-native-screens version 4.31.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-native-screens | 2026-12-12 |
| `ev-002` | Demand evidence: 16,914,001 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-native-screens | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
