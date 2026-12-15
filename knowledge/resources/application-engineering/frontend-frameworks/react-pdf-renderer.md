---
schema_version: "2.0.0"
id: "tech:react-pdf-renderer"
record_revision: 3
kind: "library"
name: "React PDF Renderer"
aliases: []
summary: "React renderer for generating PDF documents declaratively."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@react-pdf/renderer", github_repo: "diegomura/react-pdf"}
links:
  official_site: null
  documentation: https://react-pdf.org
  repository: "https://github.com/diegomura/react-pdf"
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
  note: "Listed on the npm registry at version 4.9.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.9.2","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2018-12-06"},{"major":"2","status":"eol","released_at":"2021-04-06","snapshot_path":"knowledge/versions/tech-react-pdf-renderer/2.md","migration_url":"https://registry.npmjs.org/%40react-pdf%2Frenderer"},{"major":"3","status":"unknown","released_at":"2022-08-30"},{"major":"4","status":"current","released_at":"2024-09-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React renderer for generating PDF documents declaratively."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:react-pdf"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "The @react-pdf/renderer package creates PDF documents declared in React, while the react-pdf viewer package displays existing PDFs in the browser using PDF.js."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - target_id: "tech:pdf-lib"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both create PDF files in JavaScript; @react-pdf/renderer declares documents with React components while pdf-lib uses an imperative document API."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official diegomura/react-pdf release @react-pdf/renderer@4.9.2 confirms latest stable version 4.9.2.", source_url: "https://github.com/diegomura/react-pdf/releases/tag/%40react-pdf%2Frenderer%404.9.2", source_tier: "tier1_official_primary", version_scope: "4.9.2", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official diegomura/react-pdf LICENSE states MIT License terms.", source_url: "https://raw.githubusercontent.com/diegomura/react-pdf/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official packages/renderer README describes a React renderer for creating PDF files on the browser and server.", source_url: "https://raw.githubusercontent.com/diegomura/react-pdf/HEAD/packages/renderer/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official diegomura/react-pdf repository contains the @react-pdf/renderer source code."
    source_url: "https://github.com/diegomura/react-pdf"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official diegomura/react-pdf releases page publishes the 4.x release history."
    source_url: "https://github.com/diegomura/react-pdf/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official packages/renderer/package.json at HEAD lists @react-pdf/renderer version 4.9.2 with peerDependencies react ^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0."
    source_url: "https://raw.githubusercontent.com/diegomura/react-pdf/HEAD/packages/renderer/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.9.2"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official documentation for @react-pdf/renderer is published at https://react-pdf.org."
    source_url: "https://react-pdf.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@react-pdf/renderer"
  install_command: "npm install @react-pdf/renderer"
  module_formats: ["esm"]
maintainer:
  name: diegomura
  type: unknown
---

# React PDF Renderer

## Overview
React renderer for generating PDF documents declaratively.

## When to use
- You are working on a npm project and need: React renderer for generating PDF documents declaratively.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @react-pdf/renderer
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
- Latest stable recorded at creation: 4.9.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @react-pdf/renderer version 4.9.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@react-pdf%2frenderer | 2026-12-12 |
| `ev-002` | Demand evidence: 10,660,503 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@react-pdf/renderer | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
