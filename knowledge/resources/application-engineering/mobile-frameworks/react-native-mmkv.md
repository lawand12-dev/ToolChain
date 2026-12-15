---
schema_version: "2.0.0"
id: "tech:react-native-mmkv"
record_revision: 3
kind: "library"
name: "React Native Mmkv"
aliases: []
summary: "Fast synchronous key-value storage for React Native backed by MMKV."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-native-mmkv", github_repo: "mrousavy/react-native-mmkv"}
links:
  official_site: null
  documentation: https://mrousavy.com
  repository: "https://github.com/mrousavy/react-native-mmkv"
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
  note: "Listed on the npm registry at version 4.3.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.3.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2021-02-24"},{"major":"1","status":"eol","released_at":"2021-02-25","snapshot_path":"knowledge/versions/tech-react-native-mmkv/1.md","migration_url":"https://registry.npmjs.org/react-native-mmkv"},{"major":"2","status":"unknown","released_at":"2022-01-19"},{"major":"3","status":"unknown","released_at":"2024-08-27"},{"major":"4","status":"current","released_at":"2025-10-20"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Fast synchronous key-value storage for React Native backed by MMKV."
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
  - target_id: "tech:react-native-async-storage-async-storage"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "react-native-mmkv offers synchronous MMKV storage around 30x faster than AsyncStorage for React Native key-value persistence."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official margelo/react-native-mmkv LICENSE file contains the MIT License text.", source_url: "https://raw.githubusercontent.com/margelo/react-native-mmkv/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official margelo/react-native-mmkv release v4.3.2 is the react-native-mmkv 4.3.2 release recorded for this package.", source_url: "https://github.com/margelo/react-native-mmkv/releases/tag/v4.3.2", source_tier: "tier1_official_primary", version_scope: "4.3.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official packages/react-native-mmkv/package.json at tag v4.3.2 sets name react-native-mmkv, version 4.3.2 and license MIT for React Native key-value storage.", source_url: "https://raw.githubusercontent.com/margelo/react-native-mmkv/v4.3.2/packages/react-native-mmkv/package.json", source_tier: "tier1_official_primary", version_scope: "4.3.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official react-native-mmkv README states MMKV is around 30x faster than AsyncStorage."
    source_url: "https://raw.githubusercontent.com/margelo/react-native-mmkv/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official margelo/react-native-mmkv repository contains the react-native-mmkv source code."
    source_url: "https://github.com/margelo/react-native-mmkv"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official packages/react-native-mmkv/package.json at tag v4.3.2 lists react * as a peer dependency."
    source_url: "https://raw.githubusercontent.com/margelo/react-native-mmkv/v4.3.2/packages/react-native-mmkv/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.3.2"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official packages/react-native-mmkv/package.json at tag v4.3.2 lists react-native * as a peer dependency."
    source_url: "https://raw.githubusercontent.com/margelo/react-native-mmkv/v4.3.2/packages/react-native-mmkv/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.3.2"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official margelo/react-native-mmkv releases page lists the 4.x release history for this package."
    source_url: "https://github.com/margelo/react-native-mmkv/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-native-mmkv"
  install_command: "npm install react-native-mmkv"
  module_formats: ["esm", "cjs"]
maintainer:
  name: mrousavy
  type: unknown
---

# React Native Mmkv

## Overview
Fast synchronous key-value storage for React Native backed by MMKV.

## When to use
- You are working on a npm project and need: Fast synchronous key-value storage for React Native backed by MMKV.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-native-mmkv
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
- Latest stable recorded at creation: 4.3.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-native-mmkv version 4.3.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-native-mmkv | 2026-12-12 |
| `ev-002` | Demand evidence: 2,936,697 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-native-mmkv | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
