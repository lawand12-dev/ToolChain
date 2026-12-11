---
schema_version: 2.0.0
id: tech:solr
record_revision: 1
kind: database_engine
name: Apache Solr
aliases:
- solr
- lucene-solr
summary: Enterprise search platform built on Apache Lucene offering full-text search, faceting, clustering, and distributed indexing over a REST/XML/JSON API.
primary_category: data-systems
subcategory: search-engines
tags:
- open-source
- full-text-search
- self-hosted
- api-first
maintainer:
  name: Apache Software Foundation
  type: foundation
  url: https://solr.apache.org
external_ids:
  github_repo: apache/solr
  purl: pkg:github/apache/solr@10.1.0
  context7_id: /apache/solr
links:
  official_site: https://solr.apache.org
  documentation: https://solr.apache.org/guide/
  repository: https://github.com/apache/solr
  changelog: https://solr.apache.org/downloads.html
  security_advisories: https://github.com/apache/solr/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source search platform.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
languages:
- Java
software_status:
  state: active
  replaced_by: null
  note: 10.1.0 verified via GitHub tag releases/solr/10.1.0 on 2026-12-11 (Solr publishes no GitHub Releases); Apache-2.0 via GitHub license API.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 10.1.0
  lts: null
  tracked_majors:
  - major: '10'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You need enterprise-grade full-text search with complex analyzers, faceting, synonyms, and relevance tuning over large document corpora.
    evidence_ids:
    - ev-002
  - statement: You run a Lucene-based search stack and prefer Apache governance with deep schema and query-parser control.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You want instant, zero-tuning search-as-you-type for a product UI; Meilisearch/Typesense are built for that ergonomics.
    evidence_ids:
    - ev-002
  - statement: You need a general data platform (logs/analytics) rather than document search; OpenSearch/Elasticsearch-class systems fit better.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Deep Lucene control and proven scale, at the cost of schema/query complexity and operating JVM search clusters yourself.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:opensearch
  relation: alternative_to
  source_version_range: '>=10.0'
  target_version_range: null
  conditions: OpenSearch is the Lucene-based fork with its own cluster/API evolution; Solr remains the Apache-governed Lucene search server.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:meilisearch
  relation: alternative_to
  source_version_range: '>=10.0'
  target_version_range: null
  conditions: Meilisearch targets instant typo-tolerant search with minimal tuning; Solr targets deep schema/query control and huge indexes.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:typesense
  relation: alternative_to
  source_version_range: '>=10.0'
  target_version_range: null
  conditions: Typesense optimizes for developer ergonomics and instant search; Solr optimizes for configurability in enterprise search stacks.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - network_listen_8983
  - filesystem_index_storage
  trust_notes: 'Solr admin APIs (collection/core admin, config APIs) are powerful: bind to private networks, enable authentication/authorization, and never expose 8983 publicly.'
evidence:
- id: ev-001
  claim: Apache Solr 10.1.0 is tagged releases/solr/10.1.0 on GitHub under Apache-2.0.
  source_url: https://github.com/apache/solr
  source_tier: tier1_official_primary
  version_scope: 10.1.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Solr site describes blazing-fast open-source search built on Apache Lucene.
  source_url: https://solr.apache.org/
  source_tier: tier1_official_primary
  version_scope: 10.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official Solr guide covers cores/collections, schema design, querying, and faceting.
  source_url: https://solr.apache.org/guide/
  source_tier: tier1_official_primary
  version_scope: 10.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Apache Solr downloads page lists current stable releases for pinned installs.
  source_url: https://solr.apache.org/downloads.html
  source_tier: tier1_official_primary
  version_scope: 10.x
  observed_at: '2026-12-11'
unknowns:
- Docker Hub `solr:10.1.0` tag availability tracks the Apache release cadence; confirm the exact tag before pinning container deployments.
spec:
  data_model: document_full_textsearch
  query_languages:
  - HTTP JSON Search API
  - Lucene Query Parser
  - Solr XML/JSON Update API
  acid_support: false
  deployment_modes:
  - self_hosted
  - managed
  - distributed
  indexing_engines:
  - Apache Lucene inverted index
  replication_modes:
  - leader_replica_collections
  - multi_shard
  wire_protocol: http_json_rest
  extension_ecosystem: Solr request handlers, analyzers, and contrib packages
  backup_pitr: false
---

# Apache Solr

## Overview
Apache Solr is the Apache Lucene search server: documents are indexed into a Lucene inverted index behind cores or distributed collections, queried over HTTP with the Lucene query parser, JSON/XML APIs, faceting, highlighting, clustering, and relevance tuning most teams eventually need. It predates the modern search-as-a-service generation and remains the configurable, JVM-based choice where analyzers, synonyms, and schema design are first-class concerns. Releases are Apache-governed (10.x line) and published through Apache channels rather than GitHub Releases.

## When to use
- You need enterprise-grade full-text search with complex analyzers, faceting, synonyms, and relevance tuning over large document corpora.
- You run a Lucene-based search stack and prefer Apache governance with deep schema and query-parser control.
- You need distributed collections with sharding/replication and near-real-time indexing from existing XML/JSON feeds.

## When to avoid
- You want instant, zero-tuning search-as-you-type for a product UI; Meilisearch/Typesense are built for that ergonomics.
- You need a general data platform (logs/analytics) rather than document search; OpenSearch/Elasticsearch-class systems fit better.

## Installation and setup
Run the pinned official image with a precreated core:

```bash
docker run -d --name solr -p 8983:8983 solr:10.1.0 solr-precreate gettingstarted
```

## Configuration and usage
Index documents and query them over the JSON API:

```bash
curl -X POST 'http://localhost:8983/solr/gettingstarted/update?commit=true' -H 'Content-Type: application/json' -d '[{"id":"1","title":"Apache Solr","body":"Enterprise search on Lucene"}]'
curl 'http://localhost:8983/solr/gettingstarted/select?q=search&fl=title&wt=json'
```

## Limitations and trade-offs
- Schema and analyzer design are powerful but unforgiving: poor field/tokenizer choices produce quietly bad relevance.
- JVM cluster operations (heap tuning, shard splits, ZooKeeper-free mode management) are a specialty skill.
- Ecosystem gravity has shifted toward OpenSearch/Elasticsearch-compatible stacks; check client/library fit before standardizing new work.

## Security and trust
- Solr's admin and config APIs can redefine schema and execute handlers: keep 8983 on private networks and enable Solr authentication/authorization rules.
- Validate untrusted documents before indexing (XML/JSON parsers) and never echo raw query syntax from users into `q` without escaping.

## Version notes
`10.1.0` (tag `releases/solr/10.1.0`) is the latest verified release as of 2026-12-11.
Solr 10 requires a current JDK (21+); check the release notes for Java requirements and schema/index upgrade steps before moving an existing cluster.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache Solr 10.1.0 is tagged releases/solr/10.1.0 on GitHub under Apache-2.0. | github.com | 2026-12-11 |
| `ev-002` | Official Solr site describes blazing-fast open-source search built on Apache Lucene. | solr.apache.org | 2026-12-11 |
| `ev-003` | Official Solr guide covers cores/collections, schema design, querying, and faceting. | solr.apache.org | 2026-12-11 |
| `ev-004` | Apache Solr downloads page lists current stable releases for pinned installs. | solr.apache.org | 2026-12-11 |

**Unknowns:** Docker Hub `solr:10.1.0` tag availability tracks the Apache release cadence; confirm the exact tag before pinning container deployments.
