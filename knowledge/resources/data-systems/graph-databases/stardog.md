---
schema_version: "2.0.0"
id: tech:stardog
record_revision: 2
kind: database_engine
name: "Stardog"
aliases: []
summary: "Enterprise knowledge graph platform storing RDF data with SPARQL querying, virtual graphs over relational sources, and governed access."
primary_category: data-systems
subcategory: graph-databases
tags: ["graph-database", "open-standard", "sql", "api-first"]
maintainer:
  name: "Stardog"
  type: company
  url: "https://www.stardog.com"
links:
  official_site: "https://www.stardog.com/"
  documentation: "https://docs.stardog.com/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: enterprise
  summary: "Stardog is a proprietary commercial platform; edition pricing and support terms were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Stardog Free
      price_usd_month: 0
      summary: Available at no cost as a renewable 1-year license; for exploring Stardog, including commercial use.
    - name: Stardog Enterprise
      price_usd_month: null
      summary: Enterprise license for on-premises or cloud deployments; contact sales for pricing, with needs reviewed to recommend best practices.
platforms: ["linux", "cloud"]
languages: ["SPARQL", "SQL", "GraphQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Enterprise data must be unified as a knowledge graph queried with standards-based SPARQL.", evidence_ids: ["ev-002"]}
    - {statement: "Relational sources need virtual graph access without copying every table into a triplestore.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a permissively licensed open-source graph engine, or your traversal workloads are simple property-graph lookups.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Standards-based RDF and virtualization ease integration, while commercial licensing and platform-specific mappings add adoption cost.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:neo4j, relation: alternative_to, status: conditional, conditions: "Both query connected data; Stardog is an RDF knowledge graph with SPARQL while Neo4j is a property graph database with Cypher.", evidence_ids: ["ev-002"]}
  - {target_id: tech:janusgraph, relation: alternative_to, status: conditional, conditions: "Both store graphs at scale; Stardog governs RDF knowledge graphs while JanusGraph is an open-source distributed property graph.", evidence_ids: ["ev-002"]}
  - target_id: "tech:arangodb"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "ArangoDB is a multi-model database with graph support while Stardog focuses on RDF knowledge graphs and SPARQL."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage", "database_credentials"]
  trust_notes: "Govern virtual graph mappings with least-privilege source credentials and enforce Stardog roles before exposing SPARQL endpoints."
lock_in:
  level: high
  notes: "Proprietary knowledge graph platform; RDF data is portable in principle, but mappings, reasoning, and virtual graph tooling are Stardog-specific."
evidence:
  - {id: ev-001, claim: "Stardog describes its enterprise knowledge graph platform for unifying and querying data.", source_url: "https://www.stardog.com/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Stardog documentation covers RDF storage, SPARQL, virtual graphs, and access control.", source_url: "https://docs.stardog.com/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Stardog site presents its enterprise knowledge graph platform for unifying and querying data."
    source_url: "https://www.stardog.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:stardog: pricing.tiers (source: https://www.stardog.com/pricing).'
    source_url: https://www.stardog.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Stardog edition pricing, deployment limits, and support terms were not verified in this record."
spec:
  data_model: "rdf_knowledge_graph"
  query_languages: ["SPARQL", "SQL", "GraphQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# Stardog

## Overview
Stardog is an enterprise knowledge graph platform built on RDF. Data can be materialized into the store or exposed through virtual graphs over SQL sources, queried with SPARQL, and governed with role-based access for applications and analysts.

## When to use
- Enterprise data must be unified as a knowledge graph queried with standards-based SPARQL.
- Relational sources need virtual graph access without copying every table into a triplestore.

## When to avoid
- You need a permissively licensed open-source graph engine, or your traversal workloads are simple property-graph lookups.

## Installation and setup
```bash
docker run -d --name stardog -p 5820:5820 stardog/stardog:latest
```

## Configuration and usage
```sparql
PREFIX foaf: <http://xmlns.com/foaf/0.1/>
SELECT ?person ?name WHERE {
  ?person a foaf:Person ;
          foaf:name ?name .
}
```

## Limitations and trade-offs
- Standards-based RDF and virtualization ease integration, while commercial licensing and platform-specific mappings add adoption cost.
- RDF modeling and mapping design determine query performance; property-graph simplicity is traded for standards and federation.

## Security and trust
- Govern virtual graph mappings with least-privilege source credentials and enforce Stardog roles before exposing SPARQL endpoints.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Stardog edition pricing, deployment limits, and support terms were not verified in this record.
