---
schema_version: "2.0.0"
id: "tech:mysql2"
record_revision: 3
kind: "library"
name: "mysql2"
aliases: []
summary: "Fast MySQL/MariaDB driver for Node with promises, pooling and prepared statements."
primary_category: "data-systems"
subcategory: "relational-databases"
tags: [open-source]
external_ids: {npm_package: "mysql2", github_repo: "sidorares/node-mysql2"}
links:
  official_site: null
  documentation: https://sidorares.github.io/node-mysql2/docs
  repository: "https://github.com/sidorares/node-mysql2"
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
  note: "Listed on the npm registry at version 3.26.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.26.6","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-04-17"},{"major":"1","status":"eol","released_at":"2016-09-16","snapshot_path":"knowledge/versions/tech-mysql2/1.md","migration_url":"https://registry.npmjs.org/mysql2"},{"major":"2","status":"unknown","released_at":"2019-10-27"},{"major":"3","status":"current","released_at":"2023-01-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Fast MySQL/MariaDB driver for Node with promises, pooling and prepared statements."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-001"]
relationships:
  - {"target_id": "tech:mysql", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "mysql2 is a MySQL client for Node.js that is mostly API-compatible with Node MySQL and supports MySQL server features such as prepared statements.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:mariadb", relation: "integrates_with", source_version_range: null, target_version_range: null, conditions: "mysql2 is a MySQL and MariaDB driver for Node.js and connects to MariaDB servers.", status: "verified", evidence_ids: ["ev-002", "ev-006"]}
  - {target_id: "tech:nodejs", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "mysql2 is a Node.js client library for MySQL and MariaDB servers.", status: "verified", evidence_ids: ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official node-mysql2 package.json declares the mysql2 license as MIT.", source_url: "https://github.com/sidorares/node-mysql2/blob/master/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-002", "claim": "integrates_with tie to tech:mysql documented: mysql2 is a MySQL client for Node.js that is mostly API-compatible with Node MySQL and supports MySQL server features such as prepared statements.", "source_url": "https://github.com/sidorares/node-mysql2", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-003", claim: "Official node-mysql2 documentation covers the MySQL client with promises, pooling and prepared statements.", source_url: "https://sidorares.github.io/node-mysql2/docs", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sidorares/node-mysql2 release v3.26.6 confirms mysql2 version 3.26.6."
    source_url: "https://github.com/sidorares/node-mysql2/releases/tag/v3.26.6"
    source_tier: "tier1_official_primary"
    version_scope: "3.26.6"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sidorares/node-mysql2 repository presents mysql2 as a fast MySQL and MariaDB driver for Node.js."
    source_url: "https://github.com/sidorares/node-mysql2"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official MariaDB site presents MariaDB as an open-source relational database server."
    source_url: "https://mariadb.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "mysql2"
  install_command: "npm install mysql2"
  module_formats: ["cjs"]
maintainer:
  name: sidorares
  type: unknown
---

# mysql2

## Overview
Fast MySQL/MariaDB driver for Node with promises, pooling and prepared statements.

## When to use
- You are working on a npm project and need: Fast MySQL/MariaDB driver for Node with promises, pooling and prepared statements.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install mysql2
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
- Latest stable recorded at creation: 3.26.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists mysql2 version 3.26.6 under license MIT (accessed 2026-12-12). | registry.npmjs.org/mysql2 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
