---
schema_version: "2.0.0"
id: "tech:sigma"
record_revision: 2
kind: "library"
name: "Sigma.js"
aliases: []
summary: "Graph drawing library for network exploration in the browser."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "sigma", github_repo: "jacomyal/sigma"}
links:
  official_site: "https://www.sigmajs.org"
  documentation: null
  repository: "https://github.com/jacomyal/sigma"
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
  note: "Listed on the npm registry at version 4.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.1.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-04-03"},{"major":"2","status":"eol","released_at":"2021-10-19","snapshot_path":"knowledge/versions/tech-sigma/2.md","migration_url":"https://registry.npmjs.org/sigma"},{"major":"3","status":"unknown","released_at":"2024-12-12"},{"major":"4","status":"current","released_at":"2026-10-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Graph drawing library for network exploration in the browser."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:vue
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:angular
    relation: works_with
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists sigma version 4.1.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/sigma", "source_tier": "tier2_registry_advisory", "version_scope": "4.1.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 786,032 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/sigma", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms sigma module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/sigma","source_tier":"tier2_registry_advisory","version_scope":"4.1.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:sigma: maintainer.name, maintainer.type (source: https://registry.npmjs.org/sigma).'
    source_url: https://registry.npmjs.org/sigma
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/sigma). npm time: major 1 last published 2023-01-11; major 4 first published 2026-04-08; zero publishes since || npm time: major 2 last published…'
    source_url: https://registry.npmjs.org/sigma
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:react for tech:sigma: Search-driven official framework-integration page: ''Sigma.js has no dependency on any UI framework, so it works with React, Vue, Angular, or any other component library.'' (source:…'
    source_url: https://www.sigmajs.org/how-to/technical/framework-integration/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:vue for tech:sigma: Search-driven official framework-integration page: ''Sigma.js has no dependency on any UI framework, so it works with React, Vue, Angular, or any other component library.'' (source:…'
    source_url: https://www.sigmajs.org/how-to/technical/framework-integration/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:angular for tech:sigma: Search-driven official framework-integration page: ''Sigma.js has no dependency on any UI framework, so it works with React, Vue, Angular, or any other component library.'' (source:…'
    source_url: https://www.sigmajs.org/how-to/technical/framework-integration/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "sigma"
  install_command: "npm install sigma"
  module_formats: ["esm", "cjs"]
maintainer:
  name: yomguithereal
  type: unknown
---

# Sigma.js

## Overview
Graph drawing library for network exploration in the browser.

## When to use
- You are working on a npm project and need: Graph drawing library for network exploration in the browser.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install sigma
```

## Configuration and usage
See the upstream documentation at https://www.sigmajs.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists sigma version 4.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/sigma | 2026-12-12 |
| `ev-002` | Demand evidence: 786,032 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/sigma | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
