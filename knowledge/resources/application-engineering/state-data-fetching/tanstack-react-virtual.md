---
schema_version: "2.0.0"
id: "tech:tanstack-react-virtual"
record_revision: 3
kind: "library"
name: "@tanstack/react-virtual"
aliases: []
summary: "Headless UI for virtualizing scrollable elements in React."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source"]
external_ids: {npm_package: "@tanstack/react-virtual", github_repo: "TanStack/virtual"}
links:
  official_site: "https://tanstack.com/virtual"
  documentation: "https://tanstack.com/virtual/latest/docs/introduction"
  repository: "https://github.com/TanStack/virtual"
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
  note: "Listed on the npm registry at version 3.14.34 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.14.34", lts: null, tracked_majors: [{major: "3", status: "current", released_at: "2023-12-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Headless UI for virtualizing scrollable elements in React."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:react-window"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both virtualize long React lists; TanStack Virtual is headless and framework-flexible while React Window ships React components."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "@tanstack/react-virtual is a TypeScript package used in typed React applications."
    status: "conditional"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official TanStack Virtual LICENSE file states MIT License terms for the repository.", source_url: "https://raw.githubusercontent.com/TanStack/virtual/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official TanStack/virtual release @tanstack/react-virtual@3.14.34 confirms @tanstack/react-virtual version 3.14.34.", source_url: "https://github.com/TanStack/virtual/releases/tag/@tanstack/react-virtual@3.14.34", source_tier: "tier1_official_primary", version_scope: "3.14.34", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official @tanstack/react-virtual package.json at HEAD declares the @tanstack/react-virtual package.", source_url: "https://raw.githubusercontent.com/TanStack/virtual/HEAD/packages/react-virtual/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official TanStack/virtual repository publishes the TanStack Virtual source code."
    source_url: "https://github.com/TanStack/virtual"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official @tanstack/react-virtual package.json at HEAD lists react as a peer dependency."
    source_url: "https://raw.githubusercontent.com/TanStack/virtual/HEAD/packages/react-virtual/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official React Window repository describes React Window as virtualized list and grid components for React."
    source_url: "https://github.com/bvaughn/react-window"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official TypeScript repository describes TypeScript as a statically typed superset of JavaScript."
    source_url: "https://github.com/microsoft/TypeScript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@tanstack/react-virtual"
  install_command: "npm install @tanstack/react-virtual"
  module_formats: ["esm", "cjs"]
maintainer:
  name: tannerlinsley
  type: unknown
---

# @tanstack/react-virtual

## Overview
Headless UI for virtualizing scrollable elements in React.

## When to use
- You are working on a npm project and need: Headless UI for virtualizing scrollable elements in React.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @tanstack/react-virtual
```

## Configuration and usage
See the upstream documentation at https://tanstack.com/virtual; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.14.34 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @tanstack/react-virtual version 3.14.34 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@tanstack%2freact-virtual | 2026-12-12 |
| `ev-002` | Demand evidence: 49,900,815 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@tanstack/react-virtual | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
