---
schema_version: "2.0.0"
id: "tech:sigma"
record_revision: 3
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
  documentation: "https://www.sigmajs.org/docs"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official jacomyal/sigma.js packages/sigma/package.json at tag sigma@4.1.0 lists license MIT.", source_url: "https://raw.githubusercontent.com/jacomyal/sigma.js/sigma@4.1.0/packages/sigma/package.json", source_tier: "tier1_official_primary", version_scope: "4.1.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jacomyal/sigma.js repository contains the sigma package source under packages/sigma.", source_url: "https://github.com/jacomyal/sigma.js", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official jacomyal/sigma.js packages/sigma/package.json at tag sigma@4.1.0 lists main dist/sigma.cjs.js and module dist/sigma.esm.js.", source_url: "https://raw.githubusercontent.com/jacomyal/sigma.js/sigma@4.1.0/packages/sigma/package.json", source_tier: "tier1_official_primary", version_scope: "4.1.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official jacomyal/sigma.js repository is the source repository for sigma."
    source_url: "https://github.com/jacomyal/sigma.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jacomyal/sigma.js releases page publishes the release history for tracked majors."
    source_url: "https://github.com/jacomyal/sigma.js/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Sigma.js framework-integration page states Sigma.js has no dependency on any UI framework, so it works with React."
    source_url: "https://www.sigmajs.org/how-to/technical/framework-integration/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Sigma.js framework-integration page states Sigma.js has no dependency on any UI framework, so it works with Vue."
    source_url: "https://www.sigmajs.org/how-to/technical/framework-integration/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Sigma.js framework-integration page states Sigma.js has no dependency on any UI framework, so it works with Angular."
    source_url: "https://www.sigmajs.org/how-to/technical/framework-integration/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
