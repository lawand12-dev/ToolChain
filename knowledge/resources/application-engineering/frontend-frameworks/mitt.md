---
schema_version: "2.0.0"
id: "tech:mitt"
record_revision: 3
kind: "library"
name: "mitt"
aliases: []
summary: "Tiny 200b functional Event Emitter / pubsub."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "mitt", github_repo: "developit/mitt"}
links:
  official_site: null
  documentation: https://npm.im/mitt
  repository: "https://github.com/developit/mitt"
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
  note: "Listed on the npm registry at version 3.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.0.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2017-01-15"},{"major":"2","status":"unknown","released_at":"2020-05-26"},{"major":"3","status":"current","released_at":"2021-06-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Tiny 200b functional Event Emitter / pubsub."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:preact
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:eventemitter3"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "mitt and EventEmitter3 both provide small event emitter APIs in JavaScript, with mitt focused on a tiny typed emitter."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "mitt ships TypeScript types for its typed event emitter API."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official developit/mitt LICENSE file states the MIT license terms for mitt.", source_url: "https://raw.githubusercontent.com/developit/mitt/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official developit/mitt README presents the mitt project.", source_url: "https://raw.githubusercontent.com/developit/mitt/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official developit/mitt release 3.0.1 confirms mitt version 3.0.1.", source_url: "https://github.com/developit/mitt/releases/tag/3.0.1", source_tier: "tier1_official_primary", version_scope: "3.0.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official developit/mitt repository contains the mitt source code and project files."
    source_url: "https://github.com/developit/mitt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official developit/mitt repository presents the mitt project and its source code."
    source_url: "https://github.com/developit/mitt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official developit/mitt README lists a Preact and Mitt demo among its examples and demos."
    source_url: "https://raw.githubusercontent.com/developit/mitt/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official developit/mitt releases page lists versioned releases of mitt."
    source_url: "https://github.com/developit/mitt/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official primus/eventemitter3 repository presents eventemitter3."
    source_url: "https://github.com/primus/eventemitter3"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official microsoft/TypeScript repository presents TypeScript."
    source_url: "https://github.com/microsoft/TypeScript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "mitt"
  install_command: "npm install mitt"
  module_formats: ["esm", "cjs"]
maintainer:
  name: developit
  type: unknown
---

# mitt

## Overview
Tiny 200b functional Event Emitter / pubsub.

## When to use
- You are working on a npm project and need: Tiny 200b functional Event Emitter / pubsub.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install mitt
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
- Latest stable recorded at creation: 3.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists mitt version 3.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/mitt | 2026-12-12 |
| `ev-002` | Demand evidence: 53,716,377 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/mitt | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
