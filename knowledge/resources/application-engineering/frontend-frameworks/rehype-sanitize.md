---
schema_version: "2.0.0"
id: "tech:rehype-sanitize"
record_revision: 3
kind: "library"
name: "Rehype Sanitize"
aliases: []
summary: "Rehype plugin sanitizing HTML in processed markdown."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "rehype-sanitize", github_repo: "rehypejs/rehype-sanitize"}
links:
  official_site: null
  documentation: https://unifiedjs.com
  repository: "https://github.com/rehypejs/rehype-sanitize"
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
  note: "Listed on the npm registry at version 6.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.0.0","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2017-02-23"},{"major":"3","status":"eol","released_at":"2019-07-01","snapshot_path":"knowledge/versions/tech-rehype-sanitize/3.md","migration_url":"https://registry.npmjs.org/rehype-sanitize"},{"major":"4","status":"eol","released_at":"2020-08-22","snapshot_path":"knowledge/versions/tech-rehype-sanitize/4.md","migration_url":"https://registry.npmjs.org/rehype-sanitize"},{"major":"5","status":"eol","released_at":"2021-08-01","snapshot_path":"knowledge/versions/tech-rehype-sanitize/5.md","migration_url":"https://registry.npmjs.org/rehype-sanitize"},{"major":"6","status":"current","released_at":"2023-08-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Rehype plugin sanitizing HTML in processed markdown."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:unified
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:rehype-raw"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "rehype-sanitize and rehype-raw are both rehype plugins used via unified().use(); rehype-sanitize drops HTML not allowed by a schema while rehype-raw parses raw HTML nodes again."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - target_id: "tech:hast-util-to-html"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "rehype plugins transform hast HTML trees, which hast-util-to-html can serialize to HTML strings."
    status: "conditional"
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official rehypejs/rehype-sanitize release 6.0.0 confirms latest stable version 6.0.0.", source_url: "https://github.com/rehypejs/rehype-sanitize/releases/tag/6.0.0", source_tier: "tier1_official_primary", version_scope: "6.0.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official rehypejs/rehype-sanitize license file states The MIT License terms.", source_url: "https://raw.githubusercontent.com/rehypejs/rehype-sanitize/HEAD/license", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD lists rehype-sanitize version 6.0.0 described as a rehype plugin to sanitize HTML, licensed MIT.", source_url: "https://raw.githubusercontent.com/rehypejs/rehype-sanitize/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "6.0.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official rehypejs/rehype-sanitize repository contains the rehype-sanitize source code."
    source_url: "https://github.com/rehypejs/rehype-sanitize"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official rehypejs/rehype-sanitize releases page publishes the 6.x release history."
    source_url: "https://github.com/rehypejs/rehype-sanitize/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official readme.md describes rehype-sanitize as a rehype plugin to sanitize HTML, used via unified().use(rehypeSanitize)."
    source_url: "https://raw.githubusercontent.com/rehypejs/rehype-sanitize/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "The official unified site at unifiedjs.com documents the unified ecosystem that rehype plugins plug into."
    source_url: "https://unifiedjs.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "rehype-sanitize"
  install_command: "npm install rehype-sanitize"
  module_formats: ["esm"]
maintainer:
  name: remcohaszing
  type: unknown
---

# Rehype Sanitize

## Overview
Rehype plugin sanitizing HTML in processed markdown.

## When to use
- You are working on a npm project and need: Rehype plugin sanitizing HTML in processed markdown.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install rehype-sanitize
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
- Latest stable recorded at creation: 6.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists rehype-sanitize version 6.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/rehype-sanitize | 2026-12-12 |
| `ev-002` | Demand evidence: 26,965,429 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/rehype-sanitize | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
