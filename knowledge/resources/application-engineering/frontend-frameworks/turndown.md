---
schema_version: "2.0.0"
id: "tech:turndown"
record_revision: 3
kind: "library"
name: "Turndown"
aliases: []
summary: "HTML to Markdown converter for JavaScript."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "turndown", github_repo: "mixmark-io/turndown"}
links:
  official_site: null
  documentation: https://mixmark-io.github.io/turndown
  repository: "https://github.com/mixmark-io/turndown"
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
  note: "Listed on the npm registry at version 7.2.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.2.5","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-06-02"},{"major":"4","status":"eol","released_at":"2017-12-17","snapshot_path":"knowledge/versions/tech-turndown/4.md","migration_url":"https://registry.npmjs.org/turndown"},{"major":"5","status":"eol","released_at":"2018-08-21","snapshot_path":"knowledge/versions/tech-turndown/5.md","migration_url":"https://registry.npmjs.org/turndown"},{"major":"6","status":"unknown","released_at":"2020-03-11"},{"major":"7","status":"current","released_at":"2020-10-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: HTML to Markdown converter for JavaScript."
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
  - target_id: "tech:marked"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Turndown converts HTML into Markdown in JavaScript, while marked compiles Markdown into HTML."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - target_id: "tech:jsdom"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Turndown's Node.js UMD build operates on DOM documents, of the kind jsdom provides in Node.js test and scraping pipelines."
    status: "conditional"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official mixmark-io/turndown release v7.2.5 confirms latest stable version 7.2.5.", source_url: "https://github.com/mixmark-io/turndown/releases/tag/v7.2.5", source_tier: "tier1_official_primary", version_scope: "7.2.5", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official mixmark-io/turndown LICENSE states MIT License terms.", source_url: "https://raw.githubusercontent.com/mixmark-io/turndown/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD lists turndown version 7.2.5 described as a library that converts HTML to Markdown.", source_url: "https://raw.githubusercontent.com/mixmark-io/turndown/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "7.2.5", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mixmark-io/turndown repository contains the turndown source code."
    source_url: "https://github.com/mixmark-io/turndown"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mixmark-io/turndown releases page publishes the 7.x release history."
    source_url: "https://github.com/mixmark-io/turndown/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official documentation for turndown is published at https://mixmark-io.github.io/turndown."
    source_url: "https://mixmark-io.github.io/turndown"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official README states Turndown converts HTML into Markdown with JavaScript and provides UMD builds for Node.js and browser usage."
    source_url: "https://raw.githubusercontent.com/mixmark-io/turndown/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "turndown"
  install_command: "npm install turndown"
  module_formats: ["esm", "cjs"]
maintainer:
  name: domchristie
  type: unknown
---

# Turndown

## Overview
HTML to Markdown converter for JavaScript.

## When to use
- You are working on a npm project and need: HTML to Markdown converter for JavaScript.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install turndown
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
- Latest stable recorded at creation: 7.2.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists turndown version 7.2.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/turndown | 2026-12-12 |
| `ev-002` | Demand evidence: 18,943,768 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/turndown | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
