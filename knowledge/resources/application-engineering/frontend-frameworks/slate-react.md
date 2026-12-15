---
schema_version: "2.0.0"
id: "tech:slate-react"
record_revision: 3
kind: "library"
name: "Slate React"
aliases: []
summary: "React bindings for the Slate text editor framework."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "slate-react", github_repo: "ianstormtaylor/slate"}
links:
  official_site: null
  documentation: https://github.com/ianstormtaylor/slate/blob/main/Readme.md
  repository: https://github.com/ianstormtaylor/slate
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
  note: "Listed on the npm registry at version 0.147.9 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.147.9", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2017-09-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React bindings for the Slate text editor framework."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "slate-react provides React components for Slate, and its package manifest lists react and react-dom as peer dependencies."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:slate"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "slate-react is the React rendering layer for the Slate editor framework named as a peer dependency in its manifest."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official ianstormtaylor/slate release slate-react@0.147.9 confirms slate-react version 0.147.9.", source_url: "https://github.com/ianstormtaylor/slate/releases/tag/slate-react@0.147.9", source_tier: "tier1_official_primary", version_scope: "0.147.9", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official slate repository License.md states the MIT license terms for Slate.", source_url: "https://raw.githubusercontent.com/ianstormtaylor/slate/main/License.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official slate-react package.json at slate-react@0.147.9 lists slate-react version 0.147.9 under MIT, with react, react-dom and slate as peer dependencies.", source_url: "https://raw.githubusercontent.com/ianstormtaylor/slate/slate-react@0.147.9/packages/slate-react/package.json", source_tier: "tier1_official_primary", version_scope: "0.147.9", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official ianstormtaylor/slate repository is the canonical source repository for slate-react."
    source_url: "https://github.com/ianstormtaylor/slate"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official slate-react package.json at HEAD lists lodash among slate-react runtime dependencies."
    source_url: "https://raw.githubusercontent.com/ianstormtaylor/slate/HEAD/packages/slate-react/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "slate-react"
  install_command: "npm install slate-react"
  module_formats: ["esm", "cjs"]
maintainer:
  name: ianstormtaylor
  type: unknown
---

# Slate React

## Overview
React bindings for the Slate text editor framework.

## When to use
- You are working on a npm project and need: React bindings for the Slate text editor framework.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install slate-react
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
- Latest stable recorded at creation: 0.147.9 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists slate-react version 0.147.9 under license MIT (accessed 2026-12-12). | registry.npmjs.org/slate-react | 2026-12-12 |
| `ev-002` | Demand evidence: 4,565,265 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/slate-react | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
