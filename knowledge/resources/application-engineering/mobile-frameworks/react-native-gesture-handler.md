---
schema_version: "2.0.0"
id: "tech:react-native-gesture-handler"
record_revision: 2
kind: "library"
name: "React Native Gesture Handler"
aliases: []
summary: "Gesture handling system for React Native touch interactions."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-native-gesture-handler", github_repo: "software-mansion/react-native-gesture-handler"}
links:
  official_site: "https://docs.swmansion.com/react-native-gesture-handler/"
  documentation: null
  repository: "https://github.com/software-mansion/react-native-gesture-handler"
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
  note: "Listed on the npm registry at version 3.5.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.5.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-10-27"},{"major":"1","status":"eol","released_at":"2018-05-17","snapshot_path":"knowledge/versions/tech-react-native-gesture-handler/1.md","migration_url":"https://registry.npmjs.org/react-native-gesture-handler"},{"major":"2","status":"unknown","released_at":"2021-12-01"},{"major":"3","status":"current","released_at":"2026-05-28"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Gesture handling system for React Native touch interactions."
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
  - {"id": "ev-001", "claim": "npm registry lists react-native-gesture-handler version 3.5.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/react-native-gesture-handler", "source_tier": "tier2_registry_advisory", "version_scope": "3.5.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 15,695,088 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/react-native-gesture-handler", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms react-native-gesture-handler module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/react-native-gesture-handler","source_tier":"tier2_registry_advisory","version_scope":"3.5.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-native-gesture-handler: maintainer.name, maintainer.type (source: https://registry.npmjs.org/react-native-gesture-handler).'
    source_url: https://registry.npmjs.org/react-native-gesture-handler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:react for tech:react-native-gesture-handler: npm registry peerDependencies of react-native-gesture-handler@3.5.1: react@* (source: https://registry.npmjs.org/react-native-gesture-handler).'
    source_url: https://registry.npmjs.org/react-native-gesture-handler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:react-native for tech:react-native-gesture-handler: npm registry peerDependencies of react-native-gesture-handler@3.5.1: react-native@* (source: https://registry.npmjs.org/react-native-gesture-handler).'
    source_url: https://registry.npmjs.org/react-native-gesture-handler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/react-native-gesture-handler). npm time: major 0 last published 2017-06-27; major 2 first published 2021-12-01; zero publishes since || npm time:…'
    source_url: https://registry.npmjs.org/react-native-gesture-handler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-native-gesture-handler"
  install_command: "npm install react-native-gesture-handler"
  module_formats: ["esm", "cjs"]
maintainer:
  name: m-bert
  type: unknown
---

# React Native Gesture Handler

## Overview
Gesture handling system for React Native touch interactions.

## When to use
- You are working on a npm project and need: Gesture handling system for React Native touch interactions.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-native-gesture-handler
```

## Configuration and usage
See the upstream documentation at https://docs.swmansion.com/react-native-gesture-handler/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.5.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-native-gesture-handler version 3.5.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-native-gesture-handler | 2026-12-12 |
| `ev-002` | Demand evidence: 15,695,088 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-native-gesture-handler | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
