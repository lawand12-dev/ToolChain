---
schema_version: "2.0.0"
id: "tech:hast-util-to-html"
record_revision: 3
kind: "library"
name: "hast-util-to-html"
aliases: []
summary: hast-util-to-html is a utility that turns a hast tree into a string of HTML, serializing hast as HTML.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "hast-util-to-html", github_repo: "syntax-tree/hast-util-to-html"}
links:
  official_site: null
  documentation: https://unifiedjs.com
  repository: "https://github.com/syntax-tree/hast-util-to-html"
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
  note: "Listed on the npm registry at version 9.0.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.0.7","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-06-18"},{"major":"2","status":"eol","released_at":"2016-07-03","snapshot_path":"knowledge/versions/tech-hast-util-to-html/2.md","migration_url":"https://registry.npmjs.org/hast-util-to-html"},{"major":"3","status":"eol","released_at":"2016-11-06","snapshot_path":"knowledge/versions/tech-hast-util-to-html/3.md","migration_url":"https://registry.npmjs.org/hast-util-to-html"},{"major":"4","status":"eol","released_at":"2018-07-17","snapshot_path":"knowledge/versions/tech-hast-util-to-html/4.md","migration_url":"https://registry.npmjs.org/hast-util-to-html"},{"major":"5","status":"eol","released_at":"2018-11-07","snapshot_path":"knowledge/versions/tech-hast-util-to-html/5.md","migration_url":"https://registry.npmjs.org/hast-util-to-html"},{"major":"6","status":"eol","released_at":"2019-05-29","snapshot_path":"knowledge/versions/tech-hast-util-to-html/6.md","migration_url":"https://registry.npmjs.org/hast-util-to-html"},{"major":"7","status":"eol","released_at":"2020-01-16","snapshot_path":"knowledge/versions/tech-hast-util-to-html/7.md","migration_url":"https://registry.npmjs.org/hast-util-to-html"},{"major":"8","status":"unknown","released_at":"2021-05-01"},{"major":"9","status":"current","released_at":"2023-08-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: hast utility to serialize to HTML."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: requires
    status: conditional
    evidence_ids: ["ev-008"]
  - target_id: "tech:unified"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "hast-util-to-html turns a hast tree into a string of HTML within the unified ecosystem."
    status: "verified"
    evidence_ids: ["ev-009"]
  - target_id: "tech:remark-gfm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "hast-util-to-html serializes hast trees produced through unified remark and rehype pipelines into HTML strings."
    status: "conditional"
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official syntax-tree/hast-util-to-html release 9.0.7 confirms hast-util-to-html version 9.0.7.", source_url: "https://github.com/syntax-tree/hast-util-to-html/releases/tag/9.0.7", source_tier: "tier1_official_primary", version_scope: "9.0.7", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official syntax-tree/hast-util-to-html README presents the hast-util-to-html project.", source_url: "https://raw.githubusercontent.com/syntax-tree/hast-util-to-html/HEAD/readme.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official syntax-tree/hast-util-to-html release 9.0.7 confirms hast-util-to-html version 9.0.7.", source_url: "https://github.com/syntax-tree/hast-util-to-html/releases/tag/9.0.7", source_tier: "tier1_official_primary", version_scope: "9.0.7", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official syntax-tree/hast-util-to-html repository contains the hast-util-to-html source code and project files."
    source_url: "https://github.com/syntax-tree/hast-util-to-html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official syntax-tree/hast-util-to-html repository presents the hast-util-to-html project and its source code."
    source_url: "https://github.com/syntax-tree/hast-util-to-html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official syntax-tree/hast-util-to-html releases page lists versioned releases of hast-util-to-html."
    source_url: "https://github.com/syntax-tree/hast-util-to-html/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/syntax-tree/hast-util-to-html). README: ''utility to serialize hast as HTML'' and ''This package is a utility that turns a hast tree into a string of HTML.'''
    source_url: https://github.com/syntax-tree/hast-util-to-html
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official syntax-tree/hast-util-to-html README states the package is ESM only and is installed with npm in Node.js."
    source_url: "https://github.com/syntax-tree/hast-util-to-html/blob/main/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official unifiedjs/unified repository presents unified."
    source_url: "https://github.com/unifiedjs/unified"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official remarkjs/remark-gfm repository presents remark-gfm."
    source_url: "https://github.com/remarkjs/remark-gfm"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "hast-util-to-html"
  install_command: "npm install hast-util-to-html"
  module_formats: ["esm"]
maintainer:
  name: wooorm
  type: unknown
---

# hast-util-to-html

## Overview
hast utility to serialize to HTML.

## When to use
- You are working on a npm project and need: hast utility to serialize to HTML.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install hast-util-to-html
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
- Latest stable recorded at creation: 9.0.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists hast-util-to-html version 9.0.7 under license MIT (accessed 2026-12-12). | registry.npmjs.org/hast-util-to-html | 2026-12-12 |
| `ev-002` | Demand evidence: 50,913,733 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/hast-util-to-html | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
