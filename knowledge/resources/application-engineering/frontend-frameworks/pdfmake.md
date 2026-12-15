---
schema_version: "2.0.0"
id: "tech:pdfmake"
record_revision: 3
kind: "library"
name: "Pdfmake"
aliases: []
summary: "Client and server PDF generation library using document definitions."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "pdfmake", github_repo: "bpampuch/pdfmake"}
links:
  official_site: null
  documentation: "https://github.com/bpampuch/pdfmake/blob/HEAD/README.md"
  repository: "https://github.com/bpampuch/pdfmake"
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
  note: "Listed on the npm registry at version 0.3.16 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.3.16", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2014-03-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Client and server PDF generation library using document definitions."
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
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: "tech:jspdf"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "pdfmake builds PDFs from document definitions in pure JavaScript while jsPDF generates PDFs client-side by drawing content programmatically."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:pdf-lib"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "pdfmake generates PDFs from document definitions for client and server while pdf-lib creates and modifies PDF files programmatically."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official bpampuch/pdfmake LICENSE states MIT license terms under bpampuch and liborm85 copyright notices.", source_url: "https://raw.githubusercontent.com/bpampuch/pdfmake/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pdfmake package.json describes pdfmake as client/server side PDF printing in pure JavaScript.", source_url: "https://raw.githubusercontent.com/bpampuch/pdfmake/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pdfmake package.json sets main js/pdfmake.node.cjs for the pdfmake Node entry point.", source_url: "https://raw.githubusercontent.com/bpampuch/pdfmake/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pdfmake package.json lists author Bartek Pampuch for pdfmake."
    source_url: "https://raw.githubusercontent.com/bpampuch/pdfmake/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pdfmake README describes pdfmake as a PDF document generation library for Node.js and browsers written in pure JavaScript."
    source_url: "https://raw.githubusercontent.com/bpampuch/pdfmake/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pdf-lib GitHub repository describes creating and modifying PDF documents with JavaScript."
    source_url: "https://github.com/Hopding/pdf-lib"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official jsPDF GitHub repository describes a JavaScript library for generating PDF documents on the client side."
    source_url: "https://github.com/parallax/jsPDF"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "pdfmake"
  install_command: "npm install pdfmake"
  module_formats: ["cjs"]
maintainer:
  name: bpampuch
  type: unknown
---

# Pdfmake

## Overview
Client and server PDF generation library using document definitions.

## When to use
- You are working on a npm project and need: Client and server PDF generation library using document definitions.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install pdfmake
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
- Latest stable recorded at creation: 0.3.16 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists pdfmake version 0.3.16 under license MIT (accessed 2026-12-12). | registry.npmjs.org/pdfmake | 2026-12-12 |
| `ev-002` | Demand evidence: 5,792,251 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/pdfmake | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
