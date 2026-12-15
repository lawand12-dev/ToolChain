---
schema_version: "2.0.0"
id: "tech:commander"
record_revision: 3
kind: "library"
name: "Commander.js"
aliases: []
summary: "Complete command-line interface solution for Node.js CLIs with subcommands and option parsing."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: [open-source]
external_ids: {npm_package: "commander", github_repo: "tj/commander"}
links:
  official_site: null
  documentation: https://github.com/tj/commander.js#readme
  repository: "https://github.com/tj/commander"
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
  note: "Listed on the npm registry at version 15.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"15.1.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-08-14"},{"major":"1","status":"eol","released_at":"2012-07-05","snapshot_path":"knowledge/versions/tech-commander/1.md","migration_url":"https://registry.npmjs.org/commander"},{"major":"2","status":"eol","released_at":"2013-07-19","snapshot_path":"knowledge/versions/tech-commander/2.md","migration_url":"https://registry.npmjs.org/commander"},{"major":"3","status":"eol","released_at":"2019-08-09","snapshot_path":"knowledge/versions/tech-commander/3.md","migration_url":"https://registry.npmjs.org/commander"},{"major":"4","status":"eol","released_at":"2019-11-01","snapshot_path":"knowledge/versions/tech-commander/4.md","migration_url":"https://registry.npmjs.org/commander"},{"major":"5","status":"eol","released_at":"2020-03-14","snapshot_path":"knowledge/versions/tech-commander/5.md","migration_url":"https://registry.npmjs.org/commander"},{"major":"6","status":"eol","released_at":"2020-07-19","snapshot_path":"knowledge/versions/tech-commander/6.md","migration_url":"https://registry.npmjs.org/commander"},{"major":"7","status":"eol","released_at":"2021-01-15","snapshot_path":"knowledge/versions/tech-commander/7.md","migration_url":"https://registry.npmjs.org/commander"},{"major":"8","status":"eol","released_at":"2021-06-25","snapshot_path":"knowledge/versions/tech-commander/8.md","migration_url":"https://registry.npmjs.org/commander"},{"major":"9","status":"eol","released_at":"2022-01-29","snapshot_path":"knowledge/versions/tech-commander/9.md","migration_url":"https://registry.npmjs.org/commander"},{"major":"10","status":"eol","released_at":"2023-01-14","snapshot_path":"knowledge/versions/tech-commander/10.md","migration_url":"https://registry.npmjs.org/commander"},{"major":"11","status":"eol","released_at":"2023-06-16","snapshot_path":"knowledge/versions/tech-commander/11.md","migration_url":"https://registry.npmjs.org/commander"},{"major":"12","status":"unknown","released_at":"2024-02-03"},{"major":"13","status":"unknown","released_at":"2024-12-30"},{"major":"14","status":"unknown","released_at":"2025-05-18"},{"major":"15","status":"current","released_at":"2026-05-29"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Complete command-line interface solution for Node.js CLIs with subcommands and option parsing."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Commander.js is presented as node.js command-line interfaces made easy, with subcommands run via node shebangs and options.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {target_id: "tech:yargs", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Commander.js and yargs both parse command-line arguments in Node.js with different API styles.", status: "conditional", evidence_ids: ["ev-003", "ev-007"]}
  - {target_id: "tech:inquirer", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Commander.js applications commonly combine argument parsing with Inquirer interactive prompts.", status: "conditional", evidence_ids: ["ev-003", "ev-008"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official tj/commander.js LICENSE file contains The MIT License text for Commander.js.", source_url: "https://github.com/tj/commander.js/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official tj/commander.js repository presents Commander.js as a complete command-line interface solution for Node.js.", source_url: "https://github.com/tj/commander.js", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Commander.js is presented as node.js command-line interfaces made easy, with subcommands run via node shebangs and options.", "source_url": "https://github.com/tj/commander.js", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official tj/commander.js release v15.1.0 confirms commander version 15.1.0.", source_url: "https://github.com/tj/commander.js/releases/tag/v15.1.0", source_tier: "tier1_official_primary", version_scope: "15.1.0", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official tj/commander.js repository contains the Commander.js source code and documentation."
    source_url: "https://github.com/tj/commander.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official tj/commander.js releases page publishes the Commander.js release history."
    source_url: "https://github.com/tj/commander.js/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official yargs site presents yargs as a library for building interactive command line tools."
    source_url: "https://yargs.js.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Inquirer package documentation presents interactive command-line prompt interfaces."
    source_url: "https://github.com/SBoudrias/Inquirer.js/tree/main/packages/inquirer"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "commander"
  install_command: "npm install commander"
  module_formats: ["esm"]
maintainer:
  name: shadowspawn
  type: unknown
---

# Commander.js

## Overview
Complete command-line interface solution for Node.js CLIs with subcommands and option parsing.

## When to use
- You are working on a npm project and need: Complete command-line interface solution for Node.js CLIs with subcommands and option parsing.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install commander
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
- Latest stable recorded at creation: 15.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists commander version 15.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/commander | 2026-12-12 |
| `ev-002` | Demand evidence: 828,095,804 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/commander | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
