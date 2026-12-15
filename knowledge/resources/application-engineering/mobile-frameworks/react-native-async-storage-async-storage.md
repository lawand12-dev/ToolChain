---
schema_version: "2.0.0"
id: "tech:react-native-async-storage-async-storage"
record_revision: 3
kind: "library"
name: "Async Storage"
aliases: []
summary: "Asynchronous persistent key-value storage for React Native."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@react-native-async-storage/async-storage", github_repo: "react-native-async-storage/async-storage"}
links:
  official_site: null
  documentation: "https://github.com/react-native-async-storage/async-storage/blob/HEAD/README.md"
  repository: "https://github.com/react-native-async-storage/async-storage"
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
  note: "Listed on the npm registry at version 3.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.1.1", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2020-10-21"}, {major: "2", status: "unknown", released_at: "2024-08-22"}, {major: "3", status: "current", released_at: "2026-02-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Asynchronous persistent key-value storage for React Native."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:idb
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:react-native-mmkv"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "AsyncStorage provides asynchronous persistent key-value storage for React Native while react-native-mmkv provides fast synchronous MMKV-backed storage."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
  - target_id: "tech:react-native"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "@react-native-async-storage/async-storage package.json peer-depends on react-native *."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official react-native-async-storage/async-storage LICENSE states MIT license terms under Krzysztof Borowy copyright.", source_url: "https://raw.githubusercontent.com/react-native-async-storage/async-storage/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official packages/async-storage/package.json describes @react-native-async-storage/async-storage as an asynchronous, persistent, key-value storage system for React Native.", source_url: "https://raw.githubusercontent.com/react-native-async-storage/async-storage/HEAD/packages/async-storage/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official packages/async-storage/package.json sets main ./lib/module/index.js and exports for @react-native-async-storage/async-storage.", source_url: "https://raw.githubusercontent.com/react-native-async-storage/async-storage/HEAD/packages/async-storage/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official packages/async-storage/package.json lists author Krzysztof Borowy for the async-storage package."
    source_url: "https://raw.githubusercontent.com/react-native-async-storage/async-storage/HEAD/packages/async-storage/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official packages/async-storage/package.json declares dependency idb 8.0.3 and peerDependency react-native * for @react-native-async-storage/async-storage."
    source_url: "https://raw.githubusercontent.com/react-native-async-storage/async-storage/HEAD/packages/async-storage/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official react-native-mmkv GitHub repository describes a fast synchronous key-value storage system for React Native backed by MMKV."
    source_url: "https://github.com/margelo/react-native-mmkv"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@react-native-async-storage/async-storage"
  install_command: "npm install @react-native-async-storage/async-storage"
  module_formats: ["cjs"]
maintainer:
  name: krizzu
  type: unknown
---

# Async Storage

## Overview
Asynchronous persistent key-value storage for React Native.

## When to use
- You are working on a npm project and need: Asynchronous persistent key-value storage for React Native.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @react-native-async-storage/async-storage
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
- Latest stable recorded at creation: 3.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @react-native-async-storage/async-storage version 3.1.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@react-native-async-storage%2fasync-storage | 2026-12-12 |
| `ev-002` | Demand evidence: 11,464,658 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@react-native-async-storage/async-storage | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
