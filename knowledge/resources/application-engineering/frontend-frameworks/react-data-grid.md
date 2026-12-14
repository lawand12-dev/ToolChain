---
schema_version: "2.0.0"
id: "tech:react-data-grid"
record_revision: 2
kind: "library"
name: "React Data Grid"
aliases: []
summary: "Excel-like grid component for React applications."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-data-grid", github_repo: "Comcast/react-data-grid"}
links:
  official_site: null
  documentation: https://comcast.github.io/react-data-grid/
  repository: "https://github.com/Comcast/react-data-grid"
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
  note: "Listed on the npm registry at version 7.0.0-beta.64 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.0.0-beta.64","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-03-12"},{"major":"1","status":"eol","released_at":"2016-06-26","snapshot_path":"knowledge/versions/tech-react-data-grid/1.md","migration_url":"https://registry.npmjs.org/react-data-grid"},{"major":"2","status":"eol","released_at":"2017-01-23","snapshot_path":"knowledge/versions/tech-react-data-grid/2.md","migration_url":"https://registry.npmjs.org/react-data-grid"},{"major":"3","status":"unknown","released_at":"2018-01-10"},{"major":"4","status":"unknown","released_at":"2018-04-20"},{"major":"5","status":"unknown","released_at":"2018-10-22"},{"major":"6","status":"unknown","released_at":"2018-11-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Excel-like grid component for React applications."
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
  - {"id": "ev-001", "claim": "npm registry lists react-data-grid version 7.0.0-beta.64 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/react-data-grid", "source_tier": "tier2_registry_advisory", "version_scope": "7.0.0-beta.64", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 822,953 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/react-data-grid", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms react-data-grid module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/react-data-grid","source_tier":"tier2_registry_advisory","version_scope":"7.0.0-beta.64","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-data-grid: maintainer.name, maintainer.type (source: https://registry.npmjs.org/react-data-grid).'
    source_url: https://registry.npmjs.org/react-data-grid
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:react-data-grid: links.documentation (source: https://github.com/Comcast/react-data-grid).'
    source_url: https://github.com/Comcast/react-data-grid
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:react for tech:react-data-grid: npm registry peerDependencies of react-data-grid@7.0.0-beta.64: react@^19.2 (source: https://registry.npmjs.org/react-data-grid).'
    source_url: https://registry.npmjs.org/react-data-grid
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/react-data-grid). npm time: major 0 last published 2016-06-27; major 3 first published 2018-01-09; zero publishes since || npm time: major 1 last…'
    source_url: https://registry.npmjs.org/react-data-grid
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-data-grid"
  install_command: "npm install react-data-grid"
  module_formats: ["esm"]
maintainer:
  name: adazzle
  type: unknown
---

# React Data Grid

## Overview
Excel-like grid component for React applications.

## When to use
- You are working on a npm project and need: Excel-like grid component for React applications.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-data-grid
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
- Latest stable recorded at creation: 7.0.0-beta.64 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-data-grid version 7.0.0-beta.64 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-data-grid | 2026-12-12 |
| `ev-002` | Demand evidence: 822,953 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-data-grid | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
