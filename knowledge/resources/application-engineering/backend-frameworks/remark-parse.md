---
schema_version: "2.0.0"
id: "tech:remark-parse"
record_revision: 2
kind: "library"
name: "remark-parse"
aliases: []
summary: "remark plugin to add support for parsing markdown input."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "remark-parse", github_repo: "remarkjs/remark"}
links:
  official_site: "https://remark.js.org"
  documentation: null
  repository: "https://github.com/remarkjs/remark"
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
  note: "Listed on the npm registry at version 11.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-06-12"},{"major":"1","status":"eol","released_at":"2016-06-12","snapshot_path":"knowledge/versions/tech-remark-parse/1.md","migration_url":"https://registry.npmjs.org/remark-parse"},{"major":"2","status":"eol","released_at":"2016-08-21","snapshot_path":"knowledge/versions/tech-remark-parse/2.md","migration_url":"https://registry.npmjs.org/remark-parse"},{"major":"3","status":"eol","released_at":"2017-02-23","snapshot_path":"knowledge/versions/tech-remark-parse/3.md","migration_url":"https://registry.npmjs.org/remark-parse"},{"major":"4","status":"eol","released_at":"2017-07-20","snapshot_path":"knowledge/versions/tech-remark-parse/4.md","migration_url":"https://registry.npmjs.org/remark-parse"},{"major":"5","status":"eol","released_at":"2018-01-20","snapshot_path":"knowledge/versions/tech-remark-parse/5.md","migration_url":"https://registry.npmjs.org/remark-parse"},{"major":"6","status":"eol","released_at":"2018-10-21","snapshot_path":"knowledge/versions/tech-remark-parse/6.md","migration_url":"https://registry.npmjs.org/remark-parse"},{"major":"7","status":"eol","released_at":"2019-07-20","snapshot_path":"knowledge/versions/tech-remark-parse/7.md","migration_url":"https://registry.npmjs.org/remark-parse"},{"major":"8","status":"eol","released_at":"2020-03-30","snapshot_path":"knowledge/versions/tech-remark-parse/8.md","migration_url":"https://registry.npmjs.org/remark-parse"},{"major":"9","status":"eol","released_at":"2020-10-14","snapshot_path":"knowledge/versions/tech-remark-parse/9.md","migration_url":"https://registry.npmjs.org/remark-parse"},{"major":"10","status":"unknown","released_at":"2021-08-03"},{"major":"11","status":"current","released_at":"2023-09-18"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: remark plugin to add support for parsing markdown input."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:mdast-util-from-markdown
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:unified
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists remark-parse version 11.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/remark-parse", "source_tier": "tier2_registry_advisory", "version_scope": "11.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 93,834,587 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/remark-parse", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms remark-parse module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/remark-parse","source_tier":"tier2_registry_advisory","version_scope":"11.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:remark-parse: maintainer.name, maintainer.type (source: https://registry.npmjs.org/remark-parse).'
    source_url: https://registry.npmjs.org/remark-parse
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:mdast-util-from-markdown for tech:remark-parse: npm registry dependencies of remark-parse@11.0.0: ^2.0.0 (source: https://registry.npmjs.org/remark-parse).'
    source_url: https://registry.npmjs.org/remark-parse
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:unified for tech:remark-parse: npm registry dependencies of remark-parse@11.0.0: ^11.0.0 (source: https://registry.npmjs.org/remark-parse).'
    source_url: https://registry.npmjs.org/remark-parse
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/remark-parse). npm time: major 0 last published 2016-06-12; major 4 first published 2017-07-20; zero publishes since || npm time: major 1 last pu…'
    source_url: https://registry.npmjs.org/remark-parse
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "remark-parse"
  install_command: "npm install remark-parse"
  module_formats: ["esm"]
maintainer:
  name: remcohaszing
  type: unknown
---

# remark-parse

## Overview
remark plugin to add support for parsing markdown input.

## When to use
- You are working on a npm project and need: remark plugin to add support for parsing markdown input.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install remark-parse
```

## Configuration and usage
See the upstream documentation at https://remark.js.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 11.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists remark-parse version 11.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/remark-parse | 2026-12-12 |
| `ev-002` | Demand evidence: 93,834,587 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/remark-parse | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
