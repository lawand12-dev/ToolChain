---
schema_version: "2.0.0"
id: "tech:react-navigation-stack"
record_revision: 1
kind: "framework"
name: "React Navigation Stack"
aliases: []
summary: The React Navigation Stack Navigator provides a way for your app to transition between screens where each new screen is placed on top of a stack.
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@react-navigation/stack", github_repo: "react-navigation/react-navigation"}
links:
  official_site: "https://reactnavigation.org/docs/stack-navigator/"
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
  note: "Listed on the npm registry at version 7.12.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "7.12.3", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Stack navigator for React Navigation."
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
  - target_id: tech:react-native-gesture-handler
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:react-native-safe-area-context
    relation: requires
    status: verified
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @react-navigation/stack version 7.12.3 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@react-navigation%2fstack", "source_tier": "tier2_registry_advisory", "version_scope": "7.12.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,161,300 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@react-navigation/stack", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:react-navigation-stack: links.repository (source: https://github.com/react-navigation/react-navigation).'
    source_url: https://github.com/react-navigation/react-navigation
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:react for tech:react-navigation-stack: npm registry peerDependencies of @react-navigation/stack@7.12.3: react@>= 18.2.0 (source: https://registry.npmjs.org/%40react-navigation%2Fstack).'
    source_url: https://registry.npmjs.org/%40react-navigation%2Fstack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:react-native for tech:react-navigation-stack: npm registry peerDependencies of @react-navigation/stack@7.12.3: react-native@* (source: https://registry.npmjs.org/%40react-navigation%2Fstack).'
    source_url: https://registry.npmjs.org/%40react-navigation%2Fstack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:react-native-screens for tech:react-navigation-stack: npm registry peerDependencies of @react-navigation/stack@7.12.3: react-native-screens@>= 4.0.0 (source:…'
    source_url: https://registry.npmjs.org/%40react-navigation%2Fstack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:react-navigation-native for tech:react-navigation-stack: npm registry peerDependencies of @react-navigation/stack@7.12.3: @react-navigation/native@^7.5.3 (source:…'
    source_url: https://registry.npmjs.org/%40react-navigation%2Fstack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:react-native-gesture-handler for tech:react-navigation-stack: npm registry peerDependencies of @react-navigation/stack@7.12.3: react-native-gesture-handler@>= 2.0.0 (source:…'
    source_url: https://registry.npmjs.org/%40react-navigation%2Fstack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:react-native-safe-area-context for tech:react-navigation-stack: npm registry peerDependencies of @react-navigation/stack@7.12.3: react-native-safe-area-context@>= 4.0.0 (source:…'
    source_url: https://registry.npmjs.org/%40react-navigation%2Fstack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/react-navigation/react-navigation). README for react-navigation/react-navigation describes “Stack navigator for React Navigation.”; model/capabilities taken from R…'
    source_url: https://github.com/react-navigation/react-navigation
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-011
    claim: 'Staging draft evidence: summary enriched from official page (source: https://reactnavigation.org/docs/stack-navigator/). Official docs: ''Stack Navigator provides a way for your app to transition between screens where each new screen is placed on top of a st…'
    source_url: https://reactnavigation.org/docs/stack-navigator/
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
  rendering_or_execution_model: JavaScript stack navigator for React Navigation
  install_command: npm install @react-navigation/stack
  routing_model: stack_navigation
  deployment_targets:
    - ios
    - android
  built_in_capabilities:
    - stack_navigation
    - react_navigation
  starter_cli: null
---

# React Navigation Stack

## Overview
Stack navigator for React Navigation.

## When to use
- You are working on a npm project and need: Stack navigator for React Navigation.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @react-navigation/stack
```

## Configuration and usage
See the upstream documentation at https://reactnavigation.org/docs/stack-navigator/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 7.12.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @react-navigation/stack version 7.12.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@react-navigation%2fstack | 2026-12-12 |
| `ev-002` | Demand evidence: 1,161,300 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@react-navigation/stack | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
