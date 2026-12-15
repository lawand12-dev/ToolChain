---
schema_version: "2.0.0"
id: "tech:pdf-lib"
record_revision: 3
kind: "library"
name: "pdf-lib"
aliases: []
summary: "Create and modify PDF documents in any JavaScript environment without external dependencies."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: [open-source]
external_ids: {npm_package: "pdf-lib", github_repo: "Hopding/pdf-lib"}
links:
  official_site: "https://pdf-lib.js.org/"
  documentation: "https://pdf-lib.js.org/docs/api"
  repository: "https://github.com/Hopding/pdf-lib"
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
  note: "Listed on the npm registry at version 1.17.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.17.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2017-09-04"}, {major: "1", status: "current", released_at: "2019-07-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Create and modify PDF documents in any JavaScript environment without external dependencies."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pdf-lib ships CJS and ESM entry points (main/module) for Node.js import."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:pdfmake"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "pdf-lib creates and modifies PDF files programmatically while pdfmake generates PDFs from document definitions in JavaScript."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Hopding/pdf-lib LICENSE.md states MIT license terms under Andrew Dillon copyright.", source_url: "https://raw.githubusercontent.com/Hopding/pdf-lib/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pdf-lib package.json describes pdf-lib as creating and modifying PDF files with JavaScript.", source_url: "https://raw.githubusercontent.com/Hopding/pdf-lib/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pdf-lib package.json sets main cjs/index.js and module es/index.js entry points for pdf-lib.", source_url: "https://raw.githubusercontent.com/Hopding/pdf-lib/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pdf-lib package.json lists author Andrew Dillon for pdf-lib."
    source_url: "https://raw.githubusercontent.com/Hopding/pdf-lib/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pdf-lib package.json declares dependency tslib ^1.11.1 for pdf-lib."
    source_url: "https://raw.githubusercontent.com/Hopding/pdf-lib/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pdfmake GitHub repository describes pdfmake as client/server side PDF printing in pure JavaScript."
    source_url: "https://github.com/bpampuch/pdfmake"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "pdf-lib"
  install_command: "npm install pdf-lib"
  module_formats: ["esm", "cjs"]
maintainer:
  name: hopding
  type: unknown
---

# pdf-lib

## Overview
Create and modify PDF documents in any JavaScript environment without external dependencies.

## When to use
- You are working on a npm project and need: Create and modify PDF documents in any JavaScript environment without external dependencies.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install pdf-lib
```

## Configuration and usage
See the upstream documentation at https://pdf-lib.js.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.17.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists pdf-lib version 1.17.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/pdf-lib | 2026-12-12 |
| `ev-002` | Demand evidence: 38,237,995 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/pdf-lib | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
