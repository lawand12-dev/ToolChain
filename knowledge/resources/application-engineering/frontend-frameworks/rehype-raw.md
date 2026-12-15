---
schema_version: "2.0.0"
id: "tech:rehype-raw"
record_revision: 3
kind: "library"
name: "Rehype Raw"
aliases: []
summary: "Rehype plugin rendering raw HTML in markdown processing."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "rehype-raw", github_repo: "rehypejs/rehype-raw"}
links:
  official_site: null
  documentation: https://unifiedjs.com
  repository: "https://github.com/rehypejs/rehype-raw"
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
  note: "Listed on the npm registry at version 7.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-10-20"},{"major":"2","status":"eol","released_at":"2017-06-19","snapshot_path":"knowledge/versions/tech-rehype-raw/2.md","migration_url":"https://registry.npmjs.org/rehype-raw"},{"major":"3","status":"eol","released_at":"2018-07-19","snapshot_path":"knowledge/versions/tech-rehype-raw/3.md","migration_url":"https://registry.npmjs.org/rehype-raw"},{"major":"4","status":"eol","released_at":"2018-11-17","snapshot_path":"knowledge/versions/tech-rehype-raw/4.md","migration_url":"https://registry.npmjs.org/rehype-raw"},{"major":"5","status":"eol","released_at":"2020-09-29","snapshot_path":"knowledge/versions/tech-rehype-raw/5.md","migration_url":"https://registry.npmjs.org/rehype-raw"},{"major":"6","status":"eol","released_at":"2021-08-02","snapshot_path":"knowledge/versions/tech-rehype-raw/6.md","migration_url":"https://registry.npmjs.org/rehype-raw"},{"major":"7","status":"current","released_at":"2023-08-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Rehype plugin rendering raw HTML in markdown processing."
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
  - target_id: "tech:rehype-sanitize"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "rehype-raw and rehype-sanitize are both rehype plugins used via unified().use(); rehype-raw parses raw HTML nodes again while rehype-sanitize drops HTML not allowed by a schema."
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
  - {id: "ev-001", claim: "Official rehypejs/rehype-raw release 7.0.0 confirms latest stable version 7.0.0.", source_url: "https://github.com/rehypejs/rehype-raw/releases/tag/7.0.0", source_tier: "tier1_official_primary", version_scope: "7.0.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official rehypejs/rehype-raw license file states The MIT License terms.", source_url: "https://raw.githubusercontent.com/rehypejs/rehype-raw/HEAD/license", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD lists rehype-raw version 7.0.0 described as a rehype plugin to parse the tree (and raw nodes) again, licensed MIT.", source_url: "https://raw.githubusercontent.com/rehypejs/rehype-raw/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "7.0.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official rehypejs/rehype-raw repository contains the rehype-raw source code."
    source_url: "https://github.com/rehypejs/rehype-raw"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official rehypejs/rehype-raw releases page publishes the 7.x release history."
    source_url: "https://github.com/rehypejs/rehype-raw/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official readme.md describes rehype-raw as a rehype plugin to parse the tree (and raw nodes) again, used via unified().use(rehypeRaw)."
    source_url: "https://raw.githubusercontent.com/rehypejs/rehype-raw/HEAD/readme.md"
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
  package_name: "rehype-raw"
  install_command: "npm install rehype-raw"
  module_formats: ["esm"]
maintainer:
  name: remcohaszing
  type: unknown
---

# Rehype Raw

## Overview
Rehype plugin rendering raw HTML in markdown processing.

## When to use
- You are working on a npm project and need: Rehype plugin rendering raw HTML in markdown processing.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install rehype-raw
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
- Latest stable recorded at creation: 7.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists rehype-raw version 7.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/rehype-raw | 2026-12-12 |
| `ev-002` | Demand evidence: 36,938,797 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/rehype-raw | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
