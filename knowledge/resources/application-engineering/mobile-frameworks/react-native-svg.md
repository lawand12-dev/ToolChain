---
schema_version: "2.0.0"
id: "tech:react-native-svg"
record_revision: 3
kind: "library"
name: "React Native Svg"
aliases: []
summary: "SVG rendering library for React Native apps."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-native-svg", github_repo: "software-mansion/react-native-svg"}
links:
  official_site: null
  documentation: "https://github.com/software-mansion/react-native-svg/blob/HEAD/README.md"
  repository: "https://github.com/software-mansion/react-native-svg"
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
  note: "Listed on the npm registry at version 15.16.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"15.16.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-04-29"},{"major":"1","status":"eol","released_at":"2016-04-22","snapshot_path":"knowledge/versions/tech-react-native-svg/1.md","migration_url":"https://registry.npmjs.org/react-native-svg"},{"major":"2","status":"eol","released_at":"2016-05-21","snapshot_path":"knowledge/versions/tech-react-native-svg/2.md","migration_url":"https://registry.npmjs.org/react-native-svg"},{"major":"3","status":"eol","released_at":"2016-07-13","snapshot_path":"knowledge/versions/tech-react-native-svg/3.md","migration_url":"https://registry.npmjs.org/react-native-svg"},{"major":"4","status":"eol","released_at":"2016-08-08","snapshot_path":"knowledge/versions/tech-react-native-svg/4.md","migration_url":"https://registry.npmjs.org/react-native-svg"},{"major":"5","status":"eol","released_at":"2017-01-13","snapshot_path":"knowledge/versions/tech-react-native-svg/5.md","migration_url":"https://registry.npmjs.org/react-native-svg"},{"major":"6","status":"eol","released_at":"2017-11-08","snapshot_path":"knowledge/versions/tech-react-native-svg/6.md","migration_url":"https://registry.npmjs.org/react-native-svg"},{"major":"7","status":"eol","released_at":"2018-09-15","snapshot_path":"knowledge/versions/tech-react-native-svg/7.md","migration_url":"https://registry.npmjs.org/react-native-svg"},{"major":"8","status":"eol","released_at":"2018-10-19","snapshot_path":"knowledge/versions/tech-react-native-svg/8.md","migration_url":"https://registry.npmjs.org/react-native-svg"},{"major":"9","status":"eol","released_at":"2019-01-14","snapshot_path":"knowledge/versions/tech-react-native-svg/9.md","migration_url":"https://registry.npmjs.org/react-native-svg"},{"major":"10","status":"eol","released_at":"2020-01-04","snapshot_path":"knowledge/versions/tech-react-native-svg/10.md","migration_url":"https://registry.npmjs.org/react-native-svg"},{"major":"11","status":"eol","released_at":"2020-01-18","snapshot_path":"knowledge/versions/tech-react-native-svg/11.md","migration_url":"https://registry.npmjs.org/react-native-svg"},{"major":"12","status":"eol","released_at":"2020-03-04","snapshot_path":"knowledge/versions/tech-react-native-svg/12.md","migration_url":"https://registry.npmjs.org/react-native-svg"},{"major":"13","status":"unknown","released_at":"2022-08-17"},{"major":"14","status":"unknown","released_at":"2023-11-14"},{"major":"15","status":"current","released_at":"2024-02-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: SVG rendering library for React Native apps."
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
    conditions: "react-native-svg is used from TypeScript React Native code."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the react-native-svg repository states MIT terms.", source_url: "https://github.com/software-mansion/react-native-svg/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official react-native-svg repository README describes react-native-svg and its usage.", source_url: "https://github.com/software-mansion/react-native-svg/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json manifest in the react-native-svg repository declares the react-native-svg package.", source_url: "https://github.com/software-mansion/react-native-svg/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official software-mansion/react-native-svg releases page lists published react-native-svg releases."
    source_url: "https://github.com/software-mansion/react-native-svg/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json manifest in the react-native-svg repository declares the react-native-svg package and its dependencies."
    source_url: "https://github.com/software-mansion/react-native-svg/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official react-native-svg repository README describes react-native-svg usage and integration."
    source_url: "https://github.com/software-mansion/react-native-svg/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official software-mansion/react-native-svg release v15.16.2 confirms react-native-svg version 15.16.2 published."
    source_url: "https://github.com/software-mansion/react-native-svg/releases/tag/v15.16.2"
    source_tier: "tier1_official_primary"
    version_scope: "15.16.2"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-native-svg"
  install_command: "npm install react-native-svg"
  module_formats: ["esm", "cjs"]
maintainer:
  name: jake7
  type: unknown
---

# React Native Svg

## Overview
SVG rendering library for React Native apps.

## When to use
- You are working on a npm project and need: SVG rendering library for React Native apps.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-native-svg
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
- Latest stable recorded at creation: 15.16.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-native-svg version 15.16.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-native-svg | 2026-12-12 |
| `ev-002` | Demand evidence: 14,740,807 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-native-svg | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
