---
schema_version: "2.0.0"
id: "tech:consola"
record_revision: 3
kind: "library"
name: "consola"
aliases: []
summary: consola is an elegant console wrapper that is easy to use, with fancy output fallback for minimal environments and a consistent command line interface experience.
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "consola", github_repo: "unjs/consola"}
links:
  official_site: null
  documentation: "https://github.com/unjs/consola/blob/HEAD/README.md"
  repository: "https://github.com/unjs/consola"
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
  note: "Listed on the npm registry at version 3.4.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.4.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-03-31"},{"major":"1","status":"eol","released_at":"2018-03-31","snapshot_path":"knowledge/versions/tech-consola/1.md","migration_url":"https://registry.npmjs.org/consola"},{"major":"2","status":"eol","released_at":"2018-11-02","snapshot_path":"knowledge/versions/tech-consola/2.md","migration_url":"https://registry.npmjs.org/consola"},{"major":"3","status":"current","released_at":"2023-04-11"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Elegant Console Wrapper."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nuxt
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: "tech:pino"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Consola wraps console output for CLI tools, while pino provides structured JSON logging for Node.js services."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-008"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Consola runs as a logger in Node.js applications."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in unjs/consola states MIT license terms for consola.", source_url: "https://raw.githubusercontent.com/unjs/consola/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "3.4.2", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in unjs/consola describes Consola as an elegant console wrapper.", source_url: "https://raw.githubusercontent.com/unjs/consola/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json in unjs/consola at HEAD lists the consola package manifest including its entry points.", source_url: "https://raw.githubusercontent.com/unjs/consola/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "3.4.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official unjs/consola repository is the project home of consola."
    source_url: "https://github.com/unjs/consola"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official unjs/consola releases page publishes the version release history for consola."
    source_url: "https://github.com/unjs/consola/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/unjs/consola). README: ''Elegant Console Wrapper'' and ''Easy to use'' ''Fancy output with fallback for minimal environments'' ''Consistent command line interface (CLI) experie…'
    source_url: https://github.com/unjs/consola
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official Nuxt Kit logging documentation states Nuxt returns a logger instance that uses consola."
    source_url: "https://nuxt.com/docs/4.x/api/kit/logging"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pino site is the project home of pino."
    source_url: "https://getpino.io"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Node.js site is the project home of Node.js."
    source_url: "https://nodejs.org/en/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "consola"
  install_command: "npm install consola"
  module_formats: ["esm", "cjs"]
maintainer:
  name: atinux
  type: unknown
---

# consola

## Overview
Elegant Console Wrapper.

## When to use
- You are working on a npm project and need: Elegant Console Wrapper.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install consola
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
- Latest stable recorded at creation: 3.4.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists consola version 3.4.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/consola | 2026-12-12 |
| `ev-002` | Demand evidence: 68,062,494 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/consola | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
