---
schema_version: "2.0.0"
id: "tech:react-native-worklets"
record_revision: 3
kind: "library"
name: "React Native Worklets"
aliases: []
summary: "Worklets runtime for React Native animation and gesture threads."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-native-worklets", github_repo: "software-mansion/react-native-reanimated"}
links:
  official_site: "https://docs.swmansion.com/react-native-worklets"
  documentation: "https://github.com/software-mansion/react-native-reanimated/blob/HEAD/packages/react-native-worklets/README.md"
  repository: https://github.com/software-mansion/react-native-reanimated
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
  note: "Listed on the npm registry at version 0.14.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.14.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2025-03-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Worklets runtime for React Native animation and gesture threads."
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
    evidence_ids: ["ev-006"]
  - target_id: "tech:react-native"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "react-native-worklets declares react-native as a peer dependency."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "react-native-worklets declares react as a peer dependency."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official software-mansion/react-native-reanimated LICENSE file is the license text for React Native Worklets (MIT).", source_url: "https://github.com/software-mansion/react-native-reanimated/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official software-mansion/react-native-reanimated release worklets-0.14.1 confirms version 0.14.1 of React Native Worklets.", source_url: "https://github.com/software-mansion/react-native-reanimated/releases/tag/worklets-0.14.1", source_tier: "tier1_official_primary", version_scope: "0.14.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD declares React Native Worklets: The React Native multithreading library.", source_url: "https://github.com/software-mansion/react-native-reanimated/blob/HEAD/packages/react-native-worklets/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official GitHub repository software-mansion/react-native-reanimated is the upstream source repository for React Native Worklets."
    source_url: "https://github.com/software-mansion/react-native-reanimated"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json at HEAD declares React Native Worklets: The React Native multithreading library."
    source_url: "https://github.com/software-mansion/react-native-reanimated/blob/HEAD/packages/react-native-worklets/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official package.json at HEAD lists semver among React Native Worklets's dependency fields."
    source_url: "https://github.com/software-mansion/react-native-reanimated/blob/HEAD/packages/react-native-worklets/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-native-worklets"
  install_command: "npm install react-native-worklets"
  module_formats: ["esm", "cjs"]
maintainer:
  name: tjzel
  type: unknown
---

# React Native Worklets

## Overview
Worklets runtime for React Native animation and gesture threads.

## When to use
- You are working on a npm project and need: Worklets runtime for React Native animation and gesture threads.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-native-worklets
```

## Configuration and usage
See the upstream documentation at https://docs.swmansion.com/react-native-worklets; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.14.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-native-worklets version 0.14.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-native-worklets | 2026-12-12 |
| `ev-002` | Demand evidence: 15,392,843 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-native-worklets | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
