---
schema_version: "2.0.0"
id: "tech:elastic-elasticsearch"
record_revision: 3
kind: "library"
name: "Elasticsearch JS Client"
aliases: []
summary: "The official Elasticsearch client for Node.js."
primary_category: "data-systems"
subcategory: "search-engines"
tags: ["open-source"]
external_ids: {npm_package: "@elastic/elasticsearch", github_repo: "elastic/elasticsearch-js"}
links:
  official_site: null
  documentation: "https://www.elastic.co/guide/en/elasticsearch/client/javascript-api/current/index.html"
  repository: "https://github.com/elastic/elasticsearch-js"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 9.6.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.6.1","lts":null,"tracked_majors":[{"major":"5","status":"eol","released_at":"2019-05-09"},{"major":"6","status":"eol","released_at":"2019-05-09","eol_at":"2022-02-10","snapshot_path":"knowledge/versions/tech-elastic-elasticsearch/6.md","migration_url":"https://endoflife.date/api/v1/products/elasticsearch/releases/6"},{"major":"7","status":"eol","released_at":"2019-05-09","eol_at":"2026-01-15","snapshot_path":"knowledge/versions/tech-elastic-elasticsearch/7.md","migration_url":"https://endoflife.date/api/v1/products/elasticsearch/releases/6"},{"major":"8","status":"supported","released_at":"2022-02-11"},{"major":"9","status":"current","released_at":"2025-04-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The official Elasticsearch client for Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:elasticsearch"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "The Elasticsearch JS client sends requests and queries to an Elasticsearch server from Node.js."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The client runs in Node.js applications written in JavaScript or TypeScript."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official elastic/elasticsearch-js LICENSE states Apache-2.0 license terms for @elastic/elasticsearch.", source_url: "https://raw.githubusercontent.com/elastic/elasticsearch-js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official elastic/elasticsearch-js README describes @elastic/elasticsearch and its usage.", source_url: "https://raw.githubusercontent.com/elastic/elasticsearch-js/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official elastic/elasticsearch-js package.json declares the @elastic/elasticsearch package metadata.", source_url: "https://raw.githubusercontent.com/elastic/elasticsearch-js/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official elastic/elasticsearch-js repository contains the @elastic/elasticsearch source code."
    source_url: "https://github.com/elastic/elasticsearch-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official elastic/elasticsearch-js package.json declares a dependency on tslib ^2.4.0 for @elastic/elasticsearch."
    source_url: "https://raw.githubusercontent.com/elastic/elasticsearch-js/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official elastic/elasticsearch-js release v9.6.1 publishes @elastic/elasticsearch version 9.6.1."
    source_url: "https://github.com/elastic/elasticsearch-js/releases/tag/v9.6.1"
    source_tier: "tier1_official_primary"
    version_scope: "9.6.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official elastic/elasticsearch-js releases page is the GitHub release listing for @elastic/elasticsearch."
    source_url: "https://github.com/elastic/elasticsearch-js/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Elastic guide documents the Elasticsearch JavaScript client for Node.js."
    source_url: "https://www.elastic.co/guide/en/elasticsearch/client/javascript-api/current/index.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Node.js site describes Node.js as an asynchronous event-driven JavaScript runtime."
    source_url: "https://nodejs.org/en"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@elastic/elasticsearch"
  install_command: "npm install @elastic/elasticsearch"
  module_formats: ["esm", "cjs"]
maintainer:
  name: gtback
  type: unknown
---

# Elasticsearch JS Client

## Overview
The official Elasticsearch client for Node.js.

## When to use
- You are working on a npm project and need: The official Elasticsearch client for Node.js.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @elastic/elasticsearch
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
- Latest stable recorded at creation: 9.6.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @elastic/elasticsearch version 9.6.1 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@elastic%2felasticsearch | 2026-12-12 |
| `ev-002` | Demand evidence: 3,259,179 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@elastic%2Felasticsearch | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
