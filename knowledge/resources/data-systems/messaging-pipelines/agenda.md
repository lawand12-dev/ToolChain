---
schema_version: "2.0.0"
id: "tech:agenda"
record_revision: 3
kind: "library"
name: "agenda"
aliases: []
summary: Agenda is a light-weight job scheduling library for Node.js that requires a working MongoDB database (v4+) to store jobs.
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source"]
external_ids: {npm_package: "agenda", github_repo: "agenda/agenda"}
links:
  official_site: null
  documentation: https://agenda.github.io/agenda/
  repository: "https://github.com/agenda/agenda"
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
  note: "Listed on the npm registry at version 6.2.9 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "6.2.9", lts: null, tracked_majors: [{"major": "6", "status": "current", "released_at": "2026-01-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Light weight job scheduler for Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cron-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:luxon
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official agenda LICENSE.md at tag agenda@6.2.9 states MIT license terms for agenda 6.2.9.", source_url: "https://github.com/agenda/agenda/blob/agenda@6.2.9/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "6.2.9", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official agenda/agenda GitHub repository page shows 9,718 stars, demand evidence for agenda.", source_url: "https://github.com/agenda/agenda", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official agenda/agenda releases page publishes the release history used for tracked majors.", source_url: "https://github.com/agenda/agenda/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official agenda package.json at tag agenda@6.2.9 is the package manifest for agenda 6.2.9.", source_url: "https://github.com/agenda/agenda/blob/agenda@6.2.9/packages/agenda/package.json", source_tier: "tier1_official_primary", version_scope: "6.2.9", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official agenda/agenda repository is the project repository for Agenda."
    source_url: "https://github.com/agenda/agenda"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official agenda package.json at tag agenda@6.2.9 lists cron-parser ^5.5.0 as a dependency."
    source_url: "https://github.com/agenda/agenda/blob/agenda@6.2.9/packages/agenda/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.2.9"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official agenda package.json at tag agenda@6.2.9 lists debug ^4.4.3 as a dependency."
    source_url: "https://github.com/agenda/agenda/blob/agenda@6.2.9/packages/agenda/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.2.9"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official agenda package.json at tag agenda@6.2.9 lists luxon ^3.7.2 as a dependency."
    source_url: "https://github.com/agenda/agenda/blob/agenda@6.2.9/packages/agenda/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.2.9"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official agenda/agenda repository contains the Agenda source and documentation."
    source_url: "https://github.com/agenda/agenda"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-010
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/agenda/agenda). README: ''A light-weight job scheduling library for Node.js'' and ''You will need a working MongoDB database (v4+).'''
    source_url: https://github.com/agenda/agenda
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "agenda"
  install_command: "npm install agenda"
  module_formats: ["esm"]
maintainer:
  name: rschmukler
  type: unknown
---

# agenda

## Overview
Light weight job scheduler for Node.js.

## When to use
- You are working on a npm project and need: Light weight job scheduler for Node.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install agenda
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
- Latest stable recorded at creation: 6.2.9 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists agenda version 6.2.9 under license MIT (accessed 2026-12-12). | registry.npmjs.org/agenda | 2026-12-12 |
| `ev-002` | Demand evidence: 256,004 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/agenda | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
