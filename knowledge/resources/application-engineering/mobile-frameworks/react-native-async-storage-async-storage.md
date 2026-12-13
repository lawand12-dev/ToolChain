---
schema_version: "2.0.0"
id: "tech:react-native-async-storage-async-storage"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @react-native-async-storage/async-storage version 3.1.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@react-native-async-storage%2fasync-storage", "source_tier": "tier2_registry_advisory", "version_scope": "3.1.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 11,464,658 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@react-native-async-storage/async-storage", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @react-native-async-storage/async-storage module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40react-native-async-storage%2Fasync-storage","source_tier":"tier2_registry_advisory","version_scope":"3.1.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-native-async-storage-async-storage: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40react-native-async-storage%2Fasync-storage).'
    source_url: https://registry.npmjs.org/%40react-native-async-storage%2Fasync-storage
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:idb for tech:react-native-async-storage-async-storage: npm registry dependencies of @react-native-async-storage/async-storage@3.1.1: 8.0.3.'
    source_url: https://registry.npmjs.org/%40react-native-async-storage%2Fasync-storage
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
