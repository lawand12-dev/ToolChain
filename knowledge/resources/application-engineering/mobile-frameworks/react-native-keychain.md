---
schema_version: "2.0.0"
id: "tech:react-native-keychain"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists react-native-keychain version 11.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/react-native-keychain", "source_tier": "tier2_registry_advisory", "version_scope": "11.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 710,079 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/react-native-keychain", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms react-native-keychain module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/react-native-keychain","source_tier":"tier2_registry_advisory","version_scope":"11.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-native-keychain: maintainer.name, maintainer.type (source: https://registry.npmjs.org/react-native-keychain).'
    source_url: https://registry.npmjs.org/react-native-keychain
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:react for tech:react-native-keychain: npm registry peerDependencies of react-native-keychain@11.0.0: react@>=19.1.1 (source: https://registry.npmjs.org/react-native-keychain).'
    source_url: https://registry.npmjs.org/react-native-keychain
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:react-native for tech:react-native-keychain: npm registry peerDependencies of react-native-keychain@11.0.0: react-native@>=0.82.0 (source: https://registry.npmjs.org/react-native-keychain).'
    source_url: https://registry.npmjs.org/react-native-keychain
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/react-native-keychain). npm time: major 0 last published 2016-06-20; major 2 first published 2017-07-05; zero publishes since || npm time: major…'
    source_url: https://registry.npmjs.org/react-native-keychain
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
