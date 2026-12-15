---
schema_version: "2.0.0"
id: "tech:yjs"
record_revision: 3
kind: "library"
name: "Yjs"
aliases: []
summary: "Yjs CRDT framework for shared collaborative documents."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source"]
external_ids: {npm_package: "yjs", github_repo: "yjs/yjs"}
links:
  official_site: "https://docs.yjs.dev"
  documentation: "https://github.com/yjs/yjs/blob/HEAD/README.md"
  repository: "https://github.com/yjs/yjs"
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
  note: "Listed on the npm registry at version 13.6.33 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"13.6.33","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-01-26"},{"major":"9","status":"eol","released_at":"2016-02-23","snapshot_path":"knowledge/versions/tech-yjs/9.md","migration_url":"https://registry.npmjs.org/yjs"},{"major":"10","status":"eol","released_at":"2016-03-23","snapshot_path":"knowledge/versions/tech-yjs/10.md","migration_url":"https://registry.npmjs.org/yjs"},{"major":"11","status":"eol","released_at":"2016-04-26","snapshot_path":"knowledge/versions/tech-yjs/11.md","migration_url":"https://registry.npmjs.org/yjs"},{"major":"12","status":"eol","released_at":"2016-09-20","snapshot_path":"knowledge/versions/tech-yjs/12.md","migration_url":"https://registry.npmjs.org/yjs"},{"major":"13","status":"current","released_at":"2020-01-23"},{"major":"14","status":"unknown","released_at":"2022-08-18"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Yjs CRDT framework for shared collaborative documents."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:immer
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: tech:lexical
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:mobx
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:mongodb
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-008"]
  - target_id: tech:postgresql
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-009"]
  - target_id: tech:quill
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-010"]
  - target_id: tech:react
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-011"]
  - target_id: tech:redis
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-012"]
  - target_id: tech:slate
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-013"]
  - target_id: tech:svelte
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-014"]
  - target_id: tech:tiptap
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-015"]
  - target_id: tech:valtio
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-016"]
  - target_id: tech:vue
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-017"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official yjs/yjs LICENSE file sets out the license terms for Yjs.", source_url: "https://github.com/yjs/yjs/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official yjs/yjs repository contains the Yjs source code and README documentation.", source_url: "https://github.com/yjs/yjs", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official yjs/yjs package.json describes the Yjs package configuration.", source_url: "https://github.com/yjs/yjs/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official yjs/yjs package.json defines the Yjs package configuration."
    source_url: "https://github.com/yjs/yjs/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official yjs/yjs README lists immer among its bindings or providers."
    source_url: "https://github.com/yjs/yjs/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official yjs/yjs README lists Lexical among its bindings or providers."
    source_url: "https://github.com/yjs/yjs/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official yjs/yjs README lists React / Vue / Svelte / MobX with SyncedStore, covering MobX bindings."
    source_url: "https://github.com/yjs/yjs/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official yjs/yjs README lists y-mongodb-provider among its bindings or providers."
    source_url: "https://github.com/yjs/yjs/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official yjs/yjs README lists y-postgresql among its bindings or providers."
    source_url: "https://github.com/yjs/yjs/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official yjs/yjs README lists Quill among its bindings or providers."
    source_url: "https://github.com/yjs/yjs/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official yjs/yjs README lists React among its bindings or providers."
    source_url: "https://github.com/yjs/yjs/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official yjs/yjs README lists y-redis among its bindings or providers."
    source_url: "https://github.com/yjs/yjs/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official yjs/yjs README lists Slate among its bindings or providers."
    source_url: "https://github.com/yjs/yjs/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official yjs/yjs README lists React / Vue / Svelte / MobX with SyncedStore, covering Svelte bindings."
    source_url: "https://github.com/yjs/yjs/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official yjs/yjs README lists Tiptap among its bindings or providers."
    source_url: "https://github.com/yjs/yjs/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official yjs/yjs README lists valtio among its bindings or providers."
    source_url: "https://github.com/yjs/yjs/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official yjs/yjs README lists React / Vue / Svelte / MobX with SyncedStore, covering Vue bindings."
    source_url: "https://github.com/yjs/yjs/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official yjs/yjs releases page lists versioned Yjs releases across its release history."
    source_url: "https://github.com/yjs/yjs/releases"
    source_tier: "tier1_official_primary"
    version_scope: "13.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "yjs"
  install_command: "npm install yjs"
  module_formats: ["esm", "cjs"]
maintainer:
  name: dmonad
  type: unknown
---

# Yjs

## Overview
Yjs CRDT framework for shared collaborative documents.

## When to use
- You are working on a npm project and need: Yjs CRDT framework for shared collaborative documents.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install yjs
```

## Configuration and usage
See the upstream documentation at https://docs.yjs.dev; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 13.6.33 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists yjs version 13.6.33 under license MIT (accessed 2026-12-12). | registry.npmjs.org/yjs | 2026-12-12 |
| `ev-002` | Demand evidence: 19,408,861 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/yjs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
