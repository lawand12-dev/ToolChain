---
schema_version: "2.0.0"
id: "tech:dnd-kit-core"
record_revision: 3
kind: "library"
name: "Dnd Kit Core"
aliases: []
summary: "@dnd-kit core accessible drag and drop primitives for React."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@dnd-kit/core", github_repo: "clauderic/dnd-kit"}
links:
  official_site: null
  documentation: "https://github.com/clauderic/dnd-kit/blob/HEAD/README.md"
  repository: "https://github.com/clauderic/dnd-kit"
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
  note: "Listed on the npm registry at version 6.3.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.3.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2021-01-02"},{"major":"1","status":"eol","released_at":"2021-01-02","snapshot_path":"knowledge/versions/tech-dnd-kit-core/1.md","migration_url":"https://registry.npmjs.org/%40dnd-kit%2Fcore"},{"major":"2","status":"eol","released_at":"2021-03-25","snapshot_path":"knowledge/versions/tech-dnd-kit-core/2.md","migration_url":"https://registry.npmjs.org/%40dnd-kit%2Fcore"},{"major":"3","status":"unknown","released_at":"2021-04-20"},{"major":"4","status":"unknown","released_at":"2021-09-28"},{"major":"5","status":"unknown","released_at":"2022-01-10"},{"major":"6","status":"current","released_at":"2022-05-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: @dnd-kit core accessible drag and drop primitives for React."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "dnd-kit core provides drag-and-drop primitives for React applications."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:react-beautiful-dnd"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both support drag-and-drop in React apps, while @dnd-kit core is a toolkit of primitives and react-beautiful-dnd ships ready-made React components."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official clauderic/dnd-kit LICENSE file states MIT License terms for the repository including the @dnd-kit packages.", source_url: "https://raw.githubusercontent.com/clauderic/dnd-kit/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "6.3.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official dnd-kit README describes a modern, lightweight, performant, accessible and extensible drag and drop toolkit for the web.", source_url: "https://github.com/clauderic/dnd-kit/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official @dnd-kit/core 6.3.1 package manifest defines the @dnd-kit/core package at version 6.3.1.", source_url: "https://raw.githubusercontent.com/clauderic/dnd-kit/@dnd-kit/core@6.3.1/packages/core/package.json", source_tier: "tier1_official_primary", version_scope: "6.3.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official clauderic/dnd-kit releases page publishes the project versioned release history."
    source_url: "https://github.com/clauderic/dnd-kit/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official @dnd-kit/core 6.3.1 package manifest lists tslib ^2.0.0 under dependencies."
    source_url: "https://raw.githubusercontent.com/clauderic/dnd-kit/@dnd-kit/core@6.3.1/packages/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.3.1"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official clauderic/dnd-kit releases page lists published releases used to track the current release line."
    source_url: "https://github.com/clauderic/dnd-kit/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official React website describes React as the library for building user interfaces from components written in JavaScript."
    source_url: "https://react.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official atlassian/react-beautiful-dnd repository publishes the source of the React Beautiful DnD library."
    source_url: "https://github.com/atlassian/react-beautiful-dnd"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@dnd-kit/core"
  install_command: "npm install @dnd-kit/core"
  module_formats: ["esm", "cjs"]
maintainer:
  name: clauderic
  type: unknown
---

# Dnd Kit Core

## Overview
@dnd-kit core accessible drag and drop primitives for React.

## When to use
- You are working on a npm project and need: @dnd-kit core accessible drag and drop primitives for React.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @dnd-kit/core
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
- Latest stable recorded at creation: 6.3.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @dnd-kit/core version 6.3.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@dnd-kit%2fcore | 2026-12-12 |
| `ev-002` | Demand evidence: 47,382,261 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@dnd-kit/core | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
