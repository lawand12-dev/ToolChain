---
schema_version: "2.0.0"
id: "tech:validator"
record_revision: 2
kind: "library"
name: "validator"
aliases: []
summary: 'validator.js is a library of string validators and sanitizers: it validates and sanitizes strings only, including checks such as isEmail, usable server-side and client-side.'
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["open-source"]
external_ids: {npm_package: "validator", github_repo: "validatorjs/validator"}
links:
  official_site: null
  documentation: https://github.com/validatorjs/validator.js
  repository: "https://github.com/validatorjs/validator"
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
  note: "Listed on the npm registry at version 13.15.35 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"13.15.35","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-01-04"},{"major":"1","status":"eol","released_at":"2013-04-15","snapshot_path":"knowledge/versions/tech-validator/1.md","migration_url":"https://registry.npmjs.org/validator"},{"major":"2","status":"eol","released_at":"2013-10-31","snapshot_path":"knowledge/versions/tech-validator/2.md","migration_url":"https://registry.npmjs.org/validator"},{"major":"3","status":"eol","released_at":"2014-01-08","snapshot_path":"knowledge/versions/tech-validator/3.md","migration_url":"https://registry.npmjs.org/validator"},{"major":"4","status":"eol","released_at":"2015-07-31","snapshot_path":"knowledge/versions/tech-validator/4.md","migration_url":"https://registry.npmjs.org/validator"},{"major":"5","status":"eol","released_at":"2016-02-21","snapshot_path":"knowledge/versions/tech-validator/5.md","migration_url":"https://registry.npmjs.org/validator"},{"major":"6","status":"eol","released_at":"2016-09-27","snapshot_path":"knowledge/versions/tech-validator/6.md","migration_url":"https://registry.npmjs.org/validator"},{"major":"7","status":"eol","released_at":"2017-02-25","snapshot_path":"knowledge/versions/tech-validator/7.md","migration_url":"https://registry.npmjs.org/validator"},{"major":"8","status":"eol","released_at":"2017-07-07","snapshot_path":"knowledge/versions/tech-validator/8.md","migration_url":"https://registry.npmjs.org/validator"},{"major":"9","status":"eol","released_at":"2017-09-29","snapshot_path":"knowledge/versions/tech-validator/9.md","migration_url":"https://registry.npmjs.org/validator"},{"major":"10","status":"eol","released_at":"2018-05-03","snapshot_path":"knowledge/versions/tech-validator/10.md","migration_url":"https://registry.npmjs.org/validator"},{"major":"11","status":"unknown","released_at":"2019-05-23"},{"major":"12","status":"unknown","released_at":"2019-10-27"},{"major":"13","status":"current","released_at":"2020-03-20"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: String validation and sanitization."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:express-validator
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists validator version 13.15.35 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/validator", "source_tier": "tier2_registry_advisory", "version_scope": "13.15.35", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 39,111,932 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/validator", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms validator module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/validator","source_tier":"tier2_registry_advisory","version_scope":"13.15.35","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:validator: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/validator).'
    source_url: https://registry.npmjs.org/validator
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/validator). npm time: major 0 last published 2013-04-08; major 4 first published 2015-07-31; zero publishes since || npm time: major 1 last publi…'
    source_url: https://registry.npmjs.org/validator
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:express-validator for tech:validator: Target-side (express-validator docs): ''express-validator is a set of express.js middlewares that wraps the extensive collection of validators and sanitizers offered by…'
    source_url: https://express-validator.github.io/docs/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/validatorjs/validator.js). README: ''A library of string validators and sanitizers.''; ''This library validates and sanitizes strings only.''; server-side and client-side us…'
    source_url: https://github.com/validatorjs/validator.js
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "validator"
  install_command: "npm install validator"
  module_formats: ["cjs"]
maintainer:
  name: cohara87
  type: unknown
---

# validator

## Overview
String validation and sanitization.

## When to use
- You are working on a npm project and need: String validation and sanitization.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install validator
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
- Latest stable recorded at creation: 13.15.35 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists validator version 13.15.35 under license MIT (accessed 2026-12-12). | registry.npmjs.org/validator | 2026-12-12 |
| `ev-002` | Demand evidence: 39,111,932 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/validator | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
