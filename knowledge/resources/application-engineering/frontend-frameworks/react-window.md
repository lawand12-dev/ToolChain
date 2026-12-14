---
schema_version: "2.0.0"
id: "tech:react-window"
record_revision: 2
kind: "library"
name: "React Window"
aliases: []
summary: "React Window virtualized list and grid components."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-window", github_repo: "bvaughn/react-window"}
links:
  official_site: "https://react-window.vercel.app/"
  documentation: null
  repository: "https://github.com/bvaughn/react-window"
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
  note: "Listed on the npm registry at version 2.5.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.5.5","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-11-24"},{"major":"1","status":"unknown","released_at":"2018-07-22"},{"major":"2","status":"current","released_at":"2025-08-28"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React Window virtualized list and grid components."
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
  - target_id: tech:types-react
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists react-window version 2.5.5 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/react-window", "source_tier": "tier2_registry_advisory", "version_scope": "2.5.5", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 9,087,043 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/react-window", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms react-window module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/react-window","source_tier":"tier2_registry_advisory","version_scope":"2.5.6","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-window: maintainer.name, maintainer.type (source: https://registry.npmjs.org/react-window).'
    source_url: https://registry.npmjs.org/react-window
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:react for tech:react-window: npm registry peerDependencies of react-window@2.5.6: react@^18.0.0 || ^19.0.0 (source: https://registry.npmjs.org/react-window).'
    source_url: https://registry.npmjs.org/react-window
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:types-react for tech:react-window: npm registry marks optional peerDependency @types/react@^18.2.6 || ^19.0.0 for react-window@2.5.6 (explicitly supported framework integration) (source:…'
    source_url: https://registry.npmjs.org/react-window
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/react-window). npm time: major 0 last published 2014-11-24; major 1 first published 2018-06-02; zero publishes since'
    source_url: https://registry.npmjs.org/react-window
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-window"
  install_command: "npm install react-window"
  module_formats: ["esm", "cjs"]
maintainer:
  name: brianvaughn
  type: unknown
---

# React Window

## Overview
React Window virtualized list and grid components.

## When to use
- You are working on a npm project and need: React Window virtualized list and grid components.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-window
```

## Configuration and usage
See the upstream documentation at https://react-window.vercel.app/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.5.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-window version 2.5.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-window | 2026-12-12 |
| `ev-002` | Demand evidence: 9,087,043 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-window | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
