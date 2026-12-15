---
schema_version: "2.0.0"
id: "tech:xlsx"
record_revision: 3
kind: "library"
name: "SheetJS CE"
aliases: []
summary: "SheetJS spreadsheet library reading and writing workbook formats."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "xlsx", github_repo: "SheetJS/sheetjs"}
links:
  official_site: "https://sheetjs.com/"
  documentation: "https://docs.sheetjs.com/docs/getting-started/installation/nodejs/"
  repository: "https://github.com/SheetJS/sheetjs"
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
  note: "Listed on the npm registry at version 0.18.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.18.5", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2013-12-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: SheetJS spreadsheet library reading and writing workbook formats."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: "tech:exceljs"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both read and write Excel workbooks in JavaScript; SheetJS CE parses spreadsheet formats while ExcelJS manages xlsx and csv workbooks."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
  - target_id: "tech:papaparse"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both parse tabular data in JavaScript; SheetJS CE handles spreadsheet workbooks while Papa Parse focuses on CSV parsing."
    status: "conditional"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official SheetJS LICENSE file states Apache License 2.0 terms for the repository.", source_url: "https://raw.githubusercontent.com/SheetJS/sheetjs/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official SheetJS/sheetjs release v0.18.5 confirms xlsx version 0.18.5.", source_url: "https://github.com/SheetJS/sheetjs/releases/tag/v0.18.5", source_tier: "tier1_official_primary", version_scope: "0.18.5", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official SheetJS package.json at HEAD declares the xlsx package, a SheetJS spreadsheet data parser and writer.", source_url: "https://raw.githubusercontent.com/SheetJS/sheetjs/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official SheetJS/sheetjs releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/SheetJS/sheetjs/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official SheetJS NodeJS installation documentation covers installing SheetJS CE in Node.js projects."
    source_url: "https://docs.sheetjs.com/docs/getting-started/installation/nodejs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official ExcelJS repository describes ExcelJS as an Excel workbook manager to read and write xlsx and csv files."
    source_url: "https://github.com/exceljs/exceljs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Papa Parse repository describes Papa Parse as a fast CSV parser for the browser."
    source_url: "https://github.com/mholt/PapaParse"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "xlsx"
  install_command: "npm install xlsx"
  module_formats: ["esm", "cjs"]
maintainer:
  name: s5s
  type: unknown
---

# SheetJS CE

## Overview
SheetJS spreadsheet library reading and writing workbook formats.

## When to use
- You are working on a npm project and need: SheetJS spreadsheet library reading and writing workbook formats.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install xlsx
```

## Configuration and usage
See the upstream documentation at https://sheetjs.com/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.18.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists xlsx version 0.18.5 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/xlsx | 2026-12-12 |
| `ev-002` | Demand evidence: 14,443,906 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/xlsx | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
