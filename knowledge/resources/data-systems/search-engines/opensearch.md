---
schema_version: 2.0.0
id: tech:opensearch
record_revision: 2
kind: database_engine
name: OpenSearch
aliases:
- opensearch-project
- os
summary: Apache-2.0 distributed search and analytics engine (fork of Elasticsearch 7.10) with Lucene-based full-text/vector search, Dashboards, and a plugin ecosystem under the OpenSearch Software Foundation.
primary_category: data-systems
subcategory: search-engines
tags:
- open-source
- full-text-search
- analytics
- vector-search
- distributed-systems
maintainer:
  name: OpenSearch Software Foundation
  type: foundation
  url: https://opensearch.org
external_ids:
  purl: pkg:docker/opensearchproject/opensearch
  github_repo: opensearch-project/OpenSearch
  context7_id: /opensearch-project/opensearch
links:
  official_site: https://opensearch.org
  documentation: https://docs.opensearch.org/latest/
  repository: https://github.com/opensearch-project/OpenSearch
  changelog: https://github.com/opensearch-project/OpenSearch/releases
  security_advisories: https://github.com/opensearch-project/OpenSearch/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source engine and Dashboards; Amazon OpenSearch Service managed clusters are billed separately.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- cloud
languages:
- Java
- REST
software_status:
  state: active
  replaced_by: null
  note: OpenSearch 3.10.1 verified on 2026-12-11 from GitHub releases/latest; Apache-2.0 confirmed via GitHub license endpoint; Docker tag opensearchproject/opensearch:3.10.1 verified on Docker Hub.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 3.10.1
  lts: null
  tracked_majors:
  - major: '3'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You need a self-hostable, Apache-2.0 distributed search/analytics engine with full-text, aggregations, and k-NN vector search plus Dashboards.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a lightweight single-node search appliance rather than a JVM distributed cluster (compare Meilisearch/Typesense).
    evidence_ids:
    - ev-002
  - statement: Your compliance forbids JVM-stack operational overhead or you only need embedded full-text in the app process.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Open governance and Elasticsearch-7-era API familiarity with modern k-NN, traded against JVM resource footprint and cluster operations complexity.
    evidence_ids:
    - ev-001
    - ev-002
relationships:
- target_id: tech:meilisearch
  relation: alternative_to
  source_version_range: null
  target_version_range: '>=1.0'
  conditions: Lightweight typo-tolerant search alternative when single-node simplicity beats distributed analytics depth.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:typesense
  relation: alternative_to
  source_version_range: null
  target_version_range: '>=30.0'
  conditions: Instant-search alternative with smaller operational footprint and different document model.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:opentelemetry
  relation: works_with
  source_version_range: '>=3.0'
  target_version_range: '>=1.0'
  conditions: Receives OpenTelemetry logs/traces/metrics via Data Prepper pipelines.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - network_listener
  - filesystem_read_write
  - outbound_network
  trust_notes: 'Never run production OpenSearch with the security plugin disabled outside localhost dev: enable the security plugin (TLS, authN/Z, audit logs) — the single-node demo image disables it by default for bootstrapping only.'
evidence:
- id: ev-001
  claim: OpenSearch 3.10.1 is the latest GitHub release of opensearch-project/OpenSearch (2026-11-24) and the project is Apache-2.0 licensed.
  source_url: https://github.com/opensearch-project/OpenSearch/releases
  source_tier: tier1_official_primary
  version_scope: 3.10.1
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official OpenSearch docs describe the distributed search/aggregation engine, Dashboards, security plugin, and k-NN vector search.
  source_url: https://docs.opensearch.org/latest/
  source_tier: tier1_official_primary
  version_scope: 3.x
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official opensearch-project/OpenSearch LICENSE.txt file presents the Apache-2.0 terms governing the project codebase."
  source_url: "https://github.com/opensearch-project/OpenSearch/blob/main/LICENSE.txt"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Managed Amazon OpenSearch Service version lag and feature parity with self-hosted 3.10 should be checked before assuming upgrade equivalence.
spec:
  data_model: document_search_and_vector
  query_languages:
  - REST JSON Query DSL
  - OpenSearch SQL/PPL
  acid_support: false
  deployment_modes:
  - self_hosted
  - managed
  - distributed
  indexing_engines:
  - Apache Lucene inverted index
  - k-NN (Lucene/faiss/nmslib engines)
  replication_modes:
  - shard replication across cluster nodes (primary/replica)
  wire_protocol: REST/HTTP (9200) and transport protocol (9300)
  extension_ecosystem: OpenSearch Dashboards, Data Prepper, security/SQL/alerting plugins, Amazon managed service
  backup_pitr: true
---

# OpenSearch

## Overview
OpenSearch is an Apache-2.0 distributed search and analytics engine forked from Elasticsearch 7.10 under the OpenSearch Software Foundation (Linux Foundation). Built on Apache Lucene, it provides full-text search, aggregations, observability log/trace storage, and k-NN vector search, paired with OpenSearch Dashboards for visualization. All components are Apache-2.0, making it the default choice when Elasticsearch's current SSPL/Elastic licensing is unacceptable.

## When to use
- Log analytics/observability backends and site/app search needing distributed relevance, aggregations, and Dashboards.
- Vector + keyword hybrid search (k-NN plugin) in a single Apache-2.0 system.
- Organizations requiring an OSI-open search engine with permissive redistribution.

## When to avoid
- Tiny single-node search needs where Meilisearch/Typesense-class simplicity wins.
- Workloads needing strict transactional semantics (it is a search engine, not a system of record).

## Installation and setup
```bash
docker run -d --name opensearch \
  -p 9200:9200 -p 9600:9600 \
  -e "discovery.type=single-node" \
  -e "DISABLE_SECURITY_PLUGIN=true" \
  -e "OPENSEARCH_JAVA_OPTS=-Xms512m -Xmx512m" \
  opensearchproject/opensearch:3.10.1

curl http://localhost:9200
```

## Configuration and usage
Index and search over REST (dev posture above disables the security plugin — see Security):

```bash
curl -XPUT http://localhost:9200/catalog \
  -H 'Content-Type: application/json' -d '{
    "settings": {"index": {"number_of_shards": 1, "number_of_replicas": 0}},
    "mappings": {"properties": {
      "name": {"type": "text", "fields": {"keyword": {"type": "keyword"}}},
      "kind": {"type": "keyword"},
      "embedding": {"type": "knn_vector", "dimension": 384}
    }}}'

curl http://localhost:9200/catalog/_search -H 'Content-Type: application/json' -d '{
  "query": {"multi_match": {"query": "task runner", "fields": ["name^3", "kind"]}},
  "aggs": {"kinds": {"terms": {"field": "kind"}}}
}'
```

## Limitations and trade-offs
- JVM cluster operations (shard sizing, JVM heap, rolling upgrades) are real day-2 work; managed service trades cost for simplicity.
- Mapping/analyzers need deliberate design; dynamic mappings invite production surprises.
- Version/feature lag vs Amazon managed OpenSearch exists — verify parity per release.

## Security and trust
- The `DISABLE_SECURITY_PLUGIN=true` demo posture is localhost-only; production must enable the security plugin (TLS on transport/REST, internal users/roles, audit logging).
- Snapshot repositories (S3) need least-privilege credentials; encrypt at rest and in transit.

## Version notes
- `3.10.1` is the latest verified stable release (2026-11-24, observed 2026-12-11; Docker tag verified).
- OpenSearch releases minor versions frequently; pin cluster and Dashboards to the same minor.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `3.10.1` and `Apache-2.0` license | GitHub opensearch-project/OpenSearch releases + license | 2026-12-11 |
| `ev-002` | Search/analytics engine, Dashboards, security, k-NN | docs.opensearch.org | 2026-12-11 |

**Unknowns:** Managed-service parity with self-hosted 3.10 should be confirmed per environment.
