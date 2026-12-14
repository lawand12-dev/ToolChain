---
schema_version: 2.0.0
id: tech:typesense
record_revision: 2
kind: database_engine
name: Typesense
aliases:
  - typesense-server
summary: Open-source C++ in-memory search engine delivering typo-tolerant instant search, faceting, geo-search, and hybrid vector search with Raft clustering.
primary_category: data-systems
subcategory: search-engines
tags:
  - open-source
  - self-hosted
  - full-text-search
  - vector-search
  - api-first
maintainer:
  name: Typesense Inc.
  type: company
  url: https://typesense.org
external_ids:
  github_repo: typesense/typesense
  context7_id: /typesense/typesense
links:
  official_site: https://typesense.org
  documentation: https://typesense.org/docs/30.2/
  repository: https://github.com/typesense/typesense
  changelog: https://github.com/typesense/typesense/releases
  pricing: https://cloud.typesense.org/pricing
  security_advisories: https://github.com/typesense/typesense/security/advisories
license:
  spdx: GPL-3.0-only
  status: verified
  evidence_ids:
    - ev-002
pricing:
  model: freemium
  summary: Self-hosted Typesense server is GPL-3.0-only open source; Typesense Cloud provides managed clusters with usage-based pricing.
  status: verified
  evidence_ids:
    - ev-002
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Hourly cluster pricing from $0.03/hr (works out to $21.60/month for the configuration shown); bandwidth out $0.09/gb; free cluster tier available.
platforms:
  - linux
  - macos
  - cloud
languages:
  - C++
  - TypeScript
  - Python
  - Go
software_status:
  state: active
  replaced_by: null
  note: Actively maintained with Raft high-availability clustering and hybrid vector/lexical search.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 180
versions:
  scheme: major_minor
  latest_stable: '30.2'
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2018-04-04"
    - major: '26'
      status: unknown
      released_at: "2024-04-01"
    - major: '27'
      status: unknown
      released_at: "2024-08-27"
    - major: '28'
      status: unknown
      released_at: "2025-02-18"
    - major: '29'
      status: unknown
      released_at: "2025-06-30"
    - major: '30'
      status: current
      released_at: "2026-01-27"
fit:
  use_when:
    - statement: You want predictable sub-50ms typo-tolerant search with built-in Raft high availability, scoped multi-tenant search keys, and hybrid vector retrieval.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: Your dataset exceeds available RAM budget (Typesense keeps search indexes in RAM) or your legal policy prohibits GPL-3.0-only server software.
      evidence_ids:
        - ev-001
        - ev-002
  tradeoffs:
    - statement: In-memory index architecture yields low tail latency and simple tuning while tying infrastructure cost directly to cluster RAM capacity.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:meilisearch
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Compare Typesense's in-memory C++ + Raft clustering (GPL-3.0) against Meilisearch's LMDB disk-backed Rust engine (MIT).
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:postgresql
    relation: integrates_with
    source_version_range: null
    target_version_range: '>=14'
    conditions: Commonly synchronized from PostgreSQL primary OLTP tables via change streams or background workers.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:docker
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Typesense publishes a Docker image for local deployment of the search server.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: 6.8
  permissions_required:
    - api_key_auth
  trust_notes: Issue scoped search-only API keys with embedded tenant filter expressions for browser clients; never expose admin API keys.
evidence:
  - id: ev-001
    claim: Official Typesense 30.2 documentation confirms typo-tolerant search, Raft clustering, scoped API keys, and hybrid vector search.
    source_url: https://typesense.org/docs/30.2/
    source_tier: tier1_official_primary
    version_scope: '30.2'
    observed_at: '2026-12-02'
  - id: ev-002
    claim: Typesense server repository is licensed under GPL-3.0-only.
    source_url: https://github.com/typesense/typesense/blob/master/LICENSE
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: '2026-12-02'
  - id: ev-003
    claim: Official changelog or releases page for Typesense lists versioned releases and changes.
    source_url: https://github.com/typesense/typesense/releases
    source_tier: tier1_official_primary
    version_scope: 30.x
    observed_at: '2026-12-11'
  - id: ev-004
    claim: Official site for Typesense describes the product, its features, and intended use.
    source_url: https://typesense.org
    source_tier: tier1_official_primary
    version_scope: 30.x
    observed_at: '2026-12-11'
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:typesense: versions.tracked_majors (source: https://github.com/typesense/typesense/releases).'
    source_url: https://github.com/typesense/typesense/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:typesense: pricing.tiers (source: https://cloud.typesense.org/pricing/calculator).'
    source_url: https://cloud.typesense.org/pricing/calculator
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - Exact memory multiplier depends heavily on field faceting, infix indexing, and vector embedding dimensions and must be benchmarked on real documents.
spec:
  data_model: document_search_and_vector
  query_languages:
    - REST JSON Query DSL
  acid_support: false
  deployment_modes:
    - self_hosted
    - managed
    - distributed
  indexing_engines:
    - in-memory adaptive radix tree
    - HNSW
  replication_modes:
    - Raft consensus
  wire_protocol: HTTP/HTTPS JSON
  extension_ecosystem: Official JS/Python/Go/Ruby/PHP clients
  backup_pitr: false
---

# Typesense

## overview
Typesense is a C++ open-source, in-memory search engine built for instant typo-tolerant full-text search, faceted navigation, geo-search, and hybrid lexical-plus-vector retrieval with built-in Raft clustering.

## when-to-use
Use Typesense when you need low-latency search-as-you-type, native multi-node Raft high availability, and scoped tenant search keys without operating Elasticsearch or JVM clusters.

## when-to-avoid
Avoid Typesense if your searchable index cannot fit cost-effectively in RAM or if GPL-3.0-only licensing conflicts with your redistribution requirements (compare MIT-licensed Meilisearch).

## installation-and-setup
Run locally via Docker (`typesense/typesense:30.2`) with `--data-dir` and `--api-key`, or deploy a 3-node Raft cluster for high availability.

## configuration-and-usage
Define typed collection schemas over REST, bulk-import JSONL documents, and generate HMAC-signed scoped search keys for frontend multi-tenant filtering.

## limitations-and-trade-offs
Because indexes live in RAM (with RocksDB backing storage on disk), query latency stays consistently fast, but RAM sizing must be planned ahead of index growth.

## security-and-trust
Separate admin indexing keys from read-only scoped search keys, enable TLS in production, and treat Typesense as a derived search projection of your ACID primary database.

## version-notes
Typesense `30.2` (released April 2026) expands synonym, curation, analytics rules, and hybrid vector search APIs.

## sources-and-unknowns
Primary sources: `https://typesense.org/docs/30.2/`, `https://github.com/typesense/typesense`, and `https://cloud.typesense.org/pricing`. Unknowns: dataset-specific RAM footprint before benchmarking.

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |
