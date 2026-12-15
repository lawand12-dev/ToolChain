---
schema_version: "2.0.0"
id: "tech:log4js"
record_revision: 4
kind: "library"
name: "log4js"
aliases: []
summary: log4js-node is a conversion of the log4js framework to work with Node.js, with appenders including colored console, file, SMTP and TCP.
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "log4js", github_repo: "log4js-node/log4js-node"}
links:
  official_site: "https://log4js-node.github.io/log4js-node/"
  documentation: "https://github.com/log4js-node/log4js-node/blob/HEAD/README.md"
  repository: "https://github.com/log4js-node/log4js-node"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.9.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.9.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-01-16"},{"major":"1","status":"eol","released_at":"2016-11-03","snapshot_path":"knowledge/versions/tech-log4js/1.md","migration_url":"https://registry.npmjs.org/log4js"},{"major":"2","status":"eol","released_at":"2017-07-08","snapshot_path":"knowledge/versions/tech-log4js/2.md","migration_url":"https://registry.npmjs.org/log4js"},{"major":"3","status":"eol","released_at":"2018-07-15","snapshot_path":"knowledge/versions/tech-log4js/3.md","migration_url":"https://registry.npmjs.org/log4js"},{"major":"4","status":"unknown","released_at":"2019-01-24"},{"major":"5","status":"unknown","released_at":"2019-08-11"},{"major":"6","status":"current","released_at":"2019-11-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Port of Log4js to work with node."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:flatted
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:rfdc
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official log4js-node/log4js-node LICENSE file states Apache-2.0 license terms.", source_url: "https://raw.githubusercontent.com/log4js-node/log4js-node/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "6.9.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official log4js-node/log4js-node repository contains the log4js source code.", source_url: "https://github.com/log4js-node/log4js-node", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official log4js-node/log4js-node release v6.9.1 confirms version 6.9.1.", source_url: "https://github.com/log4js-node/log4js-node/releases/tag/v6.9.1", source_tier: "tier1_official_primary", version_scope: "6.9.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official log4js-node/log4js-node repository is the source repository for log4js."
    source_url: "https://github.com/log4js-node/log4js-node"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official log4js-node/log4js-node package.json at tag v6.9.1 lists debug ^4.3.4 as a dependency."
    source_url: "https://raw.githubusercontent.com/log4js-node/log4js-node/v6.9.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.9.1"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official log4js-node/log4js-node package.json at tag v6.9.1 lists flatted ^3.2.7 as a dependency."
    source_url: "https://raw.githubusercontent.com/log4js-node/log4js-node/v6.9.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.9.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official log4js-node/log4js-node package.json at tag v6.9.1 lists rfdc ^1.3.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/log4js-node/log4js-node/v6.9.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.9.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official log4js-node/log4js-node releases page publishes the release history for tracked majors."
    source_url: "https://github.com/log4js-node/log4js-node/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://log4js-node.github.io/log4js-node/). Official site: ''A port of log4js to node.js'' and ''This is a conversion of the log4js framework to work with node.'' Features list includes ''colo…'
    source_url: https://log4js-node.github.io/log4js-node/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "log4js"
  install_command: "npm install log4js"
  module_formats: ["cjs"]
maintainer:
  name: lamweili
  type: unknown
---

# log4js

## Overview
Port of Log4js to work with node.

## When to use
- You are working on a npm project and need: Port of Log4js to work with node.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install log4js
```

## Configuration and usage
See the upstream documentation at https://log4js-node.github.io/log4js-node/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.9.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists log4js version 6.9.1 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/log4js | 2026-12-12 |
| `ev-002` | Demand evidence: 9,357,262 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/log4js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
