---
schema_version: "2.0.0"
id: "tech:micromark"
record_revision: 3
kind: "library"
name: "micromark"
aliases: []
summary: "small commonmark compliant markdown parser with positional info and concrete tokens."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "micromark", github_repo: "micromark/micromark"}
links:
  official_site: null
  documentation: https://github.com/micromark/micromark/tree/main#readme
  repository: "https://github.com/micromark/micromark"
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
  note: "Listed on the npm registry at version 4.0.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.0.3","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-11-29"},{"major":"2","status":"eol","released_at":"2020-08-20","snapshot_path":"knowledge/versions/tech-micromark/2.md","migration_url":"https://registry.npmjs.org/micromark"},{"major":"3","status":"unknown","released_at":"2021-06-22"},{"major":"4","status":"current","released_at":"2023-06-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: small commonmark compliant markdown parser with positional info and concrete tokens."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:commonmark
    relation: works_with
    conditions: "micromark is a CommonMark-compliant markdown parser producing positional info and concrete tokens."
    status: verified
    evidence_ids: ["ev-003"]
  - target_id: tech:remark-parse
    relation: alternative_to
    conditions: "Both parse markdown in the remark ecosystem; micromark produces concrete tokens while remark-parse builds the mdast tree used by remark."
    status: conditional
    evidence_ids: ["ev-003", "ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official micromark/micromark license file states the MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/micromark/micromark/HEAD/packages/micromark/license", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official micromark/micromark release 4.0.3 confirms version 4.0.3 of micromark is published.", source_url: "https://github.com/micromark/micromark/releases/tag/4.0.3", source_tier: "tier1_official_primary", version_scope: "4.0.3", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official micromark package README presents micromark as a small CommonMark-compliant markdown parser with positional info and concrete tokens.", source_url: "https://raw.githubusercontent.com/micromark/micromark/HEAD/packages/micromark/readme.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official micromark/micromark repository is the source repository for the micromark markdown parser."
    source_url: "https://github.com/micromark/micromark"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official micromark/micromark releases page publishes the 4.x release history for micromark."
    source_url: "https://github.com/micromark/micromark/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official micromark/micromark tags page lists the 4.0.3 tag for micromark."
    source_url: "https://github.com/micromark/micromark/tags"
    source_tier: "tier1_official_primary"
    version_scope: "4.0.3"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official remark-parse package in the remarkjs/remark monorepo presents remark-parse as a remark plugin for parsing markdown input."
    source_url: "https://github.com/remarkjs/remark/tree/main/packages/remark-parse"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "micromark"
  install_command: "npm install micromark"
  module_formats: ["esm"]
maintainer:
  name: wooorm
  type: unknown
---

# micromark

## Overview
small commonmark compliant markdown parser with positional info and concrete tokens.

## When to use
- You are working on a npm project and need: small commonmark compliant markdown parser with positional info and concrete tokens.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install micromark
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
- Latest stable recorded at creation: 4.0.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists micromark version 4.0.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/micromark | 2026-12-12 |
| `ev-002` | Demand evidence: 108,920,256 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/micromark | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
