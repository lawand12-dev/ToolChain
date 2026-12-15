---
schema_version: "2.0.0"
id: "tech:react-navigation-native-stack"
record_revision: 2
kind: "framework"
name: "React Navigation Native Stack"
aliases: []
summary: "Native stack navigator for React Navigation using platform primitives."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@react-navigation/native-stack", github_repo: "react-navigation/react-navigation"}
links:
  official_site: "https://github.com/software-mansion/react-native-screens#readme"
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
  note: "Listed on the npm registry at version 7.21.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "7.21.2", lts: null, tracked_majors: [{major: "7", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Native stack navigator for React Navigation using platform primitives."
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
  - target_id: tech:react-navigation-native
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:react-native-safe-area-context
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official react-navigation release @react-navigation/native-stack@7.21.2 confirms @react-navigation/native-stack version 7.21.2.", source_url: "https://github.com/react-navigation/react-navigation/releases/tag/%40react-navigation%2Fnative-stack%407.21.2", source_tier: "tier1_official_primary", version_scope: "7.21.2", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official React Navigation documentation describes the native stack navigator using platform primitives.", source_url: "https://reactnavigation.org/docs/native-stack-navigator/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official react-navigation/react-navigation repository is the monorepo containing the @react-navigation/native-stack package."
    source_url: "https://github.com/react-navigation/react-navigation"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official @react-navigation/native-stack package.json at 7.21.2 lists react in peerDependencies."
    source_url: "https://raw.githubusercontent.com/react-navigation/react-navigation/%40react-navigation%2Fnative-stack%407.21.2/packages/native-stack/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.21.2"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official @react-navigation/native-stack package.json at 7.21.2 lists react-native in peerDependencies."
    source_url: "https://raw.githubusercontent.com/react-navigation/react-navigation/%40react-navigation%2Fnative-stack%407.21.2/packages/native-stack/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.21.2"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official @react-navigation/native-stack package.json at 7.21.2 lists react-native-screens in peerDependencies."
    source_url: "https://raw.githubusercontent.com/react-navigation/react-navigation/%40react-navigation%2Fnative-stack%407.21.2/packages/native-stack/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.21.2"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official @react-navigation/native-stack package.json at 7.21.2 lists @react-navigation/native in peerDependencies."
    source_url: "https://raw.githubusercontent.com/react-navigation/react-navigation/%40react-navigation%2Fnative-stack%407.21.2/packages/native-stack/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.21.2"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official @react-navigation/native-stack package.json at 7.21.2 lists react-native-safe-area-context in peerDependencies."
    source_url: "https://raw.githubusercontent.com/react-navigation/react-navigation/%40react-navigation%2Fnative-stack%407.21.2/packages/native-stack/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.21.2"
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/react-navigation/react-navigation). README for react-navigation/react-navigation describes “Native stack navigator for React Navigation using platform primitives.”…'
    source_url: https://github.com/react-navigation/react-navigation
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
  rendering_or_execution_model: Native stack navigator using platform stack primitives for React Navigation
  install_command: npm install @react-navigation/native-stack
  routing_model: native_stack_navigation
  deployment_targets:
    - ios
    - android
  built_in_capabilities:
    - stack_navigation
    - native_performance
    - react_navigation
  starter_cli: null
---

# React Navigation Native Stack

## Overview
Native stack navigator for React Navigation using platform primitives.

## When to use
- You are working on a npm project and need: Native stack navigator for React Navigation using platform primitives.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @react-navigation/native-stack
```

## Configuration and usage
See the upstream documentation at https://github.com/software-mansion/react-native-screens#readme; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 7.21.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @react-navigation/native-stack version 7.21.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@react-navigation%2fnative-stack | 2026-12-12 |
| `ev-002` | Demand evidence: 5,536,426 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@react-navigation/native-stack | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
