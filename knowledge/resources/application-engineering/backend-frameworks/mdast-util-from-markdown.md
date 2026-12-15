---
schema_version: "2.0.0"
id: "tech:mdast-util-from-markdown"
record_revision: 3
kind: "library"
name: "mdast-util-from-markdown"
aliases: []
summary: mdast-util-from-markdown is a utility that takes markdown input and turns it into an mdast syntax tree.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "mdast-util-from-markdown", github_repo: "syntax-tree/mdast-util-from-markdown"}
links:
  official_site: null
  documentation: "https://github.com/syntax-tree/mdast-util-from-markdown/blob/HEAD/readme.md"
  repository: "https://github.com/syntax-tree/mdast-util-from-markdown"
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
  note: "Listed on the npm registry at version 2.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.1.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-08-31"},{"major":"1","status":"unknown","released_at":"2021-06-22"},{"major":"2","status":"current","released_at":"2023-07-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: mdast utility to parse markdown."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:micromark
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "mdast-util-from-markdown runs in Node.js markdown processing pipelines."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:remark-parse"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "mdast-util-from-markdown produces mdast trees consumed by the remark ecosystem."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the mdast-util-from-markdown repository states MIT terms.", source_url: "https://github.com/syntax-tree/mdast-util-from-markdown/blob/HEAD/license", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official mdast-util-from-markdown repository README describes mdast-util-from-markdown and its usage.", source_url: "https://github.com/syntax-tree/mdast-util-from-markdown/blob/HEAD/readme.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json manifest in the mdast-util-from-markdown repository declares the mdast-util-from-markdown package.", source_url: "https://github.com/syntax-tree/mdast-util-from-markdown/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official syntax-tree/mdast-util-from-markdown release 2.1.0 confirms mdast-util-from-markdown version 2.1.0 published."
    source_url: "https://github.com/syntax-tree/mdast-util-from-markdown/releases/tag/2.1.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.1.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mdast-util-from-markdown documentation describes using mdast-util-from-markdown."
    source_url: "https://github.com/syntax-tree/mdast-util-from-markdown/blob/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official syntax-tree/mdast-util-from-markdown releases page lists published mdast-util-from-markdown releases."
    source_url: "https://github.com/syntax-tree/mdast-util-from-markdown/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/syntax-tree/mdast-util-from-markdown). README (repository page excerpt): ''This package is a utility that takes markdown input and turns it into an mdast syntax tree.'''
    source_url: https://github.com/syntax-tree/mdast-util-from-markdown
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "mdast-util-from-markdown"
  install_command: "npm install mdast-util-from-markdown"
  module_formats: ["esm"]
maintainer:
  name: wooorm
  type: unknown
---

# mdast-util-from-markdown

## Overview
mdast utility to parse markdown.

## When to use
- You are working on a npm project and need: mdast utility to parse markdown.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install mdast-util-from-markdown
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
- Latest stable recorded at creation: 2.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists mdast-util-from-markdown version 2.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/mdast-util-from-markdown | 2026-12-12 |
| `ev-002` | Demand evidence: 109,471,938 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/mdast-util-from-markdown | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
