---
schema_version: "2.0.0"
id: "tech:cliui"
record_revision: 2
kind: "library"
name: "cliui"
aliases: []
summary: "easily create complex multi-column command-line-interfaces."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "cliui", github_repo: "yargs/cliui"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/yargs/cliui"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 9.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.0.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-04-20"},{"major":"2","status":"eol","released_at":"2015-04-22","snapshot_path":"knowledge/versions/tech-cliui/2.md","migration_url":"https://registry.npmjs.org/cliui"},{"major":"3","status":"eol","released_at":"2015-10-13","snapshot_path":"knowledge/versions/tech-cliui/3.md","migration_url":"https://registry.npmjs.org/cliui"},{"major":"4","status":"eol","released_at":"2017-12-18","snapshot_path":"knowledge/versions/tech-cliui/4.md","migration_url":"https://registry.npmjs.org/cliui"},{"major":"5","status":"eol","released_at":"2019-04-10","snapshot_path":"knowledge/versions/tech-cliui/5.md","migration_url":"https://registry.npmjs.org/cliui"},{"major":"6","status":"eol","released_at":"2019-11-16","snapshot_path":"knowledge/versions/tech-cliui/6.md","migration_url":"https://registry.npmjs.org/cliui"},{"major":"7","status":"eol","released_at":"2020-08-16","snapshot_path":"knowledge/versions/tech-cliui/7.md","migration_url":"https://registry.npmjs.org/cliui"},{"major":"8","status":"eol","released_at":"2022-09-30","snapshot_path":"knowledge/versions/tech-cliui/8.md","migration_url":"https://registry.npmjs.org/cliui"},{"major":"9","status":"current","released_at":"2025-03-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: easily create complex multi-column command-line-interfaces."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Cliui creates complex multi-column command-line interfaces, with usage shown as node ./bin/foo.js and require('cliui').", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:yargs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Cliui is the yargs-org package for creating complex multi-column command-line interfaces, the layout layer used alongside yargs argument parsing.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:string-width
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:strip-ansi
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:wrap-ansi
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists cliui version 9.0.1 under license ISC (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/cliui", "source_tier": "tier2_registry_advisory", "version_scope": "9.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 389,744,872 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/cliui", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Cliui creates complex multi-column command-line interfaces, with usage shown as node ./bin/foo.js and require('cliui').", "source_url": "https://github.com/yargs/cliui", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms cliui module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/cliui","source_tier":"tier2_registry_advisory","version_scope":"9.0.1","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:cliui: maintainer.name, maintainer.type (source: https://registry.npmjs.org/cliui).'
    source_url: https://registry.npmjs.org/cliui
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:string-width for tech:cliui: npm registry dependencies of cliui@9.0.1: ^7.2.0 (source: https://registry.npmjs.org/cliui).'
    source_url: https://registry.npmjs.org/cliui
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:strip-ansi for tech:cliui: npm registry dependencies of cliui@9.0.1: ^7.1.0 (source: https://registry.npmjs.org/cliui).'
    source_url: https://registry.npmjs.org/cliui
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:wrap-ansi for tech:cliui: npm registry dependencies of cliui@9.0.1: ^9.0.0 (source: https://registry.npmjs.org/cliui).'
    source_url: https://registry.npmjs.org/cliui
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/cliui). npm time: major 1 last published 2015-04-21; major 4 first published 2017-12-18; zero publishes since || npm time: major 2 last published…'
    source_url: https://registry.npmjs.org/cliui
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "cliui"
  install_command: "npm install cliui"
  module_formats: ["esm"]
maintainer:
  name: bcoe
  type: unknown
---

# cliui

## Overview
easily create complex multi-column command-line-interfaces.

## When to use
- You are working on a npm project and need: easily create complex multi-column command-line-interfaces.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cliui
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
- Latest stable recorded at creation: 9.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cliui version 9.0.1 under license ISC (accessed 2026-12-12). | registry.npmjs.org/cliui | 2026-12-12 |
| `ev-002` | Demand evidence: 389,744,872 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cliui | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
