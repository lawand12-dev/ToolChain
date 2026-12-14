---
schema_version: "2.0.0"
id: "tech:react-qr-code"
record_revision: 2
kind: "library"
name: "React Qr Code"
aliases: []
summary: react-qr-code is a QR code component for React that also works with React Native using React Native SVG.
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-qr-code", github_repo: "rosskhanas/react-qr-code"}
links:
  official_site: null
  documentation: https://rosskhanas.github.io/react-qr-code/
  repository: "https://github.com/rosskhanas/react-qr-code"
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
  note: "Listed on the npm registry at version 2.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-11-16"},{"major":"1","status":"unknown","released_at":"2020-04-16"},{"major":"2","status":"current","released_at":"2021-07-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React QR code SVG component."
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists react-qr-code version 2.2.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/react-qr-code", "source_tier": "tier2_registry_advisory", "version_scope": "2.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 4,144,897 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/react-qr-code", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms react-qr-code module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/react-qr-code","source_tier":"tier2_registry_advisory","version_scope":"2.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-qr-code: maintainer.name, maintainer.type (source: https://registry.npmjs.org/react-qr-code).'
    source_url: https://registry.npmjs.org/react-qr-code
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:react-qr-code: links.documentation (source: https://github.com/rosskhanas/react-qr-code).'
    source_url: https://github.com/rosskhanas/react-qr-code
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:react for tech:react-qr-code: npm registry peerDependencies of react-qr-code@2.2.0: react@* (source: https://registry.npmjs.org/react-qr-code).'
    source_url: https://registry.npmjs.org/react-qr-code
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/react-qr-code). npm time: major 0 last published 2019-01-21; major 1 first published 2020-04-16; zero publishes since'
    source_url: https://registry.npmjs.org/react-qr-code
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/rosskhanas/react-qr-code). README: ''A component for React. This library works with React and React Native (using React Native SVG).'''
    source_url: https://github.com/rosskhanas/react-qr-code
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-qr-code"
  install_command: "npm install react-qr-code"
  module_formats: ["esm", "cjs"]
maintainer:
  name: rtkhanas
  type: unknown
---

# React Qr Code

## Overview
React QR code SVG component.

## When to use
- You are working on a npm project and need: React QR code SVG component.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-qr-code
```

## Configuration and usage
See the upstream documentation at https://github.com/rosskhanas/react-qr-code#readme; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-qr-code version 2.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-qr-code | 2026-12-12 |
| `ev-002` | Demand evidence: 4,144,897 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-qr-code | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
