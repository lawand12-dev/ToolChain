---
schema_version: "2.0.0"
id: "tech:devalue"
record_revision: 3
kind: "library"
name: "devalue"
aliases: []
summary: "Gets the job done when JSON.stringify can't."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "devalue", github_repo: "sveltejs/devalue"}
links:
  official_site: null
  documentation: https://svelte.dev/repl/138d70def7a748ce9eda736ef1c71239
  repository: "https://github.com/sveltejs/devalue"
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
  note: "Listed on the npm registry at version 6.0.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.0.4","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2018-03-10"},{"major":"2","status":"eol","released_at":"2019-06-18","snapshot_path":"knowledge/versions/tech-devalue/2.md","migration_url":"https://registry.npmjs.org/devalue"},{"major":"3","status":"eol","released_at":"2022-08-26","snapshot_path":"knowledge/versions/tech-devalue/3.md","migration_url":"https://registry.npmjs.org/devalue"},{"major":"4","status":"unknown","released_at":"2022-10-03"},{"major":"5","status":"unknown","released_at":"2024-04-19"},{"major":"6","status":"current","released_at":"2026-09-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Gets the job done when JSON.stringify can't."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:svelte
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:serialize-javascript"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "devalue and serialize-javascript both serialize JavaScript values for embedding in pages, with devalue also handling Map, Set, URL, and BigInt values."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "devalue is a JavaScript serialization library usable in Node.js and browser applications."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sveltejs/devalue LICENSE file states the MIT license terms for devalue.", source_url: "https://raw.githubusercontent.com/sveltejs/devalue/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sveltejs/devalue README presents the devalue project.", source_url: "https://raw.githubusercontent.com/sveltejs/devalue/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official sveltejs/devalue release v6.0.4 confirms devalue version 6.0.4.", source_url: "https://github.com/sveltejs/devalue/releases/tag/v6.0.4", source_tier: "tier1_official_primary", version_scope: "6.0.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sveltejs/devalue repository contains the devalue source code and project files."
    source_url: "https://github.com/sveltejs/devalue"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sveltejs/devalue repository presents the devalue project and its source code."
    source_url: "https://github.com/sveltejs/devalue"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official sveltejs/devalue releases page lists versioned releases of devalue."
    source_url: "https://github.com/sveltejs/devalue/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Svelte documentation states Svelte uses devalue, which can serialize Map, Set, URL, and BigInt values."
    source_url: "https://svelte.dev/docs/svelte/hydratable"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official yahoo/serialize-javascript repository presents serialize-javascript."
    source_url: "https://github.com/yahoo/serialize-javascript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official nodejs/node repository presents Node.js."
    source_url: "https://github.com/nodejs/node"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "devalue"
  install_command: "npm install devalue"
  module_formats: ["esm"]
maintainer:
  name: rich_harris
  type: unknown
---

# devalue

## Overview
Gets the job done when JSON.stringify can't.

## When to use
- You are working on a npm project and need: Gets the job done when JSON.stringify can't.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install devalue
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
- Latest stable recorded at creation: 6.0.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists devalue version 6.0.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/devalue | 2026-12-12 |
| `ev-002` | Demand evidence: 33,555,015 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/devalue | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
