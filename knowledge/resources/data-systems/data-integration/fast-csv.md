---
schema_version: "2.0.0"
id: "tech:fast-csv"
record_revision: 3
kind: "library"
name: "fast-csv"
aliases: []
summary: Fast-csv is a library for parsing and formatting CSVs or any other delimited value file in Node.
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {npm_package: "fast-csv", github_repo: "C2FO/fast-csv"}
links:
  official_site: "https://c2fo.github.io/fast-csv"
  documentation: "https://github.com/C2FO/fast-csv/blob/HEAD/README.md"
  repository: "https://github.com/C2FO/fast-csv"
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
  note: "Listed on the npm registry at version 5.0.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.0.8","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-09-12"},{"major":"1","status":"eol","released_at":"2016-01-05","snapshot_path":"knowledge/versions/tech-fast-csv/1.md","migration_url":"https://registry.npmjs.org/fast-csv"},{"major":"2","status":"eol","released_at":"2016-04-28","snapshot_path":"knowledge/versions/tech-fast-csv/2.md","migration_url":"https://registry.npmjs.org/fast-csv"},{"major":"3","status":"eol","released_at":"2019-06-11","snapshot_path":"knowledge/versions/tech-fast-csv/3.md","migration_url":"https://registry.npmjs.org/fast-csv"},{"major":"4","status":"eol","released_at":"2019-12-26","snapshot_path":"knowledge/versions/tech-fast-csv/4.md","migration_url":"https://registry.npmjs.org/fast-csv"},{"major":"5","status":"current","released_at":"2024-01-13"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: CSV parser and writer."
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
    evidence_ids: ["ev-005"]
  - target_id: "tech:csv-parse"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both work with CSV in Node.js, while fast-csv parses and formats CSV streams and csv-parse focuses on parsing."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:papaparse"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both parse CSV in JavaScript, while fast-csv targets Node.js streams and Papa Parse also parses CSV in the browser."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official fast-csv LICENSE file states MIT License terms for fast-csv.", source_url: "https://raw.githubusercontent.com/C2FO/fast-csv/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "5.0.8", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Fast-CSV website describes Fast-CSV as a CSV parser and formatter.", source_url: "https://c2fo.github.io/fast-csv/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official fast-csv package.json defines the fast-csv package.", source_url: "https://raw.githubusercontent.com/C2FO/fast-csv/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official C2FO/fast-csv releases page publishes the project versioned release history."
    source_url: "https://github.com/C2FO/fast-csv/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Fast-CSV homepage presents fast-csv as a CSV parser and formatter library for Node.js."
    source_url: "https://c2fo.github.io/fast-csv/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official C2FO/fast-csv releases page lists published releases used to track the current release line."
    source_url: "https://github.com/C2FO/fast-csv/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/C2FO/fast-csv). README: ''Fast-csv is library for parsing and formatting CSVs or any other delimited value file in node.'''
    source_url: https://github.com/C2FO/fast-csv
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: "ev-008"
    claim: "Official node-csv website describes CSV generation, parsing, transformation and serialization for Node.js."
    source_url: "https://csv.js.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Papa Parse website presents Papa Parse as a powerful CSV parser for JavaScript."
    source_url: "https://www.papaparse.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "fast-csv"
  install_command: "npm install fast-csv"
  module_formats: ["cjs"]
maintainer:
  name: dustinsmith1024
  type: unknown
---

# fast-csv

## Overview
CSV parser and writer.

## When to use
- You are working on a npm project and need: CSV parser and writer.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install fast-csv
```

## Configuration and usage
See the upstream documentation at https://c2fo.github.io/fast-csv; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.0.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists fast-csv version 5.0.8 under license MIT (accessed 2026-12-12). | registry.npmjs.org/fast-csv | 2026-12-12 |
| `ev-002` | Demand evidence: 33,894,317 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/fast-csv | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
