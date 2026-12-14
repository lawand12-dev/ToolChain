---
schema_version: "2.0.0"
id: tech:terminusdb
record_revision: 1
kind: database_engine
name: "TerminusDB"
aliases: ["Terminus"]
summary: "Versioned document-graph database storing RDF-backed data with Git-like branching, schema constraints, and GraphQL and WOQL querying."
primary_category: data-systems
subcategory: graph-databases
tags: ["graph-database", "nosql", "graphql", "acid", "self-hosted"]
maintainer:
  name: "TerminusDB"
  type: company
  url: "https://terminusdb.com"
external_ids:
  github_repo: terminusdb/terminusdb
links:
  official_site: "https://terminusdb.com/"
  documentation: "https://terminusdb.com/docs/"
  repository: "https://github.com/terminusdb/terminusdb"
license:
  spdx: "Apache-2.0"
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "TerminusDB edition and licensing terms were not verified in this record; confirm terms before production adoption."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Open source self-host
      price_usd_month: 0
      summary: Free open-source self-hosting under its open-source license.
    - name: Enterprise self-managed
      price_usd_month: null
      summary: Enterprise pricing depends on deployment shape, operational risk, support expectations and the work required.
platforms: ["linux", "macos", "cloud"]
languages: ["GraphQL", "WOQL", "JavaScript"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "12.0.9"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2019-10-01'
    - major: '2'
      status: eol
      released_at: '2020-07-08'
      snapshot_path: "knowledge/versions/tech-terminusdb/2.md"
      migration_url: "https://api.github.com/repos/terminusdb/terminusdb/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2020-09-09'
      snapshot_path: "knowledge/versions/tech-terminusdb/3.md"
      migration_url: "https://api.github.com/repos/terminusdb/terminusdb/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2020-12-04'
      snapshot_path: "knowledge/versions/tech-terminusdb/4.md"
      migration_url: "https://api.github.com/repos/terminusdb/terminusdb/releases?per_page=100&page=1"
    - major: '10'
      status: eol
      released_at: '2021-09-10'
      snapshot_path: "knowledge/versions/tech-terminusdb/10.md"
      migration_url: "https://api.github.com/repos/terminusdb/terminusdb/releases?per_page=100&page=1"
    - major: '11'
      status: unknown
      released_at: '2023-01-30'
    - major: '12'
      status: current
      released_at: '2025-12-02'
fit:
  use_when:
    - {statement: "Data needs auditable version history with branching and merging like source control for documents and graphs.", evidence_ids: ["ev-002"]}
    - {statement: "Applications model linked data in GraphQL while enforcing schema constraints on writes.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a large-scale property graph traversal engine, or you have not verified edition licensing for production use.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Git-like versioning gives provenance and safe experimentation, but branch-heavy workflows add operational concepts teams must learn.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:neo4j, relation: alternative_to, status: conditional, conditions: "Both query connected data; TerminusDB versions document-graph data with branching while Neo4j excels at property graph traversal.", evidence_ids: ["ev-002"]}
  - {target_id: tech:janusgraph, relation: alternative_to, status: conditional, conditions: "Both store graphs; TerminusDB emphasizes versioned RDF documents while JanusGraph is a distributed property graph on Cassandra or HBase backends.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Create scoped API tokens per application and enable TLS; branch write access is equivalent to data modification rights."
lock_in:
  level: medium
  notes: "Open document-graph model with versioning, but WOQL queries, branching workflow, and hosted tiers are Terminus-specific."
evidence:
  - {id: ev-001, claim: "TerminusDB GitHub repository is a primary source for the versioned document-graph database implementation.", source_url: "https://github.com/terminusdb/terminusdb", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official TerminusDB documentation covers branches, schemas, GraphQL, and WOQL querying.", source_url: "https://terminusdb.com/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms terminusdb/terminusdb latest stable version 12.0.9 and license Apache-2.0 (accessed 2026-12-12).","source_url":"https://github.com/terminusdb/terminusdb/releases/tag/v12.0.9","source_tier":"tier2_registry_advisory","version_scope":"12.0.9","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official site: 'Open source, Apache-2.0. Free to run locally or self-host' and FAQ says commercial work focuses on enterprise deployment, support and managed paths; no amount in highlights. (accessed 2026-12-12).", "source_url": "https://terminusdb.com/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:terminusdb: versions.tracked_majors (source: https://github.com/terminusdb/terminusdb/releases).'
    source_url: https://github.com/terminusdb/terminusdb/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:terminusdb: pricing.tiers (source: https://terminusdb.com/pricing/).'
    source_url: https://terminusdb.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/terminusdb/terminusdb/releases?per_page=100&page=1). github releases terminusdb/terminusdb: major 1 last tag v1.1.3 published 2020-01-23; major…'
    source_url: https://api.github.com/repos/terminusdb/terminusdb/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "TerminusDB license terms, edition limits, and hosted options were not verified in this record."
  - "Managed hosting and enterprise support terms were not verified in this record."
spec:
  data_model: "versioned_document_graph_rdf"
  query_languages: ["GraphQL", "WOQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed"]
---

# TerminusDB

## Overview
TerminusDB is a versioned database that stores documents and graphs on an RDF foundation. Every change is committed to a branch that can be diffed and merged, schemas constrain document shapes, and clients query through GraphQL or the WOQL query language.

## When to use
- Data needs auditable version history with branching and merging like source control for documents and graphs.
- Applications model linked data in GraphQL while enforcing schema constraints on writes.

## When to avoid
- You need a large-scale property graph traversal engine, or you have not verified edition licensing for production use.

## Installation and setup
```bash
docker run -d --name terminusdb -p 6363:6363 terminusdb/terminusdb-server:latest
```

## Configuration and usage
```json
{
  "@type": "Person",
  "name": "Ada Lovelace",
  "knows": { "@type": "Person", "name": "Charles Babbage" }
}
```

## Limitations and trade-offs
- Git-like versioning gives provenance and safe experimentation, but branch-heavy workflows add operational concepts teams must learn.
- Branch workflows suit collaborative, auditable data; high-frequency operational writes may not need version overhead per commit.

## Security and trust
- Create scoped API tokens per application and enable TLS; branch write access is equivalent to data modification rights.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. TerminusDB license terms, edition limits, and hosted options were not verified in this record. Managed hosting and enterprise support terms were not verified in this record.
