---
schema_version: "2.0.0"
id: tech:ravendb
record_revision: 1
kind: database_engine
name: "RavenDB"
aliases: []
summary: "Distributed document database providing ACID transactions, LINQ and RQL queries, indexes, and cluster replication for application data."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "distributed-systems", "self-hosted", "source-available", "acid"]
maintainer:
  name: "RavenDB"
  type: company
  url: "https://ravendb.net"
external_ids:
  github_repo: ravendb/ravendb
links:
  official_site: "https://ravendb.net/"
  documentation: "https://docs.ravendb.net/"
  repository: "https://github.com/ravendb/ravendb"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: enterprise
  summary: "RavenDB is offered under commercial license-key editions with a community tier; edition terms were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: On-Demand Payment
      price_usd_month: null
      summary: Pay per minute of instance runtime, with minute granularity and a one-hour minimum; no commitment.
    - name: Yearly with NO upfront payment
      price_usd_month: null
      summary: One-year commitment, paid monthly; 5% discount off the running cost. Production products only.
    - name: Yearly WITH an Upfront payment
      price_usd_month: null
      summary: One-year commitment, paid in advance; 10% discount off the running cost. Production products only.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["C#", "JavaScript"]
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
  latest_stable: "7.2.11"
  lts: null
  tracked_majors:
    - major: '5'
      status: unknown
      released_at: "2023-08-01"
    - major: '6'
      status: unknown
      released_at: "2023-10-02"
    - major: '7'
      status: current
      released_at: "2025-02-04"
fit:
  use_when:
    - {statement: "Applications needing distributed document storage with strong consistency, cluster failover, and index-driven queries in .NET or JVM stacks.", evidence_ids: ["ev-002"]}
    - {statement: "Teams wanting ACID document transactions across collections with replication and sharding managed by the database.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require a permissively licensed open-source database with no license-key activation, or a purely embedded local store.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Document modelling with cluster ACID simplifies app data, at the cost of commercial licensing and RavenDB-specific index and RQL semantics.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:mongodb, relation: alternative_to, status: conditional, conditions: "Both are distributed document databases; RavenDB emphasizes ACID across collections and RQL/LINQ while MongoDB centers the broader document ecosystem.", evidence_ids: ["ev-002"]}
  - {target_id: tech:couchbase, relation: alternative_to, status: conditional, conditions: "Both serve distributed JSON documents; RavenDB uses license-key cluster editions with RQL while Couchbase uses its own document and SQL++ model.", evidence_ids: ["ev-002"]}
  - {target_id: tech:couchdb, relation: alternative_to, status: conditional, conditions: "Both store JSON documents; RavenDB adds cluster ACID transactions and indexes while CouchDB centers replication and document revision views.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Protect RavenDB certificates, enable encrypted client communication, and scope client certificates per application and cluster."
lock_in:
  level: medium
  notes: "JSON documents export cleanly, but RQL, indexes, license tiers, and cluster topology shape migration effort."
evidence:
  - {id: ev-001, claim: "RavenDB official site presents RavenDB as a distributed NoSQL document database with ACID transactions.", source_url: https://ravendb.net/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official RavenDB documentation covers clusters, documents, indexes, RQL, replication, and licensing editions.", source_url: https://docs.ravendb.net/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms ravendb/ravendb latest stable version 7.2.11 (accessed 2026-12-12).","source_url":"https://github.com/ravendb/ravendb/releases/tag/7.2.11","source_tier":"tier2_registry_advisory","version_scope":"7.2.11","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Registry metadata (NuGet) lists MIT for this package (accessed 2026-12-12).", "source_url": "https://api.nuget.org/v3-flatcontainer/ravendb.client/7.2.11/ravendb.client.nuspec", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:ravendb: versions.tracked_majors (source: https://github.com/ravendb/ravendb/releases).'
    source_url: https://github.com/ravendb/ravendb/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:ravendb: pricing.tiers (source: https://docs.ravendb.net/cloud/cloud-pricing-payment-billing).'
    source_url: https://docs.ravendb.net/cloud/cloud-pricing-payment-billing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "RavenDB license-key edition boundaries, per-component license terms, and pricing were not verified in this record."
spec:
  data_model: "document"
  query_languages: ["RQL", "LINQ", "JavaScript indexes"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed", "distributed"]
---

# RavenDB

## Overview
RavenDB is a distributed document database storing JSON documents with ACID transactions across collections. Clusters replicate and shard data, indexes are built from LINQ or JavaScript definitions, and queries use RQL or client LINQ APIs.

## When to use
- Applications needing distributed document storage with strong consistency, cluster failover, and index-driven queries in .NET or JVM stacks.
- Teams wanting ACID document transactions across collections with replication and sharding managed by the database.

## When to avoid
- You require a permissively licensed open-source database with no license-key activation, or a purely embedded local store.

## Installation and setup
```bash
docker run -d --name ravendb -p 8080:80 ravendb/ravendb:latest
```

## Configuration and usage
```csharp
using var store = new DocumentStore { Urls = new[] { "http://localhost:8080" } };
store.Initialize();
using var session = store.OpenSession();
session.Store(new { Name = "Ada" }, "users/1");
await session.SaveChangesAsync();
```

## Limitations and trade-offs
- Document modelling with cluster ACID simplifies app data, at the cost of commercial licensing and RavenDB-specific index and RQL semantics.
- License-key activation and edition-gated cluster features must be planned before production; community limits do not fit every topology.

## Security and trust
- Protect RavenDB certificates, enable encrypted client communication, and scope client certificates per application and cluster.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. RavenDB license-key edition boundaries, per-component license terms, and pricing were not verified in this record.
