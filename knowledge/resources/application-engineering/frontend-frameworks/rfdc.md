---
schema_version: "2.0.0"
id: "tech:rfdc"
record_revision: 3
kind: "library"
name: "rfdc"
aliases: []
summary: rfdc provides really fast deep cloning of JavaScript objects, via a clone(obj) function returned by require('rfdc').
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "rfdc", github_repo: "davidmarkclements/rfdc"}
links:
  official_site: null
  documentation: "https://github.com/davidmarkclements/rfdc/blob/HEAD/readme.md"
  repository: "https://github.com/davidmarkclements/rfdc"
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
  note: "Listed on the npm registry at version 1.4.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.4.1", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2018-05-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Really Fast Deep Clone."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:fastify
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:lodash"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "rfdc provides a fast deep clone function while lodash offers cloneDeep within its broader utility library."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: tech:log4js
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official davidmarkclements/rfdc LICENSE contains the license text for rfdc.", source_url: "https://raw.githubusercontent.com/davidmarkclements/rfdc/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official davidmarkclements/rfdc release 1.4.1 confirms latest stable rfdc version 1.4.1.", source_url: "https://github.com/davidmarkclements/rfdc/releases/tag/1.4.1", source_tier: "tier1_official_primary", version_scope: "1.4.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official davidmarkclements/rfdc package.json declares the package name rfdc.", source_url: "https://raw.githubusercontent.com/davidmarkclements/rfdc/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official davidmarkclements/rfdc repository hosts the rfdc source code."
    source_url: "https://github.com/davidmarkclements/rfdc"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/davidmarkclements/rfdc). Repository page metadata: ''Really Fast Deep Clone.'' README API: "require(''rfdc'')(opts) => clone(obj) => obj2".'
    source_url: https://github.com/davidmarkclements/rfdc
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-006"
    claim: "Official davidmarkclements/rfdc README states rfdc is a really fast deep clone utility for JavaScript objects."
    source_url: "https://github.com/davidmarkclements/rfdc/blob/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official davidmarkclements/rfdc README documents the rfdc API returning a clone function created from options."
    source_url: "https://github.com/davidmarkclements/rfdc/blob/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "rfdc"
  install_command: "npm install rfdc"
  module_formats: ["cjs"]
maintainer:
  name: matteo.collina
  type: unknown
---

# rfdc

## Overview
Really Fast Deep Clone.

## When to use
- You are working on a npm project and need: Really Fast Deep Clone.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install rfdc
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
- Latest stable recorded at creation: 1.4.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists rfdc version 1.4.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/rfdc | 2026-12-12 |
| `ev-002` | Demand evidence: 81,735,137 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/rfdc | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
