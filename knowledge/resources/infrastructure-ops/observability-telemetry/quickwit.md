---
schema_version: "2.0.0"
id: "tech:quickwit"
record_revision: 2
kind: "database_engine"
name: "Quickwit"
aliases: []
summary: "Distributed full-text search engine indexing log, trace, and document data on object storage with a REST search API, designed for affordable log analytics at scale."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source", "full-text-search", "observability", "distributed-systems", "api-first"]
maintainer:
  name: "Quickwit"
  type: "company"
  url: "https://quickwit.io/"
external_ids:
  github_repo: "quickwit/quickwit"
links:
  official_site: "https://quickwit.io/"
  documentation: "https://quickwit.io/docs/"
  repository: "https://github.com/quickwit/quickwit"
  changelog: "https://github.com/quickwit/quickwit/releases"
  pricing: "https://quickwit.io/pricing"
  security_advisories: "https://github.com/quickwit/quickwit/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Apache-2.0 open-source engine free to self-host; Quickwit Cloud/commercial tiers are separate offerings with their own pricing."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Quickwit (community, open and free)
      price_usd_month: 0
      summary: Community-based open and free search software for logs and traces.
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 open-source core; hosted Quickwit Cloud is a separate commercial service."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.9.3"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You need cheap full-text search over logs/traces/documents at scale, indexing into S3-compatible object storage with a simple REST search API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need ACID transactions, relational joins, or a general OLAP warehouse — Quickwit is a search/index engine, not a transactional database."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Object-storage-native log search with low storage cost, traded against eventual-indexing semantics and a search-only data model."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OTEL logs/traces are commonly ingested (via sources/collectors) into Quickwit indexes for full-text search and analytics."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:loki"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Full-text log-search alternative to Loki for teams wanting inverted-index search over object-stored logs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:elasticsearch"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Quickwit provides search over logs and documents from object storage, while Elasticsearch stores and indexes data in its own cluster."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listener", "object_storage_access", "outbound_network"]
  trust_notes: "Quickwit indexes raw logs that may contain secrets/PII: restrict API access, encrypt object storage, and govern retention/deletion per index like a log platform."
evidence:
  - id: "ev-001"
    claim: "The quickwit/quickwit repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/quickwit/quickwit/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Quickwit documentation covers indexes/sources, ingestion, the REST search API, deployment modes, and object-storage backends."
    source_url: "https://quickwit.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 0.9.3 confirmed via Official GitHub quickwit-oss/quickwit release v0.9.3 (quickwit.io links this repo as the official one; the record's quickwit/quickwit repo carries no tags). (accessed 2026-12-12)."
    source_url: https://github.com/quickwit-oss/quickwit/releases/tag/v0.9.3
    source_tier: tier1_official_primary
    version_scope: "0.9.3"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:quickwit: pricing.tiers (source: https://quickwit.io/).'
    source_url: https://quickwit.io/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Latest stable Quickwit release number is not pinned here; check quickwit/quickwit releases before pinning images/binaries."
spec:
  data_model: "inverted-index full-text search over log/document records"
  query_languages: ["Quickwit query syntax (REST search API)"]
  acid_support: false
  deployment_modes: ["self_hosted", "distributed", "managed"]
  indexing_engines: ["Tantivy-based inverted indexes on object storage"]
  replication_modes: ["index replication across nodes (cluster mode)"]
  wire_protocol: "HTTP/REST"
  extension_ecosystem: null
  backup_pitr: null
---

# Quickwit

## Overview
Quickwit is the Apache-2.0, Rust-built distributed search engine for log/trace/document data: data sources stream
records into indexes whose segments live on S3-compatible object storage (with local cache), and queries run through a
REST search API with a Lucene-like query syntax. Its design centre is making full-text log search cheap at scale by
pushing storage to object stores instead of hot local disks.

## When to use
- You need cheap full-text search over logs/traces/documents at scale, indexing into S3-compatible object storage with a simple REST search API.

## When to avoid
- You need ACID transactions, relational joins, or a general OLAP warehouse — Quickwit is a search/index engine, not a transactional database.

## Installation and setup
Run a single-node instance with the official binary/Docker image, create an index, and ingest via a source
(file/HTTP/Kafka etc. per docs):

```bash
docker run -p 7280:7280 quickwit/quickwit run
curl -s http://localhost:7280/api/v1/indexes
```

## Configuration and usage
An index config declares fields, tokenizers, and retention; search is a single REST query:

```bash
curl -X POST http://localhost:7280/api/v1/indexes -d '{"index_id":"logs","source":{"source_id":"logs","input_format":"json","type":"file","filepath":"/var/log/app.json"},"field_mappings":{"message":{"type":"text","tokenizer":"default"}}}'
curl 'http://localhost:7280/api/v1/logs/search?query=message%3A%22timeout%22&max_hits=10'
```

## Limitations and trade-offs
- Search-only semantics: no ACID, joins, or updates-in-place; correcting data means reindexing/deleting segments by policy.
- Freshness and query latency depend on segment merging/object-storage characteristics; validate against your ingest rate.

## Security and trust
- Indexes contain raw log content: apply auth/TLS, network restriction, and per-index retention/redaction policies.
- Object-storage credentials are powerful: scope bucket/prefix access to the Quickwit nodes that need it.

## Version notes
- Quickwit follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases before pinning images/binaries.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The quickwit/quickwit repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Quickwit documentation covers indexes/sources, ingestion, the REST search API, deployment modes, and object-storage backends. | quickwit.io | 2026-12-11 |

**Unknowns:** Latest stable Quickwit release number is not pinned here; check quickwit/quickwit releases before pinning images/binaries.
