---
schema_version: "2.0.0"
id: "tech:react-native-maps"
record_revision: 1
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - target_id: tech:react-native
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists react-native-maps version 1.29.11 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/react-native-maps", "source_tier": "tier2_registry_advisory", "version_scope": "1.29.11", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,041,903 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/react-native-maps", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:react-native-maps: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/react-native-maps/react-native-maps).'
    source_url: https://github.com/react-native-maps/react-native-maps
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-native-maps: versions.tracked_majors (source: https://github.com/react-native-maps/react-native-maps/releases).'
    source_url: https://github.com/react-native-maps/react-native-maps/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:react for tech:react-native-maps: npm registry peerDependencies of react-native-maps@1.29.11: react@>= 18.3.1 (source: https://registry.npmjs.org/react-native-maps).'
    source_url: https://registry.npmjs.org/react-native-maps
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:react-native for tech:react-native-maps: npm registry peerDependencies of react-native-maps@1.29.11: react-native@>= 0.76.0 (source: https://registry.npmjs.org/react-native-maps).'
    source_url: https://registry.npmjs.org/react-native-maps
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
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
