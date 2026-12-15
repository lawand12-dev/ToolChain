---
schema_version: "2.0.0"
id: "tech:cobe"
record_revision: 3
kind: "library"
name: "Cobe"
aliases: []
summary: "Lightweight globe rendering library for web visualizations using WebGL."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {npm_package: "cobe", github_repo: "shuding/cobe"}
links:
  official_site: null
  documentation: https://cobe.vercel.app
  repository: "https://github.com/shuding/cobe"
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
  note: "Listed on the npm registry at version 2.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.2.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2021-11-19"}, {major: "2", status: "current", released_at: "2026-03-18"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Lightweight globe rendering library for web visualizations using WebGL."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:vue
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:svelte
    relation: works_with
    status: conditional
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official shuding/cobe LICENSE at tag 2.2.0 states cobe is distributed under the MIT License terms.", source_url: "https://github.com/shuding/cobe/blob/2.2.0/LICENSE", source_tier: "tier1_official_primary", version_scope: "2.2.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official shuding/cobe repository contains the cobe source code and release history.", source_url: "https://github.com/shuding/cobe", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json in shuding/cobe at tag 2.2.0 declares type module with main entry point ./dist/index.esm.js for cobe.", source_url: "https://github.com/shuding/cobe/blob/2.2.0/package.json", source_tier: "tier1_official_primary", version_scope: "2.2.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official shuding/cobe repository is the home of the cobe package."
    source_url: "https://github.com/shuding/cobe"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official shuding/cobe repository documents the cobe globe package."
    source_url: "https://github.com/shuding/cobe"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official COBE site states COBE works with any framework: React, Vue, Svelte, or vanilla JS."
    source_url: "https://cobe.vercel.app/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official COBE site states COBE works with any framework: React, Vue, Svelte, or vanilla JS."
    source_url: "https://cobe.vercel.app/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official COBE site states COBE works with any framework: React, Vue, Svelte, or vanilla JS."
    source_url: "https://cobe.vercel.app/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "cobe"
  install_command: "npm install cobe"
  module_formats: ["esm"]
maintainer:
  name: shudin
  type: unknown
---

# Cobe

## Overview
Lightweight globe rendering library for web visualizations using WebGL.

## When to use
- You are working on a npm project and need: Lightweight globe rendering library for web visualizations using WebGL.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cobe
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
- Latest stable recorded at creation: 2.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cobe version 2.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/cobe | 2026-12-12 |
| `ev-002` | Demand evidence: 1,199,493 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cobe | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
