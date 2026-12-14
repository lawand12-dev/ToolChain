---
schema_version: "2.0.0"
id: "tech:unified"
record_revision: 2
kind: "library"
name: "unified"
aliases: []
summary: "parse, inspect, transform, and serialize content through syntax trees."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "unified", github_repo: "unifiedjs/unified"}
links:
  official_site: "https://unifiedjs.com"
  documentation: null
  repository: "https://github.com/unifiedjs/unified"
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
  note: "Listed on the npm registry at version 11.0.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.0.5","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-07-31"},{"major":"2","status":"eol","released_at":"2015-09-16","snapshot_path":"knowledge/versions/tech-unified/2.md","migration_url":"https://registry.npmjs.org/unified"},{"major":"3","status":"eol","released_at":"2016-02-13","snapshot_path":"knowledge/versions/tech-unified/3.md","migration_url":"https://registry.npmjs.org/unified"},{"major":"4","status":"eol","released_at":"2016-05-24","snapshot_path":"knowledge/versions/tech-unified/4.md","migration_url":"https://registry.npmjs.org/unified"},{"major":"5","status":"eol","released_at":"2016-08-21","snapshot_path":"knowledge/versions/tech-unified/5.md","migration_url":"https://registry.npmjs.org/unified"},{"major":"6","status":"eol","released_at":"2017-02-23","snapshot_path":"knowledge/versions/tech-unified/6.md","migration_url":"https://registry.npmjs.org/unified"},{"major":"7","status":"eol","released_at":"2018-05-10","snapshot_path":"knowledge/versions/tech-unified/7.md","migration_url":"https://registry.npmjs.org/unified"},{"major":"8","status":"eol","released_at":"2019-06-25","snapshot_path":"knowledge/versions/tech-unified/8.md","migration_url":"https://registry.npmjs.org/unified"},{"major":"9","status":"eol","released_at":"2020-03-30","snapshot_path":"knowledge/versions/tech-unified/9.md","migration_url":"https://registry.npmjs.org/unified"},{"major":"10","status":"eol","released_at":"2021-07-15","snapshot_path":"knowledge/versions/tech-unified/10.md","migration_url":"https://registry.npmjs.org/unified"},{"major":"11","status":"current","released_at":"2023-08-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: parse, inspect, transform, and serialize content through syntax trees."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:docusaurus
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: tech:gatsby
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists unified version 11.0.5 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/unified", "source_tier": "tier2_registry_advisory", "version_scope": "11.0.5", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 103,856,224 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/unified", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms unified module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/unified","source_tier":"tier2_registry_advisory","version_scope":"11.0.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:unified: maintainer.name, maintainer.type (source: https://registry.npmjs.org/unified).'
    source_url: https://registry.npmjs.org/unified
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:docusaurus for tech:unified: README: "it is used in MDX, Gatsby, Docusaurus, etc." (source: https://raw.githubusercontent.com/unifiedjs/unified/HEAD/readme.md).'
    source_url: https://raw.githubusercontent.com/unifiedjs/unified/HEAD/readme.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:gatsby for tech:unified: README: "it is used in MDX, Gatsby, Docusaurus, etc." (source: https://raw.githubusercontent.com/unifiedjs/unified/HEAD/readme.md).'
    source_url: https://raw.githubusercontent.com/unifiedjs/unified/HEAD/readme.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/unified). npm time: major 1 last published 2015-07-31; major 5 first published 2016-08-21; zero publishes since || npm time: major 2 last publish…'
    source_url: https://registry.npmjs.org/unified
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "unified"
  install_command: "npm install unified"
  module_formats: ["esm"]
maintainer:
  name: remcohaszing
  type: unknown
---

# unified

## Overview
parse, inspect, transform, and serialize content through syntax trees.

## When to use
- You are working on a npm project and need: parse, inspect, transform, and serialize content through syntax trees.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install unified
```

## Configuration and usage
See the upstream documentation at https://unifiedjs.com; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 11.0.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists unified version 11.0.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/unified | 2026-12-12 |
| `ev-002` | Demand evidence: 103,856,224 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/unified | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
