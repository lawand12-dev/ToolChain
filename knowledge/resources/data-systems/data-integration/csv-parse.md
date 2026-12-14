---
schema_version: "2.0.0"
id: "tech:csv-parse"
record_revision: 2
kind: "library"
name: "csv-parse"
aliases: []
summary: "CSV parsing implementing the Node.js stream.Transform API."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {npm_package: "csv-parse", github_repo: "adaltas/node-csv"}
links:
  official_site: "https://csv.js.org/parse"
  documentation: https://csv.js.org
  repository: "https://github.com/adaltas/node-csv"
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
  note: "Listed on the npm registry at version 7.0.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.0.3","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-10-25"},{"major":"1","status":"eol","released_at":"2015-08-10","snapshot_path":"knowledge/versions/tech-csv-parse/1.md","migration_url":"https://registry.npmjs.org/csv-parse"},{"major":"2","status":"eol","released_at":"2017-10-20","snapshot_path":"knowledge/versions/tech-csv-parse/2.md","migration_url":"https://registry.npmjs.org/csv-parse"},{"major":"3","status":"eol","released_at":"2018-08-27","snapshot_path":"knowledge/versions/tech-csv-parse/3.md","migration_url":"https://registry.npmjs.org/csv-parse"},{"major":"4","status":"eol","released_at":"2018-11-19","snapshot_path":"knowledge/versions/tech-csv-parse/4.md","migration_url":"https://registry.npmjs.org/csv-parse"},{"major":"5","status":"unknown","released_at":"2021-11-15"},{"major":"6","status":"unknown","released_at":"2025-07-10"},{"major":"7","status":"current","released_at":"2026-06-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: CSV parsing implementing the Node.js stream.Transform API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists csv-parse version 7.0.3 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/csv-parse", "source_tier": "tier2_registry_advisory", "version_scope": "7.0.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 30,584,371 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/csv-parse", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms csv-parse module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/csv-parse","source_tier":"tier2_registry_advisory","version_scope":"7.0.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:csv-parse: maintainer.name, maintainer.type (source: https://registry.npmjs.org/csv-parse).'
    source_url: https://registry.npmjs.org/csv-parse
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:csv-parse: links.documentation (source: https://github.com/adaltas/node-csv).'
    source_url: https://github.com/adaltas/node-csv
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:nodejs for tech:csv-parse: Official CSV Parse Usage page (Context.dev highlight of https://csv.js.org/parse/; the Craft capture for this record was contaminated by a shared browser session and discarded,…'
    source_url: https://csv.js.org/parse/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/csv-parse). npm time: major 0 last published 2015-07-29; major 2 first published 2017-10-20; zero publishes since || npm time: major 1 last publi…'
    source_url: https://registry.npmjs.org/csv-parse
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "csv-parse"
  install_command: "npm install csv-parse"
  module_formats: ["esm", "cjs"]
maintainer:
  name: david
  type: unknown
---

# csv-parse

## Overview
CSV parsing implementing the Node.js stream.Transform API.

## When to use
- You are working on a npm project and need: CSV parsing implementing the Node.js stream.Transform API.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install csv-parse
```

## Configuration and usage
See the upstream documentation at https://csv.js.org/parse; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 7.0.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists csv-parse version 7.0.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/csv-parse | 2026-12-12 |
| `ev-002` | Demand evidence: 30,584,371 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/csv-parse | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
