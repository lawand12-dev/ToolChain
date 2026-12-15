---
schema_version: "2.0.0"
id: tech:bleve
record_revision: 2
kind: library
name: "Bleve"
aliases: []
summary: "Go full-text search library providing embedded inverted indexes, analyzers, and faceted queries without a separate search server."
primary_category: data-systems
subcategory: search-engines
tags: ["full-text-search", "go", "open-source", "embedded"]
maintainer:
  name: "Bleve contributors"
  type: community
  url: "https://blevesearch.com"
external_ids:
  github_repo: bleve/bleve
links:
  official_site: "https://blevesearch.com/"
  documentation: "https://blevesearch.com/docs/"
  repository: "https://github.com/bleve/bleve"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Bleve is MIT-licensed open source; you operate the process embedding the library."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 2.6.3
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "A Go application needs embedded full-text search without operating Elasticsearch or a Solr cluster.", evidence_ids: ["ev-002"]}
    - {statement: "Indexing, analyzers, and faceted queries must live in the same process as the application.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Search must scale across many nodes with clustering, or you need a hosted search service.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Embedding removes server operations but ties index scale and availability to your own application processes and disks.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:elasticsearch, relation: alternative_to, status: conditional, conditions: "Both provide full-text search; Bleve is an embedded Go library while Elasticsearch is a distributed search server.", evidence_ids: ["ev-002"]}
  - {target_id: tech:lunr, relation: alternative_to, status: conditional, conditions: "Both embed search in-process; Bleve targets Go applications and server indexes while Lunr targets JavaScript client-side search.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:solr", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Bleve and Solr both provide full-text search; Bleve is an embedded Go library while Solr is a standalone server.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["persistent_storage"]
  trust_notes: "Bleve runs in-process with your index files; sanitize indexed content and keep index directories out of untrusted uploads."
lock_in:
  level: low
  notes: "MIT-licensed Go library with its own index format; index data can be rebuilt from source documents."
evidence:
  - {id: ev-001, claim: "Bleve GitHub repository publishes the Go search library under the MIT License.", source_url: "https://github.com/bleve/bleve", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Bleve documentation covers index mappings, analyzers, documents, and search requests.", source_url: "https://blevesearch.com/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official blevesearch/bleve release v2.6.3 publishes Bleve 2.6.3."
    source_url: "https://github.com/blevesearch/bleve/releases/tag/v2.6.3"
    source_tier: "tier1_official_primary"
    version_scope: "2.6.3"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Bleve distribution and clustering options beyond single-node embedding were not verified in this record."
spec:
  package_ecosystem: "Go module"
  package_name: "github.com/bleve/bleve/v2"
  install_command: "go get github.com/bleve/bleve/v2"
  module_formats: ["go_package"]
---

# Bleve

## Overview
Bleve is a Go library for full-text search embedded in your application process. It builds inverted indexes with configurable analyzers and mappings, answers queries with relevance scoring and facets, and stores indexes on local disk without a separate search server.

## When to use
- A Go application needs embedded full-text search without operating Elasticsearch or a Solr cluster.
- Indexing, analyzers, and faceted queries must live in the same process as the application.

## When to avoid
- Search must scale across many nodes with clustering, or you need a hosted search service.

## Installation and setup
```bash
go get github.com/bleve/bleve/v2
```

## Configuration and usage
```go
index, _ := bleve.New("books.bleve", bleve.NewIndexMapping())
index.Index("book-1", map[string]any{"title": "Go Systems", "author": "Ada"})
req := bleve.NewSearchRequest(bleve.NewQueryStringQuery("systems"))
res, _ := index.Search(req)
fmt.Println(res.Total)
```

## Limitations and trade-offs
- Embedding removes server operations but ties index scale and availability to your own application processes and disks.
- Single-process indexes scale with your host; sharding, replication, and upgrades across nodes are application responsibilities.

## Security and trust
- Bleve runs in-process with your index files; sanitize indexed content and keep index directories out of untrusted uploads.
- Run indexed content and index files as trusted local data; apply the same input validation as any in-process library code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Bleve distribution and clustering options beyond single-node embedding were not verified in this record.
