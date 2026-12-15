---
schema_version: "2.0.0"
id: "tech:plop"
record_revision: 2
kind: "developer_tool"
name: "plop"
aliases: []
summary: "Micro-generator framework that makes it easy for an entire team to create files with a level of uniformity."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "plop", github_repo: "plopjs/plop"}
links:
  official_site: "https://plopjs.com"
  documentation: "https://plopjs.com/documentation/"
  repository: "https://github.com/plopjs/plop"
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
  note: "Listed on the npm registry at version 4.0.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.0.5","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-02-19"},{"major":"1","status":"eol","released_at":"2015-12-01","snapshot_path":"knowledge/versions/tech-plop/1.md","migration_url":"https://registry.npmjs.org/plop"},{"major":"2","status":"eol","released_at":"2018-03-05","snapshot_path":"knowledge/versions/tech-plop/2.md","migration_url":"https://registry.npmjs.org/plop"},{"major":"3","status":"current","released_at":"2021-11-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Micro-generator framework that makes it easy for an entire team to create files with a level of uniformity."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:picocolors
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Plop generator prompts and actions can be typed in TypeScript projects."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Plop generators run as Node.js CLI scaffolding commands."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the plop repository states MIT terms.", source_url: "https://github.com/plopjs/plop/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official plop repository README describes plop and its usage.", source_url: "https://github.com/plopjs/plop/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official package.json manifest in the plop repository declares the plop package."
    source_url: "https://github.com/plopjs/plop/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official plopjs/plop releases page lists published plop releases."
    source_url: "https://github.com/plopjs/plop/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official plop documentation describes using plop."
    source_url: "https://plopjs.com/documentation/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/plopjs/plop). README for plopjs/plop describes “Micro-generator framework that makes it easy for an entire team to create files with a level of uniformity.” (headi…'
    source_url: https://github.com/plopjs/plop
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official plop documentation describes using plop."
    source_url: "https://plopjs.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: plopjs
  type: company
  url: https://github.com/plopjs
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - micro_code_generation
    - team_file_scaffolding
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# plop

## Overview
Micro-generator framework that makes it easy for an entire team to create files with a level of uniformity.

## When to use
- You are working on a npm project and need: Micro-generator framework that makes it easy for an entire team to create files with a level of uniformity.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install plop
```

## Configuration and usage
See the upstream documentation at https://plopjs.com; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.0.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists plop version 4.0.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/plop | 2026-12-12 |
| `ev-002` | Demand evidence: 2,153,404 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/plop | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
