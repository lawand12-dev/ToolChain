---
schema_version: "2.0.0"
id: tech:neptune
record_revision: 2
kind: database_engine
name: "Amazon Neptune"
aliases: ["Neptune"]
summary: "AWS-managed graph database supporting property graphs with Gremlin and Cypher plus RDF with SPARQL in one service."
primary_category: data-systems
subcategory: graph-databases
tags: ["graph-database", "managed-saas", "distributed-systems"]
maintainer:
  name: "Amazon Web Services"
  type: company
  url: "https://aws.amazon.com"
links:
  official_site: "https://aws.amazon.com/neptune/"
  documentation: "https://docs.aws.amazon.com/neptune/latest/userguide/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Amazon Neptune is a proprietary AWS managed service billed by usage; pricing tiers and limits were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: on-demand
      price_usd_month: null
      summary: Pay by the hour for database instances, with no long-term commitments or upfront fees; usage-based charges also apply for storage and I/O.
    - name: serverless
      price_usd_month: null
      summary: Neptune Database capacity is billed per second in Neptune Capacity Units (NCUs); pay for active database capacity and storage consumed.
    - name: Database Savings Plans
      price_usd_month: null
      summary: Commit to a specific amount of usage measured in $/hour over a 1-year term in exchange for savings.
platforms: ["cloud"]
languages: ["Gremlin", "Cypher", "SPARQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You are already on AWS and need a managed property-graph database with Gremlin or Cypher.", evidence_ids: ["ev-002"]}
    - {statement: "Your workload mixes property-graph data and RDF/SPARQL data in one service.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a portable, self-hosted graph engine or data residency outside AWS.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Query vocabulary support (Gremlin, Cypher, SPARQL) differs by engine behavior; test traversal semantics against the chosen engine.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:neo4j, relation: alternative_to, status: conditional, conditions: "Both are property-graph databases; Neptune is AWS-managed while Neo4j can be self-hosted.", evidence_ids: ["ev-002"]}
  - {target_id: tech:arangodb, relation: alternative_to, status: conditional, conditions: "Both handle graph data; Neptune is a dedicated AWS graph service with RDF support.", evidence_ids: ["ev-002"]}
  - {target_id: tech:dgraph, relation: alternative_to, status: conditional, conditions: "Both are graph databases for connected data; Neptune is AWS-managed with Gremlin, Cypher, and SPARQL while Dgraph is distributed and self-hosted.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Use IAM least-privilege policies, VPC placement, and encryption at rest; never expose graph endpoints without authentication controls."
lock_in:
  level: high
  notes: "AWS APIs, Neptune Analytics, and graph query dialects bind workloads to Amazon Web Services."
evidence:
  - {id: ev-001, claim: "AWS describes Amazon Neptune as a managed graph database service for property graphs and RDF data.", source_url: "https://aws.amazon.com/neptune/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Neptune documentation covers Gremlin, Cypher, SPARQL, clusters, and Neptune Analytics.", source_url: "https://docs.aws.amazon.com/neptune/latest/userguide/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "The official Amazon Neptune page presents Neptune as a managed AWS graph database service offered under AWS terms."
    source_url: "https://aws.amazon.com/neptune/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:neptune: pricing.tiers (source: https://aws.amazon.com/neptune/pricing/).'
    source_url: https://aws.amazon.com/neptune/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Neptune pricing tiers, instance limits, and regional availability were not verified in this record."
spec:
  data_model: "property_graph_and_rdf"
  query_languages: ["Gremlin", "Cypher", "SPARQL"]
  acid_support: true
  deployment_modes: ["managed", "distributed"]
---

# Amazon Neptune

## Overview
Amazon Neptune is AWS's managed graph database service for property graphs and RDF data. A single cluster serves Gremlin and Cypher traversals or SPARQL queries over triples, with replicated storage and point-in-time recovery.

## When to use
- You are already on AWS and need a managed property-graph database with Gremlin or Cypher.
- Your workload mixes property-graph data and RDF/SPARQL data in one service.

## When to avoid
- You need a portable, self-hosted graph engine or data residency outside AWS.

## Installation and setup
```bash
aws neptune create-db-cluster \
  --db-cluster-identifier app-graph \
  --engine neptune \
  --master-username admin \
  --master-user-password "$DB_PASSWORD"
```

## Configuration and usage
```bash
curl -X POST --data-urlencode "query=SELECT ?s WHERE { ?s ?p ?o } LIMIT 10" \
  https://<cluster-endpoint>:8182/sparql
```

## Limitations and trade-offs
- Query vocabulary support (Gremlin, Cypher, SPARQL) differs by engine behavior; test traversal semantics against the chosen engine.
- Cluster throughput and storage pricing scale with the AWS managed model; compare self-hosted engines with full cost modeling.

## Security and trust
- Use IAM least-privilege policies, VPC placement, and encryption at rest; never expose graph endpoints without authentication controls.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Neptune pricing tiers, instance limits, and regional availability were not verified in this record.
