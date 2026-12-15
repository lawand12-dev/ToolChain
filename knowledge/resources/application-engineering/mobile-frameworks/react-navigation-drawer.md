---
schema_version: "2.0.0"
id: "tech:react-navigation-drawer"
record_revision: 2
kind: "framework"
name: "React Navigation Drawer"
aliases: []
summary: The React Navigation Drawer Navigator renders a navigation drawer on the side of the screen which can be opened and closed via gestures.
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@react-navigation/drawer", github_repo: "react-navigation/react-navigation"}
links:
  official_site: "https://reactnavigation.org/docs/drawer-navigator/"
  documentation: https://reactnavigation.org
  repository: https://github.com/react-navigation/react-navigation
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
  note: "Listed on the npm registry at version 7.14.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "7.14.6", lts: null, tracked_majors: [{major: "7", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Drawer navigator for React Navigation."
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
    evidence_ids: ["ev-004"]
  - target_id: tech:react-native
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:react-native-screens
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:react-native-reanimated
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:react-navigation-native
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:react-native-gesture-handler
    relation: requires
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:react-native-safe-area-context
    relation: requires
    status: verified
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official react-navigation release @react-navigation/drawer@7.14.6 confirms @react-navigation/drawer version 7.14.6.", source_url: "https://github.com/react-navigation/react-navigation/releases/tag/%40react-navigation%2Fdrawer%407.14.6", source_tier: "tier1_official_primary", version_scope: "7.14.6", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official React Navigation documentation describes the drawer navigator for React Navigation side menus.", source_url: "https://reactnavigation.org/docs/drawer-navigator/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official react-navigation/react-navigation repository is the monorepo containing the @react-navigation/drawer package."
    source_url: "https://github.com/react-navigation/react-navigation"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official @react-navigation/drawer package.json at 7.14.6 lists react in peerDependencies."
    source_url: "https://raw.githubusercontent.com/react-navigation/react-navigation/%40react-navigation%2Fdrawer%407.14.6/packages/drawer/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.14.6"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official @react-navigation/drawer package.json at 7.14.6 lists react-native in peerDependencies."
    source_url: "https://raw.githubusercontent.com/react-navigation/react-navigation/%40react-navigation%2Fdrawer%407.14.6/packages/drawer/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.14.6"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official @react-navigation/drawer package.json at 7.14.6 lists react-native-screens in peerDependencies."
    source_url: "https://raw.githubusercontent.com/react-navigation/react-navigation/%40react-navigation%2Fdrawer%407.14.6/packages/drawer/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.14.6"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official @react-navigation/drawer package.json at 7.14.6 lists react-native-reanimated in peerDependencies."
    source_url: "https://raw.githubusercontent.com/react-navigation/react-navigation/%40react-navigation%2Fdrawer%407.14.6/packages/drawer/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.14.6"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official @react-navigation/drawer package.json at 7.14.6 lists @react-navigation/native in peerDependencies."
    source_url: "https://raw.githubusercontent.com/react-navigation/react-navigation/%40react-navigation%2Fdrawer%407.14.6/packages/drawer/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.14.6"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official @react-navigation/drawer package.json at 7.14.6 lists react-native-gesture-handler in peerDependencies."
    source_url: "https://raw.githubusercontent.com/react-navigation/react-navigation/%40react-navigation%2Fdrawer%407.14.6/packages/drawer/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.14.6"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official @react-navigation/drawer package.json at 7.14.6 lists react-native-safe-area-context in peerDependencies."
    source_url: "https://raw.githubusercontent.com/react-navigation/react-navigation/%40react-navigation%2Fdrawer%407.14.6/packages/drawer/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.14.6"
    observed_at: "2026-12-15"
  - id: ev-011
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/react-navigation/react-navigation). README for react-navigation/react-navigation describes “Drawer navigator for React Navigation.”; model/capabilities taken from…'
    source_url: https://github.com/react-navigation/react-navigation
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-012
    claim: 'Staging draft evidence: summary enriched from official page (source: https://reactnavigation.org/docs/drawer-navigator/). Official docs: ''Drawer Navigator renders a navigation drawer on the side of the screen which can be opened and closed via gestures.'''
    source_url: https://reactnavigation.org/docs/drawer-navigator/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: react-navigation
  type: company
  url: https://github.com/react-navigation
spec:
  domain: mobile_navigation
  primary_languages:
    - TypeScript
  rendering_or_execution_model: Drawer navigator component for React Navigation in React Native apps
  install_command: npm install @react-navigation/drawer
  routing_model: drawer_navigation
  deployment_targets:
    - ios
    - android
  built_in_capabilities:
    - drawer_navigation
    - react_navigation
  starter_cli: null
---

# React Navigation Drawer

## Overview
Drawer navigator for React Navigation.

## When to use
- You are working on a npm project and need: Drawer navigator for React Navigation.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @react-navigation/drawer
```

## Configuration and usage
See the upstream documentation at https://reactnavigation.org/docs/drawer-navigator/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 7.14.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @react-navigation/drawer version 7.14.6 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@react-navigation%2fdrawer | 2026-12-12 |
| `ev-002` | Demand evidence: 680,304 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@react-navigation/drawer | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
