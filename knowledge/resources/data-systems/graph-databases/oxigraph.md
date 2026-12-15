---
schema_version: "2.0.0"
id: tech:oxigraph
record_revision: 2
kind: database_engine
name: "Oxigraph"
aliases: []
summary: "RDF graph database providing SPARQL querying and updating over triple stores with embedded and server deployments."
primary_category: data-systems
subcategory: graph-databases
tags: ["graph-database", "nosql", "open-source", "embedded", "rust", "self-hosted"]
maintainer:
  name: "Oxigraph contributors"
  type: community
  url: "https://oxigraph.org"
external_ids:
  github_repo: oxigraph/oxigraph
links:
  official_site: "https://oxigraph.org/"
  documentation: "https://oxigraph.org/docs/"
  repository: "https://github.com/oxigraph/oxigraph"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Oxigraph is dual-licensed under Apache-2.0 and MIT; this record records the Apache-2.0 SPDX identifier."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Rust", "SPARQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.5.14"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-08-09"
fit:
  use_when:
    - {statement: "Applications need an embeddable or self-hosted RDF triple store queryable with standard SPARQL.", evidence_ids: ["ev-002"]}
    - {statement: "Knowledge-graph features must store and update triples from Rust programs without a separate database server.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a property-graph engine with Cypher-style traversal, or horizontal distributed clustering as a core requirement.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Standards-based RDF and SPARQL give portability, but the model differs from property-graph databases such as Neo4j.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:neo4j, relation: alternative_to, status: conditional, conditions: "Both query connected data; Oxigraph stores RDF triples with SPARQL while Neo4j is a property graph queried with Cypher.", evidence_ids: ["ev-002"]}
  - {target_id: tech:stardog, relation: alternative_to, status: conditional, conditions: "Both provide RDF and SPARQL knowledge-graph platforms; Oxigraph is an open-source embedded and server engine while Stardog adds enterprise tooling.", evidence_ids: ["ev-002"]}
  - target_id: "tech:rust"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Oxigraph's core database is implemented as a Rust library."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["persistent_storage", "network_socket"]
  trust_notes: "Oxigraph can run embedded or as a server; in server mode authenticate clients and enable TLS before exposing SPARQL endpoints."
lock_in:
  level: low
  notes: "Open-source engine speaking standard SPARQL over RDF; triple data remains portable across compliant stores."
evidence:
  - {id: ev-001, claim: "Oxigraph GitHub repository publishes Oxigraph under Apache-2.0 and MIT license files.", source_url: "https://github.com/oxigraph/oxigraph", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Oxigraph documentation covers the SPARQL engine, triple stores, and Rust and Python bindings.", source_url: "https://oxigraph.org/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official oxigraph/oxigraph release v0.5.14 confirms latest stable version 0.5.14.", source_url: "https://github.com/oxigraph/oxigraph/releases/tag/v0.5.14", source_tier: "tier1_official_primary", version_scope: "0.5.14", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official oxigraph/oxigraph releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/oxigraph/oxigraph/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Oxigraph repository README describes the database as a Rust library within Oxigraph."
    source_url: "https://raw.githubusercontent.com/oxigraph/oxigraph/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Oxigraph distributed clustering support was not verified in this record; deployments here are embedded and single-server."
spec:
  data_model: "rdf_triple_store"
  query_languages: ["SPARQL"]
  acid_support: true
  deployment_modes: ["embedded", "self_hosted"]
---

# Oxigraph

## Overview
Oxigraph is a graph database implementing the RDF data model. It stores triples, evaluates SPARQL queries and updates, and offers Rust libraries plus a server binary so the same engine can embed in desktop tools or serve network clients.

## When to use
- Applications need an embeddable or self-hosted RDF triple store queryable with standard SPARQL.
- Knowledge-graph features must store and update triples from Rust programs without a separate database server.

## When to avoid
- You need a property-graph engine with Cypher-style traversal, or horizontal distributed clustering as a core requirement.

## Installation and setup
```bash
cargo install oxigraph
```

## Configuration and usage
```sparql
PREFIX ex: <https://example.org/>
SELECT ?person ?name WHERE { ?person ex:name ?name . }
INSERT DATA { ex:ada ex:name "Ada" }
```

## Limitations and trade-offs
- Standards-based RDF and SPARQL give portability, but the model differs from property-graph databases such as Neo4j.
- RDF triples and SPARQL suit linked data; teams wanting labelled property graphs and Cypher should compare Neo4j-family engines.

## Security and trust
- Oxigraph can run embedded or as a server; in server mode authenticate clients and enable TLS before exposing SPARQL endpoints.
- In server deployments, restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Oxigraph distributed clustering support was not verified in this record; deployments here are embedded and single-server.
