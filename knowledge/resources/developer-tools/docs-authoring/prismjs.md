---
schema_version: "2.0.0"
id: "tech:prismjs"
record_revision: 3
kind: "library"
name: "prismjs"
aliases: []
summary: "Lightweight, robust, elegant syntax highlighting."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {npm_package: "prismjs", github_repo: "PrismJS/prism"}
links:
  official_site: null
  documentation: https://prismjs.com
  repository: "https://github.com/PrismJS/prism"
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
  note: "Listed on the npm registry at version 1.30.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.30.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-05-13"},{"major":"1","status":"current","released_at":"2015-10-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Lightweight, robust, elegant syntax highlighting."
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
    evidence_ids: ["ev-007"]
  - target_id: "tech:highlight-js"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Prism and highlight.js are both JavaScript syntax highlighting libraries; Prism uses a plugin-based grammar system while highlight.js focuses on autodetection."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - target_id: "tech:pygments"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Prism highlights syntax in browsers and Node.js while Pygments is a Python syntax-highlighting package used by documentation generators."
    status: "conditional"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official PrismJS/prism release v1.30.0 confirms latest stable version 1.30.0.", source_url: "https://github.com/PrismJS/prism/releases/tag/v1.30.0", source_tier: "tier1_official_primary", version_scope: "1.30.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official PrismJS/prism LICENSE states MIT LICENSE terms.", source_url: "https://raw.githubusercontent.com/PrismJS/prism/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD lists name prismjs with description Lightweight, robust, elegant syntax highlighting.", source_url: "https://raw.githubusercontent.com/PrismJS/prism/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official PrismJS/prism repository contains the prismjs source code."
    source_url: "https://github.com/PrismJS/prism"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official PrismJS/prism releases page publishes the 1.x release history."
    source_url: "https://github.com/PrismJS/prism/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official documentation for prismjs is published at https://prismjs.com."
    source_url: "https://prismjs.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official README states Prism is a lightweight, robust, and elegant syntax highlighting library that runs on Node.js versions."
    source_url: "https://raw.githubusercontent.com/PrismJS/prism/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "prismjs"
  install_command: "npm install prismjs"
  module_formats: ["cjs"]
maintainer:
  name: leaverou
  type: unknown
---

# prismjs

## Overview
Lightweight, robust, elegant syntax highlighting.

## When to use
- You are working on a npm project and need: Lightweight, robust, elegant syntax highlighting.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install prismjs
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
- Latest stable recorded at creation: 1.30.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists prismjs version 1.30.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/prismjs | 2026-12-12 |
| `ev-002` | Demand evidence: 53,402,294 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/prismjs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
