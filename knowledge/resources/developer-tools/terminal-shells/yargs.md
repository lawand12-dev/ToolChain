---
schema_version: "2.0.0"
id: "tech:yargs"
record_revision: 2
kind: "library"
name: "yargs"
aliases: []
summary: "Command-line argument parser that builds interactive CLI tools with demand/option definitions."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: [open-source]
external_ids: {npm_package: "yargs", github_repo: "yargs/yargs"}
links:
  official_site: "https://yargs.js.org/"
  documentation: null
  repository: "https://github.com/yargs/yargs"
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
  note: "Listed on the npm registry at version 18.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"18.2.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2013-11-23"},{"major":"2","status":"eol","released_at":"2015-02-07","snapshot_path":"knowledge/versions/tech-yargs/2.md","migration_url":"https://registry.npmjs.org/yargs"},{"major":"3","status":"eol","released_at":"2015-02-12","snapshot_path":"knowledge/versions/tech-yargs/3.md","migration_url":"https://registry.npmjs.org/yargs"},{"major":"4","status":"eol","released_at":"2016-02-14","snapshot_path":"knowledge/versions/tech-yargs/4.md","migration_url":"https://registry.npmjs.org/yargs"},{"major":"5","status":"eol","released_at":"2016-08-16","snapshot_path":"knowledge/versions/tech-yargs/5.md","migration_url":"https://registry.npmjs.org/yargs"},{"major":"6","status":"eol","released_at":"2016-09-30","snapshot_path":"knowledge/versions/tech-yargs/6.md","migration_url":"https://registry.npmjs.org/yargs"},{"major":"7","status":"eol","released_at":"2017-02-26","snapshot_path":"knowledge/versions/tech-yargs/7.md","migration_url":"https://registry.npmjs.org/yargs"},{"major":"8","status":"eol","released_at":"2017-05-01","snapshot_path":"knowledge/versions/tech-yargs/8.md","migration_url":"https://registry.npmjs.org/yargs"},{"major":"9","status":"eol","released_at":"2017-09-03","snapshot_path":"knowledge/versions/tech-yargs/9.md","migration_url":"https://registry.npmjs.org/yargs"},{"major":"10","status":"eol","released_at":"2017-10-18","snapshot_path":"knowledge/versions/tech-yargs/10.md","migration_url":"https://registry.npmjs.org/yargs"},{"major":"11","status":"eol","released_at":"2018-01-22","snapshot_path":"knowledge/versions/tech-yargs/11.md","migration_url":"https://registry.npmjs.org/yargs"},{"major":"12","status":"eol","released_at":"2018-06-26","snapshot_path":"knowledge/versions/tech-yargs/12.md","migration_url":"https://registry.npmjs.org/yargs"},{"major":"13","status":"eol","released_at":"2019-02-12","snapshot_path":"knowledge/versions/tech-yargs/13.md","migration_url":"https://registry.npmjs.org/yargs"},{"major":"14","status":"eol","released_at":"2019-07-30","snapshot_path":"knowledge/versions/tech-yargs/14.md","migration_url":"https://registry.npmjs.org/yargs"},{"major":"15","status":"eol","released_at":"2019-11-10","snapshot_path":"knowledge/versions/tech-yargs/15.md","migration_url":"https://registry.npmjs.org/yargs"},{"major":"16","status":"unknown","released_at":"2020-09-09"},{"major":"17","status":"unknown","released_at":"2021-05-02"},{"major":"18","status":"current","released_at":"2025-05-27"},{"major":"19","status":"unknown","released_at":"2026-11-28"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Command-line argument parser that builds interactive CLI tools with demand/option definitions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Yargs describes itself as a node.js library for parsing optstrings to build interactive command-line tools.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:commander", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Yargs helps build interactive command-line tools by parsing arguments, while Commander.js is a complete command-line interface solution for Node.js CLIs with subcommands and option parsing.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:cliui
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:string-width
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists yargs version 18.2.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/yargs", "source_tier": "tier2_registry_advisory", "version_scope": "18.2.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 418,350,988 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/yargs", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Yargs describes itself as a node.js library for parsing optstrings to build interactive command-line tools.", "source_url": "https://github.com/yargs/yargs", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms yargs module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/yargs","source_tier":"tier2_registry_advisory","version_scope":"18.2.1","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:yargs: maintainer.name, maintainer.type (source: https://registry.npmjs.org/yargs).'
    source_url: https://registry.npmjs.org/yargs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:cliui for tech:yargs: npm registry dependencies of yargs@18.2.1: ^9.0.1 (source: https://registry.npmjs.org/yargs).'
    source_url: https://registry.npmjs.org/yargs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:string-width for tech:yargs: npm registry dependencies of yargs@18.2.1: ^8.2.1 (source: https://registry.npmjs.org/yargs).'
    source_url: https://registry.npmjs.org/yargs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/yargs). npm time: major 1 last published 2014-11-12; major 4 first published 2016-01-29; zero publishes since || npm time: major 2 last published…'
    source_url: https://registry.npmjs.org/yargs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "yargs"
  install_command: "npm install yargs"
  module_formats: ["esm"]
maintainer:
  name: bcoe
  type: unknown
---

# yargs

## Overview
Command-line argument parser that builds interactive CLI tools with demand/option definitions.

## When to use
- You are working on a npm project and need: Command-line argument parser that builds interactive CLI tools with demand/option definitions.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install yargs
```

## Configuration and usage
See the upstream documentation at https://yargs.js.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 18.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists yargs version 18.2.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/yargs | 2026-12-12 |
| `ev-002` | Demand evidence: 418,350,988 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/yargs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
