---
schema_version: "2.0.0"
id: "tech:react-native-device-info"
record_revision: 2
kind: "library"
name: "React Native Device Info"
aliases: []
summary: "Device information utilities for React Native apps."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-native-device-info", github_repo: "react-native-device-info/react-native-device-info"}
links:
  official_site: null
  documentation: https://react-native-device-info.github.io/react-native-device-info/
  repository: "https://github.com/react-native-device-info/react-native-device-info"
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
  note: "Listed on the npm registry at version 15.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"15.0.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-09-16"},{"major":"1","status":"eol","released_at":"2019-03-14","snapshot_path":"knowledge/versions/tech-react-native-device-info/1.md","migration_url":"https://registry.npmjs.org/react-native-device-info"},{"major":"2","status":"eol","released_at":"2019-05-17","snapshot_path":"knowledge/versions/tech-react-native-device-info/2.md","migration_url":"https://registry.npmjs.org/react-native-device-info"},{"major":"3","status":"eol","released_at":"2019-09-10","snapshot_path":"knowledge/versions/tech-react-native-device-info/3.md","migration_url":"https://registry.npmjs.org/react-native-device-info"},{"major":"4","status":"eol","released_at":"2019-09-19","snapshot_path":"knowledge/versions/tech-react-native-device-info/4.md","migration_url":"https://registry.npmjs.org/react-native-device-info"},{"major":"5","status":"eol","released_at":"2019-10-23","snapshot_path":"knowledge/versions/tech-react-native-device-info/5.md","migration_url":"https://registry.npmjs.org/react-native-device-info"},{"major":"6","status":"eol","released_at":"2020-08-29","snapshot_path":"knowledge/versions/tech-react-native-device-info/6.md","migration_url":"https://registry.npmjs.org/react-native-device-info"},{"major":"7","status":"eol","released_at":"2020-10-20","snapshot_path":"knowledge/versions/tech-react-native-device-info/7.md","migration_url":"https://registry.npmjs.org/react-native-device-info"},{"major":"8","status":"eol","released_at":"2021-01-10","snapshot_path":"knowledge/versions/tech-react-native-device-info/8.md","migration_url":"https://registry.npmjs.org/react-native-device-info"},{"major":"9","status":"eol","released_at":"2022-06-02","snapshot_path":"knowledge/versions/tech-react-native-device-info/9.md","migration_url":"https://registry.npmjs.org/react-native-device-info"},{"major":"10","status":"unknown","released_at":"2022-07-08"},{"major":"11","status":"unknown","released_at":"2024-05-15"},{"major":"12","status":"unknown","released_at":"2024-09-12"},{"major":"13","status":"unknown","released_at":"2024-09-12"},{"major":"14","status":"unknown","released_at":"2024-10-26"},{"major":"15","status":"current","released_at":"2025-11-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Device information utilities for React Native apps."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react-native
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists react-native-device-info version 15.0.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/react-native-device-info", "source_tier": "tier2_registry_advisory", "version_scope": "15.0.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,053,042 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/react-native-device-info", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms react-native-device-info module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/react-native-device-info","source_tier":"tier2_registry_advisory","version_scope":"15.0.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-native-device-info: maintainer.name, maintainer.type (source: https://registry.npmjs.org/react-native-device-info).'
    source_url: https://registry.npmjs.org/react-native-device-info
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:react-native-device-info: links.documentation (source: https://github.com/react-native-device-info/react-native-device-info).'
    source_url: https://github.com/react-native-device-info/react-native-device-info
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:react-native for tech:react-native-device-info: npm registry peerDependencies of react-native-device-info@15.0.2: react-native@* (source: https://registry.npmjs.org/react-native-device-info).'
    source_url: https://registry.npmjs.org/react-native-device-info
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/react-native-device-info). npm time: major 0 last published 2019-03-13; major 6 first published 2020-08-29; zero publishes since || npm time: maj…'
    source_url: https://registry.npmjs.org/react-native-device-info
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-native-device-info"
  install_command: "npm install react-native-device-info"
  module_formats: ["esm", "cjs"]
maintainer:
  name: cpojer
  type: unknown
---

# React Native Device Info

## Overview
Device information utilities for React Native apps.

## When to use
- You are working on a npm project and need: Device information utilities for React Native apps.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-native-device-info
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
- Latest stable recorded at creation: 15.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-native-device-info version 15.0.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-native-device-info | 2026-12-12 |
| `ev-002` | Demand evidence: 2,053,042 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-native-device-info | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
