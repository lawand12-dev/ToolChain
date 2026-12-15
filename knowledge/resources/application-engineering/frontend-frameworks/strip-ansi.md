---
schema_version: "2.0.0"
id: "tech:strip-ansi"
record_revision: 3
kind: "library"
name: "strip-ansi"
aliases: []
summary: strip-ansi strips ANSI escape codes from a string, a module in a family that also includes a CLI version and a streaming version.
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "strip-ansi", github_repo: "chalk/strip-ansi"}
links:
  official_site: null
  documentation: "https://github.com/chalk/strip-ansi/blob/HEAD/readme.md"
  repository: "https://github.com/chalk/strip-ansi"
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
  note: "Listed on the npm registry at version 7.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-12-07"},{"major":"1","status":"eol","released_at":"2014-07-23","snapshot_path":"knowledge/versions/tech-strip-ansi/1.md","migration_url":"https://registry.npmjs.org/strip-ansi"},{"major":"2","status":"eol","released_at":"2014-08-13","snapshot_path":"knowledge/versions/tech-strip-ansi/2.md","migration_url":"https://registry.npmjs.org/strip-ansi"},{"major":"3","status":"eol","released_at":"2015-06-30","snapshot_path":"knowledge/versions/tech-strip-ansi/3.md","migration_url":"https://registry.npmjs.org/strip-ansi"},{"major":"4","status":"eol","released_at":"2017-06-20","snapshot_path":"knowledge/versions/tech-strip-ansi/4.md","migration_url":"https://registry.npmjs.org/strip-ansi"},{"major":"5","status":"eol","released_at":"2018-09-29","snapshot_path":"knowledge/versions/tech-strip-ansi/5.md","migration_url":"https://registry.npmjs.org/strip-ansi"},{"major":"6","status":"unknown","released_at":"2019-11-09"},{"major":"7","status":"current","released_at":"2021-04-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Strip ANSI escape codes from a string."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Strip-ansi strips ANSI escape codes from a string in a package whose repository requires Node.js 12 and later ESM releases.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:chalk", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Chalk adds ANSI color codes to terminal strings while strip-ansi removes them, so paired tools handle styled output in CLI pipelines.", "status": "conditional", "evidence_ids": ["ev-008"]}
  - {"target_id": "tech:wrap-ansi", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Both are terminal string utilities used together in CLI text pipelines that handle ANSI-styled strings.", "status": "conditional", "evidence_ids": ["ev-009"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official strip-ansi license file states MIT License terms for the package.", source_url: "https://raw.githubusercontent.com/chalk/strip-ansi/HEAD/license", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official chalk/strip-ansi release v7.2.0 confirms strip-ansi version 7.2.0.", source_url: "https://github.com/chalk/strip-ansi/releases/tag/v7.2.0", source_tier: "tier1_official_primary", version_scope: "7.2.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Strip-ansi strips ANSI escape codes from a string in a package whose repository requires Node.js 12 and later ESM releases.", "source_url": "https://github.com/chalk/strip-ansi", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official strip-ansi package.json at HEAD declares the strip-ansi package.", source_url: "https://raw.githubusercontent.com/chalk/strip-ansi/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official chalk/strip-ansi repository publishes the strip-ansi source code."
    source_url: "https://github.com/chalk/strip-ansi"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official chalk/strip-ansi releases page publishes the 7.x release history used for tracked majors."
    source_url: "https://github.com/chalk/strip-ansi/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/chalk/strip-ansi). README (repository page excerpt): ''Strip ANSI escape codes from a string'' and Usage list includes ''strip-ansi-cli - CLI for this module'' and ''strip-an…'
    source_url: https://github.com/chalk/strip-ansi
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official Chalk repository describes Chalk as a terminal string styling library for CLI output coloring."
    source_url: "https://github.com/chalk/chalk"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official wrap-ansi repository describes wrap-ansi as a tool to wordwrap a string with ANSI escape codes."
    source_url: "https://github.com/chalk/wrap-ansi"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "strip-ansi"
  install_command: "npm install strip-ansi"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# strip-ansi

## Overview
Strip ANSI escape codes from a string.

## When to use
- You are working on a npm project and need: Strip ANSI escape codes from a string.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install strip-ansi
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
- Latest stable recorded at creation: 7.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists strip-ansi version 7.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/strip-ansi | 2026-12-12 |
| `ev-002` | Demand evidence: 743,866,050 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/strip-ansi | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
