---
schema_version: "2.0.0"
id: "tech:react-native-calendars"
record_revision: 2
kind: "library"
name: "React Native Calendars"
aliases: []
summary: "Calendar components for React Native including agendas and expandable dates."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-native-calendars", github_repo: "wix/react-native-calendars"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/wix/react-native-calendars"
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
  note: "Listed on the npm registry at version 1.1314.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.1314.0", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2017-05-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Calendar components for React Native including agendas and expandable dates."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:memoize-one
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists react-native-calendars version 1.1314.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/react-native-calendars", "source_tier": "tier2_registry_advisory", "version_scope": "1.1314.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 851,321 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/react-native-calendars", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms react-native-calendars module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/react-native-calendars","source_tier":"tier2_registry_advisory","version_scope":"1.1314.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-native-calendars: maintainer.name, maintainer.type (source: https://registry.npmjs.org/react-native-calendars).'
    source_url: https://registry.npmjs.org/react-native-calendars
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:react-native-calendars: npm registry dependencies of react-native-calendars@1.1314.0: ^4.17.15 (source: https://registry.npmjs.org/react-native-calendars).'
    source_url: https://registry.npmjs.org/react-native-calendars
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:memoize-one for tech:react-native-calendars: npm registry dependencies of react-native-calendars@1.1314.0: ^5.2.1 (source: https://registry.npmjs.org/react-native-calendars).'
    source_url: https://registry.npmjs.org/react-native-calendars
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-native-calendars"
  install_command: "npm install react-native-calendars"
  module_formats: ["cjs"]
maintainer:
  name: tautvilas
  type: unknown
---

# React Native Calendars

## Overview
Calendar components for React Native including agendas and expandable dates.

## When to use
- You are working on a npm project and need: Calendar components for React Native including agendas and expandable dates.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-native-calendars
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
- Latest stable recorded at creation: 1.1314.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-native-calendars version 1.1314.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-native-calendars | 2026-12-12 |
| `ev-002` | Demand evidence: 851,321 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-native-calendars | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
