---
schema_version: "2.0.0"
id: "tech:inquirer"
record_revision: 4
kind: "library"
name: "inquirer"
aliases: []
summary: "A collection of common interactive command line user interfaces."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "inquirer", github_repo: "SBoudrias/Inquirer"}
links:
  official_site: null
  documentation: https://github.com/SBoudrias/Inquirer.js/blob/HEAD/packages/inquirer/README.md
  repository: "https://github.com/SBoudrias/Inquirer"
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
  note: "Listed on the npm registry at version 15.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"15.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-05-19"},{"major":"1","status":"eol","released_at":"2016-04-08","snapshot_path":"knowledge/versions/tech-inquirer/1.md","migration_url":"https://registry.npmjs.org/inquirer"},{"major":"2","status":"eol","released_at":"2016-12-06","snapshot_path":"knowledge/versions/tech-inquirer/2.md","migration_url":"https://registry.npmjs.org/inquirer"},{"major":"3","status":"eol","released_at":"2017-01-23","snapshot_path":"knowledge/versions/tech-inquirer/3.md","migration_url":"https://registry.npmjs.org/inquirer"},{"major":"4","status":"eol","released_at":"2017-11-12","snapshot_path":"knowledge/versions/tech-inquirer/4.md","migration_url":"https://registry.npmjs.org/inquirer"},{"major":"5","status":"eol","released_at":"2018-01-08","snapshot_path":"knowledge/versions/tech-inquirer/5.md","migration_url":"https://registry.npmjs.org/inquirer"},{"major":"6","status":"eol","released_at":"2018-06-02","snapshot_path":"knowledge/versions/tech-inquirer/6.md","migration_url":"https://registry.npmjs.org/inquirer"},{"major":"7","status":"eol","released_at":"2019-08-23","snapshot_path":"knowledge/versions/tech-inquirer/7.md","migration_url":"https://registry.npmjs.org/inquirer"},{"major":"8","status":"unknown","released_at":"2021-02-25"},{"major":"9","status":"unknown","released_at":"2022-06-18"},{"major":"10","status":"unknown","released_at":"2024-07-07"},{"major":"11","status":"unknown","released_at":"2024-09-15"},{"major":"12","status":"unknown","released_at":"2024-10-06"},{"major":"13","status":"unknown","released_at":"2025-11-16"},{"major":"14","status":"unknown","released_at":"2026-05-25"},{"major":"15","status":"current","released_at":"2026-12-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A collection of common interactive command line user interfaces."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:prompts", relation: "alternative_to", status: "conditional", conditions: "Inquirer is a collection of common interactive command line user interfaces, while Prompts is a lightweight prompts library for terminal questions.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:enquirer", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Inquirer and enquirer both provide interactive command-line prompts for Node.js applications.", status: "conditional", evidence_ids: ["ev-002", "ev-006"]}
  - {target_id: "tech:commander", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Inquirer prompts are commonly combined with Commander.js argument parsing in interactive command-line tools.", status: "conditional", evidence_ids: ["ev-002", "ev-007"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official SBoudrias/Inquirer.js LICENSE file contains MIT License permission text for Inquirer.", source_url: "https://github.com/SBoudrias/Inquirer.js/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official inquirer package documentation presents a collection of common interactive command line user interfaces.", source_url: "https://github.com/SBoudrias/Inquirer.js/tree/main/packages/inquirer", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official Inquirer.js release inquirer@15.0.0 confirms inquirer version 15.0.0.", source_url: "https://github.com/SBoudrias/Inquirer.js/releases/tag/inquirer%4015.0.0", source_tier: "tier1_official_primary", version_scope: "15.0.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official SBoudrias/Inquirer.js repository contains the Inquirer interactive prompt packages."
    source_url: "https://github.com/SBoudrias/Inquirer.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official SBoudrias/Inquirer.js releases page publishes the Inquirer.js release history."
    source_url: "https://github.com/SBoudrias/Inquirer.js/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official enquirer repository presents enquirer for creating stylish and intuitive interactive prompts."
    source_url: "https://github.com/enquirer/enquirer"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Commander.js repository presents Commander.js for building Node.js command-line interfaces."
    source_url: "https://github.com/tj/commander.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "inquirer"
  install_command: "npm install inquirer"
  module_formats: ["esm"]
maintainer:
  name: sboudrias
  type: unknown
---

# inquirer

## Overview
A collection of common interactive command line user interfaces.

## When to use
- You are working on a npm project and need: A collection of common interactive command line user interfaces.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install inquirer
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
- Latest stable recorded at creation: 15.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists inquirer version 15.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/inquirer | 2026-12-12 |
| `ev-002` | Demand evidence: 60,307,139 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/inquirer | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
