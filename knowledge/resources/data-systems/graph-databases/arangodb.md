---
schema_version: "2.0.0"
id: tech:arangodb
record_revision: 2
kind: database_engine
name: "ArangoDB"
summary: "Multi-model database combining documents, key-value, and graph storage with the AQL query language in a single engine."
primary_category: data-systems
subcategory: graph-databases
tags: ["nosql", "graph-database", "distributed-systems", "open-source", "self-hosted"]
maintainer:
  name: "ArangoDB GmbH"
  type: company
  url: "https://www.arangodb.com"
external_ids:
  github_repo: arangodb/arangodb
links:
  official_site: "https://www.arangodb.com"
  documentation: "https://www.arangodb.com/docs/"
  repository: "https://github.com/arangodb/arangodb"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "ArangoDB Community Edition is Apache-2.0; enterprise edition and managed service are commercial."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Community Edition
      price_usd_month: 0
      summary: Open source; free for evaluation and non-commercial use.
    - name: Enterprise Edition
      price_usd_month: null
      summary: Advanced features, governance, SLAs, lifecycle support; pricing on request (Request Pricing).
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["AQL", "C++", "JavaScript"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: verified
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 3.12.5
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Your data mixes JSON documents with graph traversals that one engine should serve together.", evidence_ids: ["ev-002"]}
    - {statement: "You want native multi-model storage instead of joining a document store with a separate graph database.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload is a standard relational OLTP system better served by PostgreSQL or MySQL.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Multi-model flexibility requires deliberate collection modeling across documents, graphs, backups, and sharding.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:neo4j, relation: alternative_to, status: conditional, conditions: "ArangoDB stores graphs natively alongside documents, unlike Neo4j's dedicated property-graph model.", evidence_ids: ["ev-002"]}
  - {target_id: tech:mongodb, relation: alternative_to, status: conditional, conditions: "Both store documents; ArangoDB adds native graph collections and AQL traversals.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:orientdb", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "ArangoDB and OrientDB are both multi-model databases combining document and graph storage.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Set a strong root password, enable authentication, and keep the web UI behind your network controls."
lock_in:
  level: low
  notes: "Apache-2.0 community edition keeps exit costs low; enterprise features are separate."
evidence:
  - {id: ev-001, claim: "ArangoDB GitHub repository publishes the community edition source under the Apache License 2.0.", source_url: "https://github.com/arangodb/arangodb", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official ArangoDB documentation describes multi-model collections, AQL queries, and graph traversals.", source_url: "https://www.arangodb.com/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official arangodb/arangodb release v3.12.5 publishes ArangoDB 3.12.5."
    source_url: "https://github.com/arangodb/arangodb/releases/tag/v3.12.5"
    source_tier: "tier1_official_primary"
    version_scope: "3.12.5"
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:arangodb: pricing.tiers (source: https://arango.ai/pricing/).'
    source_url: https://arango.ai/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "ArangoDB enterprise and managed-service pricing were not verified in this record."
spec:
  data_model: "multi_model_document_graph_key_value"
  query_languages: ["AQL", "GraphQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# ArangoDB

## Overview
ArangoDB is a multi-model database that combines document, key-value, and graph storage in one engine queried with AQL. It targets applications whose data naturally mixes documents and relationships.

## When to use
- Your data mixes JSON documents with graph traversals that one engine should serve together.
- You want native multi-model storage instead of joining a document store with a separate graph database.

## When to avoid
- Your workload is a standard relational OLTP system better served by PostgreSQL or MySQL.

## Installation and setup
```bash
docker run -p 8529:8529 -e ARANGO_ROOT_PASSWORD=devpass -d arangodb/arangodb
```

## Configuration and usage
```aql
FOR v IN 1..3 OUTBOUND 'users:ada' knows
  RETURN v
```

## Limitations and trade-offs
- Multi-model flexibility requires deliberate collection modeling across documents, graphs, backups, and sharding.
- Enterprise features and managed clusters are licensed separately from the Apache-2.0 community edition.

## Security and trust
- Set a strong root password, enable authentication, and keep the web UI behind your network controls.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. ArangoDB enterprise and managed-service pricing were not verified in this record.
