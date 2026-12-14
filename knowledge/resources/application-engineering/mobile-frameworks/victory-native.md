---
schema_version: "2.0.0"
id: "tech:victory-native"
record_revision: 2
kind: "library"
name: "Victory Native"
aliases: []
summary: "Victory charting components for React Native."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "victory-native", github_repo: "FormidableLabs/victory-native-xl"}
links:
  official_site: "https://commerce.nearform.com/open-source/victory-native"
  documentation: null
  repository: "https://github.com/FormidableLabs/victory-native-xl"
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
  note: "Listed on the npm registry at version 44.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"44.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-07-28"},{"major":"30","status":"eol","released_at":"2018-07-23","snapshot_path":"knowledge/versions/tech-victory-native/30.md","migration_url":"https://registry.npmjs.org/victory-native"},{"major":"31","status":"eol","released_at":"2018-11-11","snapshot_path":"knowledge/versions/tech-victory-native/31.md","migration_url":"https://registry.npmjs.org/victory-native"},{"major":"32","status":"eol","released_at":"2019-03-15","snapshot_path":"knowledge/versions/tech-victory-native/32.md","migration_url":"https://registry.npmjs.org/victory-native"},{"major":"33","status":"eol","released_at":"2019-08-22","snapshot_path":"knowledge/versions/tech-victory-native/33.md","migration_url":"https://registry.npmjs.org/victory-native"},{"major":"34","status":"eol","released_at":"2019-12-24","snapshot_path":"knowledge/versions/tech-victory-native/34.md","migration_url":"https://registry.npmjs.org/victory-native"},{"major":"35","status":"eol","released_at":"2020-06-28","snapshot_path":"knowledge/versions/tech-victory-native/35.md","migration_url":"https://registry.npmjs.org/victory-native"},{"major":"36","status":"unknown","released_at":"2021-11-03"},{"major":"37","status":"unknown","released_at":"2024-03-18"},{"major":"40","status":"unknown","released_at":"2023-10-02"},{"major":"41","status":"unknown","released_at":"2024-06-03"},{"major":"42","status":"unknown","released_at":"2026-08-25"},{"major":"43","status":"unknown","released_at":"2026-10-20"},{"major":"44","status":"current","released_at":"2026-12-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Victory charting components for React Native."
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
  - target_id: tech:react-native-worklets
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:react-native-reanimated
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:react-native-gesture-handler
    relation: requires
    status: verified
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists victory-native version 44.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/victory-native", "source_tier": "tier2_registry_advisory", "version_scope": "44.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 737,570 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/victory-native", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms victory-native module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/victory-native","source_tier":"tier2_registry_advisory","version_scope":"44.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:victory-native: maintainer.name, maintainer.type (source: https://registry.npmjs.org/victory-native).'
    source_url: https://registry.npmjs.org/victory-native
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:react for tech:victory-native: npm registry peerDependencies of victory-native@44.0.0: react@>=19.0 (source: https://registry.npmjs.org/victory-native).'
    source_url: https://registry.npmjs.org/victory-native
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:react-native for tech:victory-native: npm registry peerDependencies of victory-native@44.0.0: react-native@>=0.79 (source: https://registry.npmjs.org/victory-native).'
    source_url: https://registry.npmjs.org/victory-native
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:react-native-worklets for tech:victory-native: npm registry peerDependencies of victory-native@44.0.0: react-native-worklets@>=0.7.0 (source: https://registry.npmjs.org/victory-native).'
    source_url: https://registry.npmjs.org/victory-native
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:react-native-reanimated for tech:victory-native: npm registry peerDependencies of victory-native@44.0.0: react-native-reanimated@>=4.1.7 <5.0.0 (source: https://registry.npmjs.org/victory-native).'
    source_url: https://registry.npmjs.org/victory-native
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:react-native-gesture-handler for tech:victory-native: npm registry peerDependencies of victory-native@44.0.0: react-native-gesture-handler@>=2.0.0 <4.0.0 (source: https://registry.npmjs.org/victory-native).'
    source_url: https://registry.npmjs.org/victory-native
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/victory-native). npm time: major 0 last published 2018-06-23; major 33 first published 2019-08-22; zero publishes since || npm time: major 30 las…'
    source_url: https://registry.npmjs.org/victory-native
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "victory-native"
  install_command: "npm install victory-native"
  module_formats: ["esm", "cjs"]
maintainer:
  name: sarmeyer
  type: unknown
---

# Victory Native

## Overview
Victory charting components for React Native.

## When to use
- You are working on a npm project and need: Victory charting components for React Native.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install victory-native
```

## Configuration and usage
See the upstream documentation at https://commerce.nearform.com/open-source/victory-native; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 44.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists victory-native version 44.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/victory-native | 2026-12-12 |
| `ev-002` | Demand evidence: 737,570 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/victory-native | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
