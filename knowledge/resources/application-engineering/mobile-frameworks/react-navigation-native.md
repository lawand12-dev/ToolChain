---
schema_version: "2.0.0"
id: "tech:react-navigation-native"
record_revision: 1
kind: "framework"
name: "React Navigation"
aliases: []
summary: "Navigation core for React Navigation in React Native apps."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@react-navigation/native", github_repo: "react-navigation/react-navigation"}
links:
  official_site: "https://reactnavigation.org"
  documentation: null
  repository: "https://github.com/react-navigation/react-navigation"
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
  note: "Listed on the npm registry at version 7.5.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "7.5.3", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Navigation core for React Navigation in React Native apps."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:escape-string-regexp
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:fast-deep-equal
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:nanoid
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @react-navigation/native version 7.5.3 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@react-navigation%2fnative", "source_tier": "tier2_registry_advisory", "version_scope": "7.5.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 7,513,836 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@react-navigation/native", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:react-navigation-native: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/react-navigation/react-navigation).'
    source_url: https://github.com/react-navigation/react-navigation
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:escape-string-regexp for tech:react-navigation-native: npm registry dependencies of @react-navigation/native: escape-string-regexp^4.0.0 (source: https://registry.npmjs.org/%40react-navigation%2Fnative).'
    source_url: https://registry.npmjs.org/%40react-navigation%2Fnative
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:fast-deep-equal for tech:react-navigation-native: npm registry dependencies of @react-navigation/native@7.5.3: fast-deep-equal ^3.1.3 (source: https://registry.npmjs.org/%40react-navigation%2Fnative).'
    source_url: https://registry.npmjs.org/%40react-navigation%2Fnative
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:nanoid for tech:react-navigation-native: npm registry dependencies of @react-navigation/native@7.5.3: nanoid ^3.3.20 (source: https://registry.npmjs.org/%40react-navigation%2Fnative).'
    source_url: https://registry.npmjs.org/%40react-navigation%2Fnative
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/react-navigation/react-navigation). README for react-navigation/react-navigation describes “Navigation core for React Navigation in React Native apps.”; model/capa…'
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
  rendering_or_execution_model: Navigation core and state management primitives for React Navigation in React Native and web apps
  install_command: npm install @react-navigation/native
  routing_model: navigation_core_state
  deployment_targets:
    - ios
    - android
    - web
  built_in_capabilities:
    - react_navigation
    - navigation_state
  starter_cli: null
---

# React Navigation

## Overview
Navigation core for React Navigation in React Native apps.

## When to use
- You are working on a npm project and need: Navigation core for React Navigation in React Native apps.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @react-navigation/native
```

## Configuration and usage
See the upstream documentation at https://reactnavigation.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 7.5.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @react-navigation/native version 7.5.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@react-navigation%2fnative | 2026-12-12 |
| `ev-002` | Demand evidence: 7,513,836 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@react-navigation/native | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
