---
schema_version: "2.0.0"
id: "tech:react-native-safe-area-context"
record_revision: 2
kind: "library"
name: "React Native Safe Area Context"
aliases: []
summary: "Safe area insets context provider for React Native screens."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-native-safe-area-context", github_repo: "appandflow/react-native-safe-area-context"}
links:
  official_site: "https://github.com/AppAndFlow/react-native-safe-area-context#readme"
  documentation: https://rnsac.appandflow.com/
  repository: "https://github.com/appandflow/react-native-safe-area-context"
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
  note: "Listed on the npm registry at version 5.11.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.11.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2019-08-16"},{"major":"1","status":"eol","released_at":"2020-05-09","snapshot_path":"knowledge/versions/tech-react-native-safe-area-context/1.md","migration_url":"https://registry.npmjs.org/react-native-safe-area-context"},{"major":"2","status":"eol","released_at":"2020-05-22","snapshot_path":"knowledge/versions/tech-react-native-safe-area-context/2.md","migration_url":"https://registry.npmjs.org/react-native-safe-area-context"},{"major":"3","status":"eol","released_at":"2020-05-28","snapshot_path":"knowledge/versions/tech-react-native-safe-area-context/3.md","migration_url":"https://registry.npmjs.org/react-native-safe-area-context"},{"major":"4","status":"unknown","released_at":"2022-02-18"},{"major":"5","status":"current","released_at":"2024-12-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Safe area insets context provider for React Native screens."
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
    evidence_ids: ["ev-006"]
  - target_id: tech:react-native
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists react-native-safe-area-context version 5.11.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/react-native-safe-area-context", "source_tier": "tier2_registry_advisory", "version_scope": "5.11.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 18,086,243 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/react-native-safe-area-context", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms react-native-safe-area-context module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/react-native-safe-area-context","source_tier":"tier2_registry_advisory","version_scope":"5.11.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-native-safe-area-context: maintainer.name, maintainer.type (source: https://registry.npmjs.org/react-native-safe-area-context).'
    source_url: https://registry.npmjs.org/react-native-safe-area-context
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:react-native-safe-area-context: links.documentation (source: https://github.com/appandflow/react-native-safe-area-context).'
    source_url: https://github.com/appandflow/react-native-safe-area-context
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:react for tech:react-native-safe-area-context: npm registry peerDependencies of react-native-safe-area-context@5.11.1: react@* (source: https://registry.npmjs.org/react-native-safe-area-context).'
    source_url: https://registry.npmjs.org/react-native-safe-area-context
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:react-native for tech:react-native-safe-area-context: npm registry peerDependencies of react-native-safe-area-context@5.11.1: react-native@* (source: https://registry.npmjs.org/react-native-safe-area-context).'
    source_url: https://registry.npmjs.org/react-native-safe-area-context
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/react-native-safe-area-context). npm time: major 0 last published 2020-02-13; major 4 first published 2022-02-18; zero publishes since || npm tim…'
    source_url: https://registry.npmjs.org/react-native-safe-area-context
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-native-safe-area-context"
  install_command: "npm install react-native-safe-area-context"
  module_formats: ["esm", "cjs"]
maintainer:
  name: janicduplessis
  type: unknown
---

# React Native Safe Area Context

## Overview
Safe area insets context provider for React Native screens.

## When to use
- You are working on a npm project and need: Safe area insets context provider for React Native screens.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-native-safe-area-context
```

## Configuration and usage
See the upstream documentation at https://github.com/AppAndFlow/react-native-safe-area-context#readme; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.11.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-native-safe-area-context version 5.11.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-native-safe-area-context | 2026-12-12 |
| `ev-002` | Demand evidence: 18,086,243 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-native-safe-area-context | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
