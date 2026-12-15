---
schema_version: "2.0.0"
id: "tech:react-native-community-netinfo"
record_revision: 3
kind: "library"
name: "Netinfo"
aliases: []
summary: "Network connectivity information for React Native apps."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@react-native-community/netinfo", github_repo: "react-native-netinfo/react-native-netinfo"}
links:
  official_site: null
  documentation: "https://github.com/react-native-netinfo/react-native-netinfo/blob/HEAD/README.md"
  repository: "https://github.com/react-native-netinfo/react-native-netinfo"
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
  note: "Listed on the npm registry at version 12.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"12.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2019-02-11"},{"major":"1","status":"eol","released_at":"2019-02-11","snapshot_path":"knowledge/versions/tech-react-native-community-netinfo/1.md","migration_url":"https://registry.npmjs.org/%40react-native-community%2Fnetinfo"},{"major":"2","status":"eol","released_at":"2019-04-03","snapshot_path":"knowledge/versions/tech-react-native-community-netinfo/2.md","migration_url":"https://registry.npmjs.org/%40react-native-community%2Fnetinfo"},{"major":"3","status":"eol","released_at":"2019-05-17","snapshot_path":"knowledge/versions/tech-react-native-community-netinfo/3.md","migration_url":"https://registry.npmjs.org/%40react-native-community%2Fnetinfo"},{"major":"4","status":"eol","released_at":"2019-07-06","snapshot_path":"knowledge/versions/tech-react-native-community-netinfo/4.md","migration_url":"https://registry.npmjs.org/%40react-native-community%2Fnetinfo"},{"major":"5","status":"eol","released_at":"2019-12-08","snapshot_path":"knowledge/versions/tech-react-native-community-netinfo/5.md","migration_url":"https://registry.npmjs.org/%40react-native-community%2Fnetinfo"},{"major":"6","status":"eol","released_at":"2021-02-19","snapshot_path":"knowledge/versions/tech-react-native-community-netinfo/6.md","migration_url":"https://registry.npmjs.org/%40react-native-community%2Fnetinfo"},{"major":"7","status":"eol","released_at":"2021-11-16","snapshot_path":"knowledge/versions/tech-react-native-community-netinfo/7.md","migration_url":"https://registry.npmjs.org/%40react-native-community%2Fnetinfo"},{"major":"8","status":"eol","released_at":"2022-02-10","snapshot_path":"knowledge/versions/tech-react-native-community-netinfo/8.md","migration_url":"https://registry.npmjs.org/%40react-native-community%2Fnetinfo"},{"major":"9","status":"eol","released_at":"2022-06-03","snapshot_path":"knowledge/versions/tech-react-native-community-netinfo/9.md","migration_url":"https://registry.npmjs.org/%40react-native-community%2Fnetinfo"},{"major":"10","status":"eol","released_at":"2023-11-01","snapshot_path":"knowledge/versions/tech-react-native-community-netinfo/10.md","migration_url":"https://registry.npmjs.org/%40react-native-community%2Fnetinfo"},{"major":"11","status":"unknown","released_at":"2023-11-04"},{"major":"12","status":"current","released_at":"2026-02-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Network connectivity information for React Native apps."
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
    conditions: "@react-native-community/netinfo is used from TypeScript React Native code."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the @react-native-community/netinfo repository states MIT terms.", source_url: "https://github.com/react-native-netinfo/react-native-netinfo/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official @react-native-community/netinfo repository README describes @react-native-community/netinfo and its usage.", source_url: "https://github.com/react-native-netinfo/react-native-netinfo/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json manifest in the @react-native-community/netinfo repository declares the @react-native-community/netinfo package.", source_url: "https://github.com/react-native-netinfo/react-native-netinfo/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official react-native-netinfo/react-native-netinfo releases page lists published @react-native-community/netinfo releases."
    source_url: "https://github.com/react-native-netinfo/react-native-netinfo/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json manifest in the @react-native-community/netinfo repository declares the @react-native-community/netinfo package and its dependencies."
    source_url: "https://github.com/react-native-netinfo/react-native-netinfo/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official @react-native-community/netinfo repository README describes @react-native-community/netinfo usage and integration."
    source_url: "https://github.com/react-native-netinfo/react-native-netinfo/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official react-native-netinfo/react-native-netinfo release v12.0.1 confirms @react-native-community/netinfo version 12.0.1 published."
    source_url: "https://github.com/react-native-netinfo/react-native-netinfo/releases/tag/v12.0.1"
    source_tier: "tier1_official_primary"
    version_scope: "12.0.1"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@react-native-community/netinfo"
  install_command: "npm install @react-native-community/netinfo"
  module_formats: ["esm", "cjs"]
maintainer:
  name: mattoakes
  type: unknown
---

# Netinfo

## Overview
Network connectivity information for React Native apps.

## When to use
- You are working on a npm project and need: Network connectivity information for React Native apps.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @react-native-community/netinfo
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
- Latest stable recorded at creation: 12.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @react-native-community/netinfo version 12.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@react-native-community%2fnetinfo | 2026-12-12 |
| `ev-002` | Demand evidence: 5,089,788 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@react-native-community/netinfo | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
