---
schema_version: "2.0.0"
id: "tech:minisearch"
record_revision: 2
kind: "library"
name: "Minisearch"
aliases: []
summary: "MiniSearch tiny in-memory full-text search engine."
primary_category: "data-systems"
subcategory: "search-engines"
tags: ["open-source"]
external_ids: {npm_package: "minisearch", github_repo: "lucaong/minisearch"}
links:
  official_site: "https://lucaong.github.io/minisearch/"
  documentation: null
  repository: "https://github.com/lucaong/minisearch"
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
  note: "Listed on the npm registry at version 7.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-09-17"},{"major":"1","status":"eol","released_at":"2018-12-18","snapshot_path":"knowledge/versions/tech-minisearch/1.md","migration_url":"https://registry.npmjs.org/minisearch"},{"major":"2","status":"eol","released_at":"2019-04-24","snapshot_path":"knowledge/versions/tech-minisearch/2.md","migration_url":"https://registry.npmjs.org/minisearch"},{"major":"3","status":"eol","released_at":"2020-09-26","snapshot_path":"knowledge/versions/tech-minisearch/3.md","migration_url":"https://registry.npmjs.org/minisearch"},{"major":"4","status":"eol","released_at":"2022-02-17","snapshot_path":"knowledge/versions/tech-minisearch/4.md","migration_url":"https://registry.npmjs.org/minisearch"},{"major":"5","status":"eol","released_at":"2022-06-16","snapshot_path":"knowledge/versions/tech-minisearch/5.md","migration_url":"https://registry.npmjs.org/minisearch"},{"major":"6","status":"unknown","released_at":"2022-12-01"},{"major":"7","status":"current","released_at":"2024-07-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: MiniSearch tiny in-memory full-text search engine."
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists minisearch version 7.2.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/minisearch", "source_tier": "tier2_registry_advisory", "version_scope": "7.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 7,611,636 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/minisearch", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms minisearch module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/minisearch","source_tier":"tier2_registry_advisory","version_scope":"7.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:minisearch: maintainer.name, maintainer.type (source: https://registry.npmjs.org/minisearch).'
    source_url: https://registry.npmjs.org/minisearch
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/minisearch). npm time: major 0 last published 2018-12-07; major 3 first published 2020-09-26; zero publishes since || npm time: major 1 last publ…'
    source_url: https://registry.npmjs.org/minisearch
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:nodejs for tech:minisearch: README: ''`MiniSearch` is a tiny but powerful in-memory fulltext search engine written in JavaScript. It is respectful of resources, and it can comfortably run both in Node and…'
    source_url: https://raw.githubusercontent.com/lucaong/minisearch/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "minisearch"
  install_command: "npm install minisearch"
  module_formats: ["esm", "cjs"]
maintainer:
  name: lucaong
  type: unknown
---

# Minisearch

## Overview
MiniSearch tiny in-memory full-text search engine.

## When to use
- You are working on a npm project and need: MiniSearch tiny in-memory full-text search engine.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install minisearch
```

## Configuration and usage
See the upstream documentation at https://lucaong.github.io/minisearch/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 7.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists minisearch version 7.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/minisearch | 2026-12-12 |
| `ev-002` | Demand evidence: 7,611,636 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/minisearch | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
