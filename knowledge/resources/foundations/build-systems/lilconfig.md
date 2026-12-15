---
schema_version: "2.0.0"
id: "tech:lilconfig"
record_revision: 4
kind: "library"
name: "lilconfig"
aliases: []
summary: "A zero-dependency alternative to cosmiconfig."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "lilconfig", github_repo: "antonk52/lilconfig"}
links:
  official_site: null
  documentation: "https://github.com/antonk52/lilconfig/blob/HEAD/readme.md"
  repository: "https://github.com/antonk52/lilconfig"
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
  note: "Listed on the npm registry at version 3.1.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.1.5","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-02-09"},{"major":"1","status":"eol","released_at":"2020-07-26","snapshot_path":"knowledge/versions/tech-lilconfig/1.md","migration_url":"https://registry.npmjs.org/lilconfig"},{"major":"2","status":"unknown","released_at":"2020-09-20"},{"major":"3","status":"current","released_at":"2023-11-18"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A zero-dependency alternative to cosmiconfig."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "lilconfig loads configuration files in Node.js applications with zero dependencies."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "lilconfig ships TypeScript declarations, so TypeScript projects can consume it with typed imports."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - {target_id: "tech:cosmiconfig", relation: "alternative_to", status: "conditional", conditions: "Lilconfig is a zero-dependency alternative to Cosmiconfig, while Cosmiconfig finds and loads configuration from package.json properties, rc files, TypeScript modules and more.", evidence_ids: ["ev-001"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official antonk52/lilconfig LICENSE file states MIT License terms for lilconfig.", source_url: "https://raw.githubusercontent.com/antonk52/lilconfig/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official antonk52/lilconfig release v3.1.5 publishes lilconfig version 3.1.5.", source_url: "https://github.com/antonk52/lilconfig/releases/tag/v3.1.5", source_tier: "tier1_official_primary", version_scope: "3.1.5", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official antonk52/lilconfig package.json at HEAD defines the lilconfig package metadata.", source_url: "https://raw.githubusercontent.com/antonk52/lilconfig/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official antonk52/lilconfig repository hosts the lilconfig source code."
    source_url: "https://github.com/antonk52/lilconfig"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official antonk52/lilconfig releases page publishes the lilconfig release history."
    source_url: "https://github.com/antonk52/lilconfig/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "lilconfig"
  install_command: "npm install lilconfig"
  module_formats: ["cjs"]
maintainer:
  name: antonk52
  type: unknown
---

# lilconfig

## Overview
A zero-dependency alternative to cosmiconfig.

## When to use
- You are working on a npm project and need: A zero-dependency alternative to cosmiconfig.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install lilconfig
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
- Latest stable recorded at creation: 3.1.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists lilconfig version 3.1.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/lilconfig | 2026-12-12 |
| `ev-002` | Demand evidence: 110,619,521 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/lilconfig | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
