---
schema_version: "2.0.0"
id: "tech:dependency-cruiser"
record_revision: 2
kind: "developer_tool"
name: "dependency-cruiser"
aliases: []
summary: "Validate and visualize dependencies. With your rules. JavaScript, TypeScript, CoffeeScript. ES6, CommonJS, AMD."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source"]
external_ids: {npm_package: "dependency-cruiser", github_repo: "sverweij/dependency-cruiser"}
links:
  official_site: null
  documentation: https://npmjs.com/dependency-cruiser
  repository: "https://github.com/sverweij/dependency-cruiser"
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
  note: "Listed on the npm registry at version 18.9.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"18.9.1","lts":null,"tracked_majors":[{"major":"4","status":"eol","released_at":"2019-02-28"},{"major":"5","status":"eol","released_at":"2019-07-21","snapshot_path":"knowledge/versions/tech-dependency-cruiser/5.md","migration_url":"https://registry.npmjs.org/dependency-cruiser"},{"major":"6","status":"eol","released_at":"2019-12-10","snapshot_path":"knowledge/versions/tech-dependency-cruiser/6.md","migration_url":"https://registry.npmjs.org/dependency-cruiser"},{"major":"7","status":"eol","released_at":"2020-01-28","snapshot_path":"knowledge/versions/tech-dependency-cruiser/7.md","migration_url":"https://registry.npmjs.org/dependency-cruiser"},{"major":"8","status":"eol","released_at":"2020-03-01","snapshot_path":"knowledge/versions/tech-dependency-cruiser/8.md","migration_url":"https://registry.npmjs.org/dependency-cruiser"},{"major":"9","status":"eol","released_at":"2020-04-26","snapshot_path":"knowledge/versions/tech-dependency-cruiser/9.md","migration_url":"https://registry.npmjs.org/dependency-cruiser"},{"major":"10","status":"eol","released_at":"2021-05-09","snapshot_path":"knowledge/versions/tech-dependency-cruiser/10.md","migration_url":"https://registry.npmjs.org/dependency-cruiser"},{"major":"11","status":"eol","released_at":"2021-11-28","snapshot_path":"knowledge/versions/tech-dependency-cruiser/11.md","migration_url":"https://registry.npmjs.org/dependency-cruiser"},{"major":"12","status":"eol","released_at":"2022-11-17","snapshot_path":"knowledge/versions/tech-dependency-cruiser/12.md","migration_url":"https://registry.npmjs.org/dependency-cruiser"},{"major":"13","status":"eol","released_at":"2023-05-14","snapshot_path":"knowledge/versions/tech-dependency-cruiser/13.md","migration_url":"https://registry.npmjs.org/dependency-cruiser"},{"major":"14","status":"eol","released_at":"2023-09-23","snapshot_path":"knowledge/versions/tech-dependency-cruiser/14.md","migration_url":"https://registry.npmjs.org/dependency-cruiser"},{"major":"15","status":"eol","released_at":"2023-10-22","snapshot_path":"knowledge/versions/tech-dependency-cruiser/15.md","migration_url":"https://registry.npmjs.org/dependency-cruiser"},{"major":"16","status":"unknown","released_at":"2023-12-28"},{"major":"17","status":"unknown","released_at":"2025-07-27"},{"major":"18","status":"current","released_at":"2026-06-25"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Validate and visualize dependencies. With your rules. JavaScript, TypeScript, CoffeeScript. ES6, CommonJS, AMD."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:acorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:acorn-walk
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:enhanced-resolve
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:ignore
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:is-installed-globally
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:picomatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:prompts
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sverweij/dependency-cruiser LICENSE at v18.9.1 states MIT license terms.", source_url: "https://github.com/sverweij/dependency-cruiser/blob/v18.9.1/LICENSE", source_tier: "tier1_official_primary", version_scope: "18.9.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sverweij/dependency-cruiser releases page publishes versioned releases and release activity for dependency-cruiser.", source_url: "https://github.com/sverweij/dependency-cruiser/releases", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official sverweij/dependency-cruiser repository contains the dependency-cruiser source code and project documentation."
    source_url: "https://github.com/sverweij/dependency-cruiser"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official sverweij/dependency-cruiser package.json at v18.9.1 declares acorn as a dependency of dependency-cruiser@18.9.1."
    source_url: "https://github.com/sverweij/dependency-cruiser/blob/v18.9.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sverweij/dependency-cruiser package.json at v18.9.1 declares acorn-walk as a dependency of dependency-cruiser@18.9.1."
    source_url: "https://github.com/sverweij/dependency-cruiser/blob/v18.9.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official sverweij/dependency-cruiser package.json at v18.9.1 declares commander as a dependency of dependency-cruiser@18.9.1."
    source_url: "https://github.com/sverweij/dependency-cruiser/blob/v18.9.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official sverweij/dependency-cruiser package.json at v18.9.1 declares enhanced-resolve as a dependency of dependency-cruiser@18.9.1."
    source_url: "https://github.com/sverweij/dependency-cruiser/blob/v18.9.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official sverweij/dependency-cruiser package.json at v18.9.1 declares ignore as a dependency of dependency-cruiser@18.9.1."
    source_url: "https://github.com/sverweij/dependency-cruiser/blob/v18.9.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official sverweij/dependency-cruiser package.json at v18.9.1 declares is-installed-globally as a dependency of dependency-cruiser@18.9.1."
    source_url: "https://github.com/sverweij/dependency-cruiser/blob/v18.9.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official sverweij/dependency-cruiser package.json at v18.9.1 declares picomatch as a dependency of dependency-cruiser@18.9.1."
    source_url: "https://github.com/sverweij/dependency-cruiser/blob/v18.9.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official sverweij/dependency-cruiser package.json at v18.9.1 declares prompts as a dependency of dependency-cruiser@18.9.1."
    source_url: "https://github.com/sverweij/dependency-cruiser/blob/v18.9.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official sverweij/dependency-cruiser package.json at v18.9.1 declares semver as a dependency of dependency-cruiser@18.9.1."
    source_url: "https://github.com/sverweij/dependency-cruiser/blob/v18.9.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official sverweij/dependency-cruiser releases page publishes the 18.x release history used for tracked majors."
    source_url: "https://github.com/sverweij/dependency-cruiser/releases"
    source_tier: "tier1_official_primary"
    version_scope: "18.x"
    observed_at: "2026-12-15"
  - id: ev-014
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/sverweij/dependency-cruiser). README for sverweij/dependency-cruiser describes “Validate and visualize dependencies. With your rules. JavaScript, TypeScript, Coffe…'
    source_url: https://github.com/sverweij/dependency-cruiser
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-015"
    claim: "Official sverweij/dependency-cruiser releases page lists releases with publication dates used for lifecycle classification of tracked majors."
    source_url: "https://github.com/sverweij/dependency-cruiser/releases"
    source_tier: "tier1_official_primary"
    version_scope: "18.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: sverweij
  type: unknown
  url: https://github.com/sverweij
spec:
  interface: cli
  install_methods:
    - npm
    - npx
    - yarn
    - pnpm
  primary_workflows:
    - dependency_rule_validation
    - dependency_graph_visualization
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# dependency-cruiser

## Overview
Validate and visualize dependencies. With your rules. JavaScript, TypeScript, CoffeeScript. ES6, CommonJS, AMD.

## When to use
- You are working on a npm project and need: Validate and visualize dependencies. With your rules. JavaScript, TypeScript, CoffeeScript. ES6, CommonJS, AMD.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install dependency-cruiser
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
- Latest stable recorded at creation: 18.9.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists dependency-cruiser version 18.9.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/dependency-cruiser | 2026-12-12 |
| `ev-002` | Demand evidence: 11,374,020 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/dependency-cruiser | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
