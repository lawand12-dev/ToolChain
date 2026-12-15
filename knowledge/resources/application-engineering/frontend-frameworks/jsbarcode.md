---
schema_version: "2.0.0"
id: "tech:jsbarcode"
record_revision: 3
kind: "library"
name: "Jsbarcode"
aliases: []
summary: "JsBarcode barcode generator for web applications."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "jsbarcode", github_repo: "lindell/JsBarcode"}
links:
  official_site: null
  documentation: "https://github.com/lindell/JsBarcode/blob/HEAD/README.md"
  repository: "https://github.com/lindell/JsBarcode"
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
  note: "Listed on the npm registry at version 3.12.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.12.3","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2016-02-24"},{"major":"3","status":"current","released_at":"2016-04-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: JsBarcode barcode generator for web applications."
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
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:qrcode"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both generate scannable codes in JavaScript, while JsBarcode generates barcodes and node-qrcode generates QR codes."
    status: "conditional"
    evidence_ids: ["ev-007"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "JsBarcode is used from browser and Node.js JavaScript and TypeScript projects."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official JsBarcode MIT-LICENSE.txt file states MIT License terms for JsBarcode.", source_url: "https://raw.githubusercontent.com/lindell/JsBarcode/HEAD/MIT-LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "3.12.3", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official JsBarcode package.json describes JsBarcode as a customizable barcode generator with support for multiple barcode formats.", source_url: "https://raw.githubusercontent.com/lindell/JsBarcode/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "3.12.3", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official JsBarcode package.json defines jsbarcode version 3.12.3 with MIT license metadata.", source_url: "https://raw.githubusercontent.com/lindell/JsBarcode/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "3.12.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official lindell/JsBarcode releases page publishes the project versioned release history."
    source_url: "https://github.com/lindell/JsBarcode/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official JsBarcode README states JsBarcode works in browsers and with Node.js."
    source_url: "https://raw.githubusercontent.com/lindell/JsBarcode/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official lindell/JsBarcode releases page lists published releases used to track the current release line."
    source_url: "https://github.com/lindell/JsBarcode/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official soldair/node-qrcode repository publishes the node-qrcode source code."
    source_url: "https://github.com/soldair/node-qrcode"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official TypeScript website presents TypeScript as JavaScript with syntax for types."
    source_url: "https://www.typescriptlang.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "jsbarcode"
  install_command: "npm install jsbarcode"
  module_formats: ["cjs"]
maintainer:
  name: lindell
  type: unknown
---

# Jsbarcode

## Overview
JsBarcode barcode generator for web applications.

## When to use
- You are working on a npm project and need: JsBarcode barcode generator for web applications.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install jsbarcode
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
- Latest stable recorded at creation: 3.12.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists jsbarcode version 3.12.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/jsbarcode | 2026-12-12 |
| `ev-002` | Demand evidence: 2,772,644 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/jsbarcode | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
