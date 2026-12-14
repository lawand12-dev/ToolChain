---
schema_version: "2.0.0"
id: tech:typedb
record_revision: 1
kind: database_engine
name: "TypeDB"
aliases: []
summary: "Typed knowledge-graph database storing entities, relations, and hyperrelations defined in TypeQL schemas with logical inference and ACID transactions."
primary_category: data-systems
subcategory: graph-databases
tags: ["graph-database", "nosql", "acid", "open-source", "self-hosted", "typed"]
maintainer:
  name: "Vaticle"
  type: company
  url: "https://vaticle.com"
external_ids:
  github_repo: typedb/typedb
links:
  official_site: "https://typedb.com/"
  documentation: "https://typedb.com/docs"
  repository: "https://github.com/typedb/typedb"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "TypeDB is Apache-2.0 open source; TypeDB Cloud and enterprise clustering offerings are billed separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["TypeQL", "Java"]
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
  latest_stable: "3.16.0-rc1"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2016-09-15'
    - major: '1'
      status: eol
      released_at: '2017-12-14'
      snapshot_path: "knowledge/versions/tech-typedb/1.md"
      migration_url: "https://api.github.com/repos/typedb/typedb/releases?per_page=100&page=1"
    - major: '2'
      status: unknown
      released_at: '2021-04-01'
    - major: '3'
      status: current
      released_at: '2024-12-20'
fit:
  use_when:
    - {statement: "Knowledge graphs with strict typed schemas, polymorphic relations, and rules where invalid states should be unrepresentable.", evidence_ids: ["ev-002"]}
    - {statement: "Applications needing hyperrelations and inference over entities rather than free-form property-graph labels.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need Cypher-style property-graph traversal at scale, or RDF standards interoperability as the primary requirement.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "TypeQL schemas and inference catch modelling errors early, at the cost of learning a domain-specific schema language and smaller ecosystem.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:neo4j, relation: alternative_to, status: conditional, conditions: "Both query connected data; TypeDB enforces typed schema and inference with TypeQL while Neo4j is a property graph queried with Cypher.", evidence_ids: ["ev-002"]}
  - {target_id: tech:oxigraph, relation: alternative_to, status: conditional, conditions: "Both serve knowledge graphs; TypeDB uses typed TypeQL schemas and hyperrelations while Oxigraph stores RDF triples queried with SPARQL.", evidence_ids: ["ev-002"]}
  - {target_id: tech:stardog, relation: alternative_to, status: conditional, conditions: "Both address knowledge-graph workloads; TypeDB is Apache-2.0 with TypeQL schemas while Stardog adds enterprise RDF and reasoning tooling.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "TypeDB users control schema and data write access; scope database users per service and restrict the TypeDB port to trusted networks."
lock_in:
  level: medium
  notes: "Apache-2.0 engine, but TypeQL schemas, rules, and inference semantics require modelling rewrites to exit."
evidence:
  - {id: ev-001, claim: "TypeDB GitHub repository publishes TypeDB under the Apache License 2.0.", source_url: https://github.com/typedb/typedb, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official TypeDB documentation covers TypeQL schemas, entities and relations, inference, and clustering.", source_url: https://typedb.com/docs, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms typedb/typedb latest stable version 3.16.0-rc1 (accessed 2026-12-12).","source_url":"https://github.com/typedb/typedb/releases/tag/3.16.0-rc1","source_tier":"tier2_registry_advisory","version_scope":"3.16.0-rc1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:typedb: versions.tracked_majors (source: https://github.com/typedb/typedb/releases).'
    source_url: https://github.com/typedb/typedb/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/typedb/typedb/releases?per_page=100&page=1). github releases typedb/typedb: major 0 last tag 0.18.0 published 2017-11-27; major 2 first tag 2.0…'
    source_url: https://api.github.com/repos/typedb/typedb/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "TypeDB Cloud pricing, cluster limits, and TypeQL compatibility across major versions were not verified in this record."
spec:
  data_model: "typed_knowledge_graph"
  query_languages: ["TypeQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "distributed", "managed"]
---

# TypeDB

## Overview
TypeDB is a knowledge-graph database whose data is defined by a TypeQL schema of entity types, relation types, attributes, and rules. Instances can be hyperrelations with their own attributes, and queries use TypeQL matching with logical inference over the schema.

## When to use
- Knowledge graphs with strict typed schemas, polymorphic relations, and rules where invalid states should be unrepresentable.
- Applications needing hyperrelations and inference over entities rather than free-form property-graph labels.

## When to avoid
- You need Cypher-style property-graph traversal at scale, or RDF standards interoperability as the primary requirement.

## Installation and setup
```bash
docker run -d --name typedb -p 1729:1729 typedb/typedb:latest
```

## Configuration and usage
```typeql
define
person sub entity, owns name;
name sub attribute, value string;
insert
$person isa person, has name "Ada";
```

## Limitations and trade-offs
- TypeQL schemas and inference catch modelling errors early, at the cost of learning a domain-specific schema language and smaller ecosystem.
- TypeQL schema design is upfront work; teams used to schemaless graphs must model every entity and relation type before inserting data.

## Security and trust
- TypeDB users control schema and data write access; scope database users per service and restrict the TypeDB port to trusted networks.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. TypeDB Cloud pricing, cluster limits, and TypeQL compatibility across major versions were not verified in this record.
