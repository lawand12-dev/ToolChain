---
schema_version: "2.0.0"
id: "tech:xyflow-react"
record_revision: 3
kind: "library"
name: "React Flow"
aliases: []
summary: "React Flow (@xyflow/react) node-based flowchart and diagram editor."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@xyflow/react", github_repo: "xyflow/xyflow"}
links:
  official_site: "https://reactflow.dev"
  documentation: "https://reactflow.dev/learn"
  repository: "https://github.com/xyflow/xyflow"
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
  note: "Listed on the npm registry at version 13.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "13.1.0", lts: null, tracked_majors: [{major: "12", status: "unknown", released_at: "2024-07-09"}, {major: "13", status: "current", released_at: "2026-11-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React Flow (@xyflow/react) node-based flowchart and diagram editor."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:zustand
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:react"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "@xyflow/react is the React package of React Flow, so it requires React in React applications."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "React Flow is used in typed React applications built with TypeScript."
    status: "conditional"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official xyflow LICENSE file states MIT License terms for the repository.", source_url: "https://raw.githubusercontent.com/xyflow/xyflow/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official xyflow/xyflow release @xyflow/react@13.1.0 confirms @xyflow/react version 13.1.0.", source_url: "https://github.com/xyflow/xyflow/releases/tag/@xyflow/react@13.1.0", source_tier: "tier1_official_primary", version_scope: "13.1.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official @xyflow/react package.json at HEAD declares the @xyflow/react package.", source_url: "https://raw.githubusercontent.com/xyflow/xyflow/HEAD/packages/react/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official xyflow/xyflow repository publishes the React Flow source code."
    source_url: "https://github.com/xyflow/xyflow"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official @xyflow/react package.json at HEAD lists zustand among its dependencies."
    source_url: "https://raw.githubusercontent.com/xyflow/xyflow/HEAD/packages/react/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official React repository describes React as a declarative component library for building user interfaces."
    source_url: "https://github.com/facebook/react"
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
  package_name: "@xyflow/react"
  install_command: "npm install @xyflow/react"
  module_formats: ["esm"]
maintainer:
  name: peterkogo
  type: unknown
---

# React Flow

## Overview
React Flow (@xyflow/react) node-based flowchart and diagram editor.

## When to use
- You are working on a npm project and need: React Flow (@xyflow/react) node-based flowchart and diagram editor.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @xyflow/react
```

## Configuration and usage
See the upstream documentation at https://reactflow.dev; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 13.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @xyflow/react version 13.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@xyflow%2freact | 2026-12-12 |
| `ev-002` | Demand evidence: 25,020,450 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@xyflow/react | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
