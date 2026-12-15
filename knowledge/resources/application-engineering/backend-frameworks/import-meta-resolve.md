---
schema_version: "2.0.0"
id: "tech:import-meta-resolve"
record_revision: 3
kind: "library"
name: "import-meta-resolve"
aliases: []
summary: "Resolve things like Node.js — ponyfill for import.meta.resolve."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "import-meta-resolve", github_repo: "wooorm/import-meta-resolve"}
links:
  official_site: null
  documentation: "https://github.com/wooorm/import-meta-resolve/blob/HEAD/readme.md"
  repository: "https://github.com/wooorm/import-meta-resolve"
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
  note: "Listed on the npm registry at version 4.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-09-01"},{"major":"1","status":"eol","released_at":"2021-05-14","snapshot_path":"knowledge/versions/tech-import-meta-resolve/1.md","migration_url":"https://registry.npmjs.org/import-meta-resolve"},{"major":"2","status":"unknown","released_at":"2022-05-22"},{"major":"3","status":"unknown","released_at":"2023-04-24"},{"major":"4","status":"current","released_at":"2023-11-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Resolve things like Node.js — ponyfill for import.meta.resolve."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:rollup"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Import resolution helpers like import-meta-resolve support the module resolution needs of bundlers such as Rollup."
    status: "conditional"
    evidence_ids: ["ev-007"]
  - target_id: "tech:vite"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "import-meta-resolve can support Node.js-based frontend tooling that resolves import specifiers."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official import-meta-resolve license file states MIT License terms for import-meta-resolve.", source_url: "https://raw.githubusercontent.com/wooorm/import-meta-resolve/HEAD/license", source_tier: "tier1_official_primary", version_scope: "4.2.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official import-meta-resolve README documents resolving specifiers like Node.js with resolve and moduleResolve APIs.", source_url: "https://github.com/wooorm/import-meta-resolve/blob/HEAD/readme.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official import-meta-resolve package.json defines import-meta-resolve version 4.2.0.", source_url: "https://raw.githubusercontent.com/wooorm/import-meta-resolve/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "4.2.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official wooorm/import-meta-resolve releases page publishes the project versioned release history."
    source_url: "https://github.com/wooorm/import-meta-resolve/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official wooorm/import-meta-resolve releases page lists published releases used to track the current release line."
    source_url: "https://github.com/wooorm/import-meta-resolve/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official import-meta-resolve README describes resolving things like Node.js."
    source_url: "https://raw.githubusercontent.com/wooorm/import-meta-resolve/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Rollup website presents Rollup as a JavaScript module bundler."
    source_url: "https://rollupjs.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Vite website presents Vite as next generation frontend tooling."
    source_url: "https://vite.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "import-meta-resolve"
  install_command: "npm install import-meta-resolve"
  module_formats: ["esm"]
maintainer:
  name: wooorm
  type: unknown
---

# import-meta-resolve

## Overview
Resolve things like Node.js — ponyfill for import.meta.resolve.

## When to use
- You are working on a npm project and need: Resolve things like Node.js — ponyfill for import.meta.resolve.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install import-meta-resolve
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
- Latest stable recorded at creation: 4.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists import-meta-resolve version 4.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/import-meta-resolve | 2026-12-12 |
| `ev-002` | Demand evidence: 66,399,469 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/import-meta-resolve | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
