---
schema_version: "2.0.0"
id: "tech:react-native-paper"
record_revision: 1
kind: "framework"
name: "React Native Paper"
aliases: []
summary: "Material Design component library for React Native."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-native-paper", github_repo: "callstack/react-native-paper"}
links:
  official_site: "https://callstack.github.io/react-native-paper"
  documentation: https://reactnativepaper.com
  repository: "https://github.com/callstack/react-native-paper"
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
  note: "Listed on the npm registry at version 5.15.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.15.5","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2018-09-06"},{"major":"3","status":"eol","released_at":"2019-10-22","snapshot_path":"knowledge/versions/tech-react-native-paper/3.md","migration_url":"https://registry.npmjs.org/react-native-paper"},{"major":"4","status":"unknown","released_at":"2020-07-16"},{"major":"5","status":"current","released_at":"2022-12-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Material Design component library for React Native."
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
  - target_id: tech:react-native-safe-area-context
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists react-native-paper version 5.15.5 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/react-native-paper", "source_tier": "tier2_registry_advisory", "version_scope": "5.15.5", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 644,543 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/react-native-paper", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:react-native-paper: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/callstack/react-native-paper).'
    source_url: https://github.com/callstack/react-native-paper
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-native-paper: versions.tracked_majors (source: https://github.com/callstack/react-native-paper/releases).'
    source_url: https://github.com/callstack/react-native-paper/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:react for tech:react-native-paper: npm registry peerDependencies of react-native-paper@5.15.5: react@* (source: https://registry.npmjs.org/react-native-paper).'
    source_url: https://registry.npmjs.org/react-native-paper
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:react-native for tech:react-native-paper: npm registry peerDependencies of react-native-paper@5.15.5: react-native@* (source: https://registry.npmjs.org/react-native-paper).'
    source_url: https://registry.npmjs.org/react-native-paper
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:react-native-safe-area-context for tech:react-native-paper: npm registry peerDependencies of react-native-paper@5.15.5: react-native-safe-area-context@* (source: https://registry.npmjs.org/react-native-paper).'
    source_url: https://registry.npmjs.org/react-native-paper
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/callstack/react-native-paper). README for callstack/react-native-paper describes “Material Design component library for React Native.”; model/capabilities taken fr…'
    source_url: https://github.com/callstack/react-native-paper
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/react-native-paper). npm time: major 2 last published 2019-06-03; major 5 first published 2022-06-14; zero publishes since || npm time: major 3 l…'
    source_url: https://registry.npmjs.org/react-native-paper
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: callstack
  type: company
  url: https://github.com/callstack
spec:
  domain: mobile_material_ui_framework
  primary_languages:
    - TypeScript
  rendering_or_execution_model: Material Design component library for React Native apps on Android and iOS
  install_command: npm install react-native-paper
  routing_model: null
  deployment_targets:
    - ios
    - android
  built_in_capabilities:
    - material_design
    - ui_components
    - theming
  starter_cli: null
---

# React Native Paper

## Overview
Material Design component library for React Native.

## When to use
- You are working on a npm project and need: Material Design component library for React Native.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-native-paper
```

## Configuration and usage
See the upstream documentation at https://callstack.github.io/react-native-paper; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.15.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-native-paper version 5.15.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-native-paper | 2026-12-12 |
| `ev-002` | Demand evidence: 644,543 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-native-paper | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
