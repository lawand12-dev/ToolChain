---
schema_version: "2.0.0"
id: "tech:react-native-permissions"
record_revision: 3
kind: "library"
name: "React Native Permissions"
aliases: []
summary: "Permission checking and requesting for React Native platform APIs."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-native-permissions", github_repo: "zoontek/react-native-permissions"}
links:
  official_site: null
  documentation: "https://github.com/zoontek/react-native-permissions/blob/HEAD/README.md"
  repository: "https://github.com/zoontek/react-native-permissions"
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
  note: "Listed on the npm registry at version 5.7.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.7.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-03-24"},{"major":"1","status":"eol","released_at":"2017-07-03","snapshot_path":"knowledge/versions/tech-react-native-permissions/1.md","migration_url":"https://registry.npmjs.org/react-native-permissions"},{"major":"2","status":"eol","released_at":"2019-09-28","snapshot_path":"knowledge/versions/tech-react-native-permissions/2.md","migration_url":"https://registry.npmjs.org/react-native-permissions"},{"major":"3","status":"unknown","released_at":"2020-11-28"},{"major":"4","status":"unknown","released_at":"2023-12-05"},{"major":"5","status":"current","released_at":"2024-10-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Permission checking and requesting for React Native platform APIs."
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
    conditions: "react-native-permissions is used from TypeScript React Native code."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the react-native-permissions repository states MIT terms.", source_url: "https://github.com/zoontek/react-native-permissions/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official react-native-permissions repository README describes react-native-permissions and its usage.", source_url: "https://github.com/zoontek/react-native-permissions/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json manifest in the react-native-permissions repository declares the react-native-permissions package.", source_url: "https://github.com/zoontek/react-native-permissions/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official zoontek/react-native-permissions releases page lists published react-native-permissions releases."
    source_url: "https://github.com/zoontek/react-native-permissions/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json manifest in the react-native-permissions repository declares the react-native-permissions package and its dependencies."
    source_url: "https://github.com/zoontek/react-native-permissions/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official react-native-permissions repository README describes react-native-permissions usage and integration."
    source_url: "https://github.com/zoontek/react-native-permissions/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official zoontek/react-native-permissions release 5.7.1 confirms react-native-permissions version 5.7.1 published."
    source_url: "https://github.com/zoontek/react-native-permissions/releases/tag/5.7.1"
    source_tier: "tier1_official_primary"
    version_scope: "5.7.1"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-native-permissions"
  install_command: "npm install react-native-permissions"
  module_formats: ["esm", "cjs"]
maintainer:
  name: zoontek
  type: unknown
---

# React Native Permissions

## Overview
Permission checking and requesting for React Native platform APIs.

## When to use
- You are working on a npm project and need: Permission checking and requesting for React Native platform APIs.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-native-permissions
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
- Latest stable recorded at creation: 5.7.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-native-permissions version 5.7.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-native-permissions | 2026-12-12 |
| `ev-002` | Demand evidence: 1,143,467 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-native-permissions | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
