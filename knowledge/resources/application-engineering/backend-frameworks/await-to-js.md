---
schema_version: "2.0.0"
id: "tech:await-to-js"
record_revision: 3
kind: "library"
name: "await-to-js"
aliases: []
summary: "Await-to-js helper converting promises to error-first tuples."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "await-to-js", github_repo: "scopsy/await-to-js"}
links:
  official_site: null
  documentation: "https://github.com/scopsy/await-to-js/blob/HEAD/README.md"
  repository: "https://github.com/scopsy/await-to-js"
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
  note: "Listed on the npm registry at version 3.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.0.0", lts: null, tracked_majors: [{"major": "3", "status": "current", "released_at": "2021-03-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Await-to-js helper converting promises to error-first tuples."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: requires
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:p-retry"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "await-to-js converts promises to error-first tuples, while p-retry retries failed promises."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "await-to-js can be used from TypeScript projects that handle promise results as error-first tuples."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in scopsy/await-to-js sets out the license terms for await-to-js.", source_url: "https://raw.githubusercontent.com/scopsy/await-to-js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "3.0.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in scopsy/await-to-js describes await-to-js as an async/await wrapper for easy error handling.", source_url: "https://raw.githubusercontent.com/scopsy/await-to-js/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official scopsy/await-to-js releases page publishes the version release history for await-to-js.", source_url: "https://github.com/scopsy/await-to-js/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official package.json in scopsy/await-to-js at HEAD lists the await-to-js package manifest including its entry points.", source_url: "https://raw.githubusercontent.com/scopsy/await-to-js/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "3.0.0", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official scopsy/await-to-js repository is the project home of await-to-js."
    source_url: "https://github.com/scopsy/await-to-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README in scopsy/await-to-js states that Node 7.6 or later, or an ES7 transpiler, is needed to use async/await functionality."
    source_url: "https://raw.githubusercontent.com/scopsy/await-to-js/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official sindresorhus/p-retry repository is the project home of p-retry."
    source_url: "https://github.com/sindresorhus/p-retry"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official TypeScript site describes TypeScript as JavaScript with syntax for types."
    source_url: "https://www.typescriptlang.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "await-to-js"
  install_command: "npm install await-to-js"
  module_formats: ["esm", "cjs"]
maintainer:
  name: scopsy
  type: unknown
---

# await-to-js

## Overview
Await-to-js helper converting promises to error-first tuples.

## When to use
- You are working on a npm project and need: Await-to-js helper converting promises to error-first tuples.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install await-to-js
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
- Latest stable recorded at creation: 3.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists await-to-js version 3.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/await-to-js | 2026-12-12 |
| `ev-002` | Demand evidence: 3,560,756 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/await-to-js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
