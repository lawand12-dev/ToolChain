---
schema_version: "2.0.0"
id: "tech:json2csv"
record_revision: 2
kind: "library"
name: "JSON2CSV"
aliases: []
summary: "JSON to CSV converter for JavaScript objects."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "json2csv", github_repo: "zemirco/json2csv"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/zemirco/json2csv"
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
  note: "Listed on the npm registry at version 6.0.0-alpha.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.0.0-alpha.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-05-11"},{"major":"1","status":"eol","released_at":"2012-10-24","snapshot_path":"knowledge/versions/tech-json2csv/1.md","migration_url":"https://registry.npmjs.org/json2csv"},{"major":"2","status":"eol","released_at":"2013-03-04","snapshot_path":"knowledge/versions/tech-json2csv/2.md","migration_url":"https://registry.npmjs.org/json2csv"},{"major":"3","status":"eol","released_at":"2015-10-22","snapshot_path":"knowledge/versions/tech-json2csv/3.md","migration_url":"https://registry.npmjs.org/json2csv"},{"major":"4","status":"eol","released_at":"2018-02-27","snapshot_path":"knowledge/versions/tech-json2csv/4.md","migration_url":"https://registry.npmjs.org/json2csv"},{"major":"5","status":"unknown","released_at":"2020-03-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: JSON to CSV converter for JavaScript objects."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists json2csv version 6.0.0-alpha.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/json2csv", "source_tier": "tier2_registry_advisory", "version_scope": "6.0.0-alpha.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,358,328 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/json2csv", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms json2csv module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/json2csv","source_tier":"tier2_registry_advisory","version_scope":"6.0.0-alpha.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:json2csv: maintainer.name, maintainer.type (source: https://registry.npmjs.org/json2csv).'
    source_url: https://registry.npmjs.org/json2csv
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:json2csv: npm registry dependencies of json2csv@5.0.7: ^6.1.0 (source: https://registry.npmjs.org/json2csv).'
    source_url: https://registry.npmjs.org/json2csv
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/json2csv). npm time: major 0 last published 2012-10-22; major 3 first published 2015-10-22; zero publishes since || npm time: major 1 last publis…'
    source_url: https://registry.npmjs.org/json2csv
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "json2csv"
  install_command: "npm install json2csv"
  module_formats: ["esm", "cjs"]
maintainer:
  name: zemirco
  type: unknown
---

# JSON2CSV

## Overview
JSON to CSV converter for JavaScript objects.

## When to use
- You are working on a npm project and need: JSON to CSV converter for JavaScript objects.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install json2csv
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
- Latest stable recorded at creation: 6.0.0-alpha.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists json2csv version 6.0.0-alpha.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/json2csv | 2026-12-12 |
| `ev-002` | Demand evidence: 2,358,328 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/json2csv | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
