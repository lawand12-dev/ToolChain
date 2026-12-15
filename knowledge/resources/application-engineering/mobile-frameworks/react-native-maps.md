---
schema_version: "2.0.0"
id: "tech:react-native-maps"
record_revision: 2
kind: "framework"
name: "React Native Maps"
aliases: []
summary: "Map component for React Native using Google Maps or Apple Maps."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-native-maps", github_repo: "react-native-maps/react-native-maps"}
links:
  official_site: null
  documentation: "https://github.com/react-native-maps/react-native-maps/blob/HEAD/README.md"
  repository: "https://github.com/react-native-maps/react-native-maps"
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
  note: "Listed on the npm registry at version 1.29.11 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.29.11", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2023-04-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Map component for React Native using Google Maps or Apple Maps."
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
  - target_id: "tech:expo"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "react-native-maps provides the map view component used in Expo React Native applications."
    status: "conditional"
    evidence_ids: ["ev-007"]
  - target_id: tech:react-native
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official react-native-maps/react-native-maps LICENSE contains the license text for react-native-maps.", source_url: "https://raw.githubusercontent.com/react-native-maps/react-native-maps/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official react-native-maps/react-native-maps release v1.29.11 confirms latest stable react-native-maps version 1.29.11.", source_url: "https://github.com/react-native-maps/react-native-maps/releases/tag/v1.29.11", source_tier: "tier1_official_primary", version_scope: "1.29.11", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official react-native-maps/react-native-maps repository hosts the react-native-maps source code."
    source_url: "https://github.com/react-native-maps/react-native-maps"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official react-native-maps/react-native-maps release v1.29.11 is a 1.x release of react-native-maps used for tracked majors."
    source_url: "https://github.com/react-native-maps/react-native-maps/releases/tag/v1.29.11"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official react-native-maps/react-native-maps package.json declares a peer dependency on react for react-native-maps."
    source_url: "https://raw.githubusercontent.com/react-native-maps/react-native-maps/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official react-native-maps/react-native-maps package.json declares a peer dependency on react-native for react-native-maps."
    source_url: "https://raw.githubusercontent.com/react-native-maps/react-native-maps/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/react-native-maps/react-native-maps). README for react-native-maps/react-native-maps describes “Map component for React Native using Google Maps or Apple Maps.”; m…'
    source_url: https://github.com/react-native-maps/react-native-maps
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: react-native-maps
  type: company
  url: https://github.com/react-native-maps
spec:
  domain: mobile_maps_component
  primary_languages:
    - TypeScript
  rendering_or_execution_model: React Native map component using Google Maps on Android and Apple Maps/Google Maps on iOS
  install_command: npm install react-native-maps
  routing_model: null
  deployment_targets:
    - ios
    - android
  built_in_capabilities:
    - maps
    - ios_android
    - markers
  starter_cli: null
---

# React Native Maps

## Overview
Map component for React Native using Google Maps or Apple Maps.

## When to use
- You are working on a npm project and need: Map component for React Native using Google Maps or Apple Maps.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-native-maps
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
- Latest stable recorded at creation: 1.29.11 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-native-maps version 1.29.11 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-native-maps | 2026-12-12 |
| `ev-002` | Demand evidence: 2,041,903 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-native-maps | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
