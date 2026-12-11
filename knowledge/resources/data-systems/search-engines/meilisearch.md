---
schema_version: "2.0.0"
id: "tech:meilisearch"
record_revision: 1
kind: "database_engine"
name: "Meilisearch"
aliases:
  - "meili"
  - "MeiliSearch"
summary: "MIT-licensed Rust full-text and hybrid vector search engine delivering typo-tolerant, faceted, search-as-you-type queries out of the box."
primary_category: "data-systems"
subcategory: "search-engines"
tags:
  - "open-source"
  - "full-text-search"
  - "vector-search"
  - "rust"
  - "self-hosted"
  - "api-first"
maintainer:
  name: "Meilisearch SAS"
  type: "company"
  url: "https://www.meilisearch.com"
external_ids:
  github_repo: "meilisearch/meilisearch"
  context7_id: "/meilisearch/meilisearch"
links:
  official_site: "https://www.meilisearch.com"
  documentation: "https://www.meilisearch.com/docs"
  repository: "https://github.com/meilisearch/meilisearch"
  changelog: "https://github.com/meilisearch/meilisearch/releases"
  pricing: "https://www.meilisearch.com/pricing"
  security_advisories: "https://github.com/meilisearch/meilisearch/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed self-hosted binary; Meilisearch Cloud managed hosting is offered separately on tiered usage plans."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "cloud"
languages:
  - "Rust"
  - "HTTP/JSON"
software_status:
  state: "active"
  replaced_by: null
  note: "v1.x maintains REST API compatibility with continuous performance, hybrid semantic search, and federated search improvements."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.56.1"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want instant typo-tolerant, prefix-matched, faceted product, documentation, or catalog search with minimal relevance tuning."
      evidence_ids:
        - "ev-002"
    - statement: "You want a single Rust binary combining lexical BM25-style ranking and semantic hybrid vector search without JVM operational overhead."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You need distributed multi-terabyte log analytics, complex Elasticsearch/OpenSearch aggregation pipelines, or petabyte-scale sharded clusters."
      evidence_ids:
        - "ev-002"
    - statement: "You need a specialized billion-scale vector-only database with custom HNSW quantization and distributed shard rebalancing (evaluate Qdrant)."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Memory-mapped LMDB indexing delivers fast single-node search latency, but heavy concurrent write indexing consumes substantial RAM and disk space."
      evidence_ids:
        - "ev-002"
    - statement: "Major and some minor version upgrades require exporting and re-importing dumps when the on-disk LMDB index format changes."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "Official getmeili/meilisearch container images support single-command local and production deployments."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:qdrant"
    relation: "alternative_to"
    source_version_range: ">=1.10"
    target_version_range: ">=1.0"
    conditions: "Meilisearch leads for typo-tolerant full-text search with optional hybrid vectors; Qdrant leads for dedicated distributed vector search."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:typesense"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Meilisearch and Typesense are alternative self-hosted search engines for typo-tolerant retrieval."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "network_service"
  osv_ecosystem: "crates.io"
  openssf_scorecard: null
  permissions_required:
    - "network_socket"
    - "persistent_storage"
  trust_notes: "Always launch with MEILI_ENV=production and a high-entropy MEILI_MASTER_KEY; issue scoped search-only API keys or tenant tokens for browser clients."
evidence:
  - id: "ev-001"
    claim: "Meilisearch is MIT licensed and release 1.56.1 is the verified stable version."
    source_url: "https://github.com/meilisearch/meilisearch"
    source_tier: "tier1_official_primary"
    version_scope: "1.56.1"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official documentation confirms typo-tolerant lexical search, faceted filtering, hybrid vector search, tenant tokens, and LMDB storage."
    source_url: "https://www.meilisearch.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official changelog or releases page for Meilisearch lists versioned releases and changes."
    source_url: "https://github.com/meilisearch/meilisearch/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Meilisearch describes the product, its features, and intended use."
    source_url: "https://www.meilisearch.com"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
unknowns:
  - "Exact Meilisearch Cloud document and search-operation pricing tiers should be confirmed on meilisearch.com/pricing."
spec:
  data_model: "document_full_text_and_vector_search"
  query_languages:
    - "HTTP JSON Search API"
    - "Filter Expressions"
  acid_support: false
  deployment_modes:
    - "self_hosted"
    - "managed"
  indexing_engines:
    - "LMDB-backed inverted index (Milli)"
    - "Prefix/typo FST"
    - "Arroy ANN vector index"
  replication_modes:
    - "dump_and_snapshot_export"
    - "federated_multi_search"
  wire_protocol: "http_json_rest"
  extension_ecosystem: "official SDKs (JS/TS, Python, Go, Rust, Ruby, PHP, Java, .NET) and AI embedder connectors"
  backup_pitr: false
---

# Meilisearch

## Overview
Meilisearch is an MIT-licensed search engine written in Rust that focuses on fast, typo-tolerant, prefix-matched search-as-you-type over JSON documents. Built on the LMDB-backed Milli indexing engine, it ships as a single binary with sensible default ranking rules, faceted filtering, geo-search, synonyms, multi-index federated search, and hybrid lexical + semantic vector retrieval.

## When to use
- E-commerce catalogs, SaaS in-app search bars, documentation portals, and media libraries needing sub-50ms search-as-you-type with typo tolerance.
- Small-to-medium teams that want high search quality without tuning JVM heaps, Elasticsearch analyzers, or multi-node cluster topologies.
- Applications combining keyword filtering and semantic vector ranking in one query (`hybrid.semanticRatio`).

## When to avoid
- Log aggregation, SIEM, or multi-terabyte time-series analytics where ClickHouse or OpenSearch is appropriate.
- High-write-frequency primary storage; Meilisearch is a secondary read index synchronized asynchronously from a primary database such as PostgreSQL.
- Large-scale multi-node vector clusters requiring distributed sharding and custom ANN quantization (use Qdrant).

## Installation and setup
```bash
docker run -d --name meilisearch \
  -p 7700:7700 \
  -e MEILI_ENV=production \
  -e MEILI_MASTER_KEY="$(openssl rand -hex 32)" \
  -v meili_data:/meili_data \
  getmeili/meilisearch:v1.56.1
```

Install the JavaScript/TypeScript SDK:

```bash
npm install meilisearch
```

## Configuration and usage
Index documents and configure filterable/sortable attributes (only declared attributes can be filtered or sorted):

```typescript
import { MeiliSearch } from "meilisearch";

const client = new MeiliSearch({
  host: process.env.MEILI_HOST ?? "http://127.0.0.1:7700",
  apiKey: process.env.MEILI_ADMIN_KEY,
});

const index = client.index("packages");

await index.updateSettings({
  searchableAttributes: ["name", "summary", "tags"],
  filterableAttributes: ["category", "license", "tags"],
  sortableAttributes: ["downloads"],
});

await index.addDocuments([
  {
    id: "trpc",
    name: "tRPC",
    summary: "End-to-end typesafe RPC for TypeScript",
    category: "api-protocols",
    license: "MIT",
    tags: ["typescript", "rpc"],
    downloads: 1200000,
  },
]);

const results = await index.search("typsafe rpc", {
  filter: 'license = "MIT"',
  facets: ["category", "tags"],
  limit: 10,
});
```

## Limitations and trade-offs
- **Single-node write scaling:** Document indexing runs asynchronously through an internal task queue; batch document updates (thousands per request) rather than sending single-document HTTP writes.
- **Disk and RAM footprint:** LMDB indexes expand significantly beyond raw JSON size, especially when enabling many filterable attributes or high-dimensional embeddings.
- **Upgrade migrations:** Some minor releases change the internal LMDB layout and require creating a dump before upgrading or running Meilisearch's built-in dumpless upgrade path when supported.

## Security and trust
- Never expose `MEILI_MASTER_KEY` or admin API keys in browser code. Use scoped search-only keys or signed JWT tenant tokens (`searchRules`) to enforce per-tenant row isolation.
- Always run with `MEILI_ENV=production` in non-local environments so authentication is enforced and the built-in web preview is disabled.
- Track advisories at `https://github.com/meilisearch/meilisearch/security/advisories`.

## Version notes
- **v1.56.1 (verified 2026-12-01):** Part of the stable v1.x line maintaining REST API compatibility while expanding hybrid vector search, federated multi-search, and indexing throughput.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license and `1.56.1` release | Meilisearch GitHub | 2026-12-01 |
| `ev-002` | Typo-tolerant search, LMDB engine, hybrid vectors | Meilisearch official docs | 2026-12-01 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Current Meilisearch Cloud pricing tiers and storage limits should be checked on `https://www.meilisearch.com/pricing`.
