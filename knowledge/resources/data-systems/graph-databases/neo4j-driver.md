---
schema_version: "2.0.0"
id: "tech:neo4j-driver"
record_revision: 3
kind: "library"
name: "Neo4j Node Driver"
aliases: []
summary: "The official Neo4j driver for Javascript."
primary_category: "data-systems"
subcategory: "graph-databases"
tags: ["open-source"]
external_ids: {npm_package: "neo4j-driver", github_repo: "neo4j/neo4j-javascript-driver"}
links:
  official_site: null
  documentation: "https://neo4j.com/docs/javascript-manual/current/"
  repository: "https://github.com/neo4j/neo4j-javascript-driver"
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
  note: "Listed on the npm registry at version 6.3.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.3.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-11-25"},{"major":"1","status":"eol","released_at":"2016-04-21","snapshot_path":"knowledge/versions/tech-neo4j-driver/1.md","migration_url":"https://registry.npmjs.org/neo4j-driver"},{"major":"3","status":"eol","released_at":"2023-04-28","snapshot_path":"knowledge/versions/tech-neo4j-driver/3.md","migration_url":"https://registry.npmjs.org/neo4j-driver"},{"major":"4","status":"eol","released_at":"2019-12-04","snapshot_path":"knowledge/versions/tech-neo4j-driver/4.md","migration_url":"https://registry.npmjs.org/neo4j-driver"},{"major":"5","status":"unknown","released_at":"2022-09-08"},{"major":"6","status":"current","released_at":"2025-10-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The official Neo4j driver for Javascript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:rxjs
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The neo4j-driver runs in Node.js applications."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:neo4j"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The JavaScript driver connects applications to Neo4j database servers."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the neo4j-driver repository states Apache-2.0 terms.", source_url: "https://github.com/neo4j/neo4j-javascript-driver/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official neo4j-driver repository README describes neo4j-driver and its usage.", source_url: "https://github.com/neo4j/neo4j-javascript-driver/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json manifest in the neo4j-driver repository declares the neo4j-driver package.", source_url: "https://github.com/neo4j/neo4j-javascript-driver/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official neo4j/neo4j-javascript-driver release 6.3.2 confirms neo4j-driver version 6.3.2 published."
    source_url: "https://github.com/neo4j/neo4j-javascript-driver/releases/tag/6.3.2"
    source_tier: "tier1_official_primary"
    version_scope: "6.3.2"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official neo4j-driver documentation describes using neo4j-driver."
    source_url: "https://neo4j.com/docs/javascript-manual/current/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official neo4j/neo4j-javascript-driver releases page lists published neo4j-driver releases."
    source_url: "https://github.com/neo4j/neo4j-javascript-driver/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "neo4j-driver"
  install_command: "npm install neo4j-driver"
  module_formats: ["cjs"]
maintainer:
  name: jakewins
  type: unknown
---

# Neo4j Node Driver

## Overview
The official Neo4j driver for Javascript.

## When to use
- You are working on a npm project and need: The official Neo4j driver for Javascript.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install neo4j-driver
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
- Latest stable recorded at creation: 6.3.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists neo4j-driver version 6.3.2 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/neo4j-driver | 2026-12-12 |
| `ev-002` | Demand evidence: 1,315,485 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/neo4j-driver | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
