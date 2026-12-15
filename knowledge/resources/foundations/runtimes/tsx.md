---
schema_version: "2.0.0"
id: "tech:tsx"
record_revision: 2
kind: "runtime_toolchain"
name: "tsx"
aliases: []
summary: "Node.js TypeScript execution with native ESM and CJS support for running TS files directly."
primary_category: "foundations"
subcategory: "runtimes"
tags: [open-source]
external_ids: {npm_package: "tsx", github_repo: "privatenumber/tsx"}
links:
  official_site: null
  documentation: https://tsx.hirok.io
  repository: "https://github.com/privatenumber/tsx"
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
  note: "Listed on the npm registry at version 4.23.15 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.23.15","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2022-05-10"},{"major":"3","status":"unknown","released_at":"2022-05-17"},{"major":"4","status":"current","released_at":"2023-11-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Node.js TypeScript execution with native ESM and CJS support for running TS files directly."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-001"]
relationships:
  - target_id: tech:esbuild
    relation: requires
    conditions: "The tsx package.json declares esbuild as a dependency for TypeScript execution."
    status: unknown
    evidence_ids: ["ev-003"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "tsx runs TypeScript files directly in Node.js with native ESM and CJS support."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:ts-node"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "tsx and ts-node both execute TypeScript directly in Node.js; tsx uses esbuild while ts-node uses TypeScript compilation."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official privatenumber/tsx LICENSE file contains MIT License text for tsx.", source_url: "https://github.com/privatenumber/tsx/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-002"
    claim: "Official privatenumber/tsx repository presents tsx for Node.js TypeScript execution with native ESM and CJS support."
    source_url: "https://github.com/privatenumber/tsx"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-003"
    claim: "Official tsx package.json declares esbuild ~0.28.0 and describes Node.js enhanced with esbuild to run TypeScript files."
    source_url: "https://github.com/privatenumber/tsx/blob/master/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official privatenumber/tsx release v4.23.15 confirms tsx version 4.23.15."
    source_url: "https://github.com/privatenumber/tsx/releases/tag/v4.23.15"
    source_tier: "tier1_official_primary"
    version_scope: "4.23.15"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/privatenumber/tsx). README for privatenumber/tsx describes “Node.js TypeScript execution with native ESM and CJS support for running TS files directly.”; install t…'
    source_url: https://github.com/privatenumber/tsx
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-006"
    claim: "Official tsx documentation site describes running TypeScript files directly with tsx."
    source_url: "https://tsx.hirok.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official ts-node repository presents ts-node as a TypeScript execution environment for Node.js."
    source_url: "https://github.com/TypeStrong/ts-node"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: privatenumber
  type: unknown
  url: https://github.com/privatenumber
spec:
  role: runtime
  target_languages:
    - TypeScript
    - JavaScript
  install_methods:
    - npm
  lockfile_formats: []
  supported_specs:
    - Node.js TypeScript execution with native ESM and CJS support
  native_targets:
    - node
---

# tsx

## Overview
Node.js TypeScript execution with native ESM and CJS support for running TS files directly.

## When to use
- You are working on a npm project and need: Node.js TypeScript execution with native ESM and CJS support for running TS files directly.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install tsx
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
- Latest stable recorded at creation: 4.23.15 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists tsx version 4.23.15 under license MIT (accessed 2026-12-12). | registry.npmjs.org/tsx | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
