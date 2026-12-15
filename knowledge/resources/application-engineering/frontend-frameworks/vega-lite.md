---
schema_version: "2.0.0"
id: "tech:vega-lite"
record_revision: 3
kind: "library"
name: "Vega-Lite"
aliases: []
summary: "High-level declarative visualization grammar built on Vega."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "vega-lite", github_repo: "vega/vega-lite"}
links:
  official_site: "https://vega.github.io/vega-lite/"
  documentation: "https://github.com/vega/vega-lite/blob/HEAD/README.md"
  repository: "https://github.com/vega/vega-lite"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.5.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-05-13"},{"major":"1","status":"eol","released_at":"2016-02-23","snapshot_path":"knowledge/versions/tech-vega-lite/1.md","migration_url":"https://registry.npmjs.org/vega-lite"},{"major":"2","status":"eol","released_at":"2017-10-31","snapshot_path":"knowledge/versions/tech-vega-lite/2.md","migration_url":"https://registry.npmjs.org/vega-lite"},{"major":"3","status":"eol","released_at":"2019-03-23","snapshot_path":"knowledge/versions/tech-vega-lite/3.md","migration_url":"https://registry.npmjs.org/vega-lite"},{"major":"4","status":"eol","released_at":"2019-12-07","snapshot_path":"knowledge/versions/tech-vega-lite/4.md","migration_url":"https://registry.npmjs.org/vega-lite"},{"major":"5","status":"unknown","released_at":"2021-02-24"},{"major":"6","status":"current","released_at":"2025-03-28"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: High-level declarative visualization grammar built on Vega."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:vega-embed"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "vega-lite specifications are commonly embedded in pages with vega-embed."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the vega-lite repository states BSD-3-Clause terms.", source_url: "https://github.com/vega/vega-lite/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official vega-lite repository README describes vega-lite and its usage.", source_url: "https://github.com/vega/vega-lite/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json manifest in the vega-lite repository declares the vega-lite package.", source_url: "https://github.com/vega/vega-lite/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official vega/vega-lite releases page lists published vega-lite releases."
    source_url: "https://github.com/vega/vega-lite/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json manifest in the vega-lite repository declares the vega-lite package and its dependencies."
    source_url: "https://github.com/vega/vega-lite/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official vega-lite repository README describes vega-lite usage and integration."
    source_url: "https://github.com/vega/vega-lite/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official vega/vega-lite release v6.5.0 confirms vega-lite version 6.5.0 published."
    source_url: "https://github.com/vega/vega-lite/releases/tag/v6.5.0"
    source_tier: "tier1_official_primary"
    version_scope: "6.5.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "vega-lite"
  install_command: "npm install vega-lite"
  module_formats: ["esm"]
maintainer:
  name: domoritz
  type: unknown
---

# Vega-Lite

## Overview
High-level declarative visualization grammar built on Vega.

## When to use
- You are working on a npm project and need: High-level declarative visualization grammar built on Vega.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install vega-lite
```

## Configuration and usage
See the upstream documentation at https://vega.github.io/vega-lite/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists vega-lite version 6.5.0 under license BSD-3-Clause (accessed 2026-12-12). | registry.npmjs.org/vega-lite | 2026-12-12 |
| `ev-002` | Demand evidence: 2,592,137 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/vega-lite | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
