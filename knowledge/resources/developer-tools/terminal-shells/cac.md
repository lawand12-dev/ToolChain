---
schema_version: "2.0.0"
id: "tech:cac"
record_revision: 4
kind: "library"
name: "cac"
aliases: []
summary: "Simple yet powerful framework for building command-line apps."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "cac", github_repo: "cacjs/cac"}
links:
  official_site: null
  documentation: "https://github.com/cacjs/cac/blob/HEAD/README.md"
  repository: "https://github.com/cacjs/cac"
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
  note: "Listed on the npm registry at version 7.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.1.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-01-14"},{"major":"1","status":"eol","released_at":"2016-04-29","snapshot_path":"knowledge/versions/tech-cac/1.md","migration_url":"https://registry.npmjs.org/cac"},{"major":"2","status":"eol","released_at":"2016-08-28","snapshot_path":"knowledge/versions/tech-cac/2.md","migration_url":"https://registry.npmjs.org/cac"},{"major":"3","status":"eol","released_at":"2016-10-27","snapshot_path":"knowledge/versions/tech-cac/3.md","migration_url":"https://registry.npmjs.org/cac"},{"major":"4","status":"eol","released_at":"2017-07-26","snapshot_path":"knowledge/versions/tech-cac/4.md","migration_url":"https://registry.npmjs.org/cac"},{"major":"5","status":"eol","released_at":"2018-04-18","snapshot_path":"knowledge/versions/tech-cac/5.md","migration_url":"https://registry.npmjs.org/cac"},{"major":"6","status":"eol","released_at":"2018-11-25","snapshot_path":"knowledge/versions/tech-cac/6.md","migration_url":"https://registry.npmjs.org/cac"},{"major":"7","status":"current","released_at":"2026-02-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Simple yet powerful framework for building command-line apps."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:commander", relation: "alternative_to", status: "conditional", conditions: "CAC is a framework for building command-line apps, while Commander.js is a complete Node.js CLI solution with subcommands and option parsing.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:yargs", relation: "alternative_to", status: "verified", conditions: "CAC is a framework for building command-line apps, while yargs parses command-line arguments and builds CLI interfaces in Node.js.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:nodejs", relation: "works_with", status: "verified", conditions: "CAC builds command-line apps that run in Node.js through its framework interface.", evidence_ids: ["ev-001"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official cacjs/cac LICENSE file is the MIT license text for cac.", source_url: "https://github.com/cacjs/cac/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official cacjs/cac release tag v7.1.1 confirms version 7.1.1 of cac.", source_url: "https://github.com/cacjs/cac/releases/tag/v7.1.1", source_tier: "tier1_official_primary", version_scope: "7.1.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package manifest at tag v7.1.1 declares type module and an exports map for cac.", source_url: "https://github.com/cacjs/cac/blob/v7.1.1/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official repository README introduces CAC and lists its features for building command-line apps."
    source_url: "https://github.com/cacjs/cac/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package manifest at tag v7.1.1 declares cac version 7.1.1 under the MIT license."
    source_url: "https://github.com/cacjs/cac/blob/v7.1.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.1.1"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "cac"
  install_command: "npm install cac"
  module_formats: ["esm"]
maintainer:
  name: egoist
  type: unknown
---

# cac

## Overview
Simple yet powerful framework for building command-line apps.

## When to use
- You are working on a npm project and need: Simple yet powerful framework for building command-line apps.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cac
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
- Latest stable recorded at creation: 7.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cac version 7.1.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/cac | 2026-12-12 |
| `ev-002` | Demand evidence: 74,599,555 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cac | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
