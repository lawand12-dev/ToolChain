---
schema_version: "2.0.0"
id: "tech:react-native-keychain"
record_revision: 3
kind: "library"
name: "React Native Keychain"
aliases: []
summary: "Secure credential storage for React Native using platform keychains."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-native-keychain", github_repo: "oblador/react-native-keychain"}
links:
  official_site: "https://oblador.github.io/react-native-keychain"
  documentation: "https://github.com/oblador/react-native-keychain/blob/HEAD/README.md"
  repository: "https://github.com/oblador/react-native-keychain"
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
  note: "Listed on the npm registry at version 11.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-05-20"},{"major":"1","status":"eol","released_at":"2017-01-10","snapshot_path":"knowledge/versions/tech-react-native-keychain/1.md","migration_url":"https://registry.npmjs.org/react-native-keychain"},{"major":"2","status":"eol","released_at":"2018-01-08","snapshot_path":"knowledge/versions/tech-react-native-keychain/2.md","migration_url":"https://registry.npmjs.org/react-native-keychain"},{"major":"3","status":"eol","released_at":"2018-07-20","snapshot_path":"knowledge/versions/tech-react-native-keychain/3.md","migration_url":"https://registry.npmjs.org/react-native-keychain"},{"major":"4","status":"eol","released_at":"2019-09-16","snapshot_path":"knowledge/versions/tech-react-native-keychain/4.md","migration_url":"https://registry.npmjs.org/react-native-keychain"},{"major":"5","status":"eol","released_at":"2020-03-03","snapshot_path":"knowledge/versions/tech-react-native-keychain/5.md","migration_url":"https://registry.npmjs.org/react-native-keychain"},{"major":"6","status":"eol","released_at":"2020-04-07","snapshot_path":"knowledge/versions/tech-react-native-keychain/6.md","migration_url":"https://registry.npmjs.org/react-native-keychain"},{"major":"7","status":"eol","released_at":"2021-04-13","snapshot_path":"knowledge/versions/tech-react-native-keychain/7.md","migration_url":"https://registry.npmjs.org/react-native-keychain"},{"major":"8","status":"unknown","released_at":"2021-10-02"},{"major":"9","status":"unknown","released_at":"2024-10-03"},{"major":"10","status":"unknown","released_at":"2025-03-23"},{"major":"11","status":"current","released_at":"2026-11-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Secure credential storage for React Native using platform keychains."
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
    evidence_ids: ["ev-005"]
  - target_id: tech:react-native
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "react-native-keychain is used from TypeScript React Native code."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the react-native-keychain repository states MIT terms.", source_url: "https://github.com/oblador/react-native-keychain/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official react-native-keychain repository README describes react-native-keychain and its usage.", source_url: "https://github.com/oblador/react-native-keychain/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json manifest in the react-native-keychain repository declares the react-native-keychain package.", source_url: "https://github.com/oblador/react-native-keychain/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official oblador/react-native-keychain releases page lists published react-native-keychain releases."
    source_url: "https://github.com/oblador/react-native-keychain/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json manifest in the react-native-keychain repository declares the react-native-keychain package and its dependencies."
    source_url: "https://github.com/oblador/react-native-keychain/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official react-native-keychain repository README describes react-native-keychain usage and integration."
    source_url: "https://github.com/oblador/react-native-keychain/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official oblador/react-native-keychain release v11.0.0 confirms react-native-keychain version 11.0.0 published."
    source_url: "https://github.com/oblador/react-native-keychain/releases/tag/v11.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "11.0.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-native-keychain"
  install_command: "npm install react-native-keychain"
  module_formats: ["esm", "cjs"]
maintainer:
  name: oblador
  type: unknown
---

# React Native Keychain

## Overview
Secure credential storage for React Native using platform keychains.

## When to use
- You are working on a npm project and need: Secure credential storage for React Native using platform keychains.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-native-keychain
```

## Configuration and usage
See the upstream documentation at https://oblador.github.io/react-native-keychain; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 11.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-native-keychain version 11.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-native-keychain | 2026-12-12 |
| `ev-002` | Demand evidence: 710,079 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-native-keychain | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
