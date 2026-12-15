---
schema_version: "2.0.0"
id: tech:tantivy
record_revision: 2
kind: library
name: "Tantivy"
aliases: []
summary: "Rust full-text search library providing an embedded Lucene-inspired inverted index with BM25 ranking for applications and CLIs."
primary_category: data-systems
subcategory: search-engines
tags: ["full-text-search", "rust", "open-source", "embedded", "memory-safe"]
maintainer:
  name: "Tantivy contributors"
  type: community
  url: "https://www.quickwit.io/"
external_ids:
  github_repo: quickwit-oss/tantivy
links:
  official_site: "https://www.quickwit.io/"
  documentation: "https://docs.rs/crate/tantivy/latest"
  repository: "https://github.com/quickwit-oss/tantivy"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Tantivy is MIT-licensed open source; you operate the process embedding the library."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.26.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2016-08-11"
fit:
  use_when:
    - {statement: "A Rust application or CLI needs embedded full-text search with BM25 ranking and no separate search server.", evidence_ids: ["ev-002"]}
    - {statement: "Low-level control over segments, writers, and queries fits inside one Rust binary.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a clustered search service with built-in replication, or your stack is not Rust.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "A Rust-native embedded index avoids service operations, but clustering, durability policies, and serving tiers remain yours to build.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:elasticsearch, relation: alternative_to, status: conditional, conditions: "Both provide full-text search with BM25; Tantivy is an embedded Rust library while Elasticsearch is a distributed search server.", evidence_ids: ["ev-002"]}
  - {target_id: tech:solr, relation: alternative_to, status: conditional, conditions: "Both index documents for search; Tantivy embeds in Rust processes while Solr is a standalone Lucene-based server.", evidence_ids: ["ev-002"]}
  - target_id: "tech:rust"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Tantivy is a Rust library, so consuming applications are Rust programs that depend on the tantivy crate."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["persistent_storage"]
  trust_notes: "Tantivy runs in-process with your index files; validate indexed documents and keep index directories private to the application."
lock_in:
  level: low
  notes: "MIT-licensed Rust crate with its own segment format; indexes can be rebuilt from source documents."
evidence:
  - {id: ev-001, claim: "Tantivy GitHub repository publishes the Rust search library under the MIT License.", source_url: "https://github.com/quickwit-oss/tantivy", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Tantivy crate documentation describes schemas, index writers, queries, and search execution.", source_url: "https://docs.rs/crate/tantivy/latest", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official quickwit-oss/tantivy GitHub release 0.26.1 confirms latest stable version 0.26.1.", source_url: "https://github.com/quickwit-oss/tantivy/releases/tag/0.26.1", source_tier: "tier1_official_primary", version_scope: "0.26.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official quickwit-oss/tantivy GitHub releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/quickwit-oss/tantivy/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Tantivy repository describes Tantivy as a fast full-text search engine library written in Rust."
    source_url: "https://github.com/quickwit-oss/tantivy"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Tantivy clustering, segmentation, and managed offerings beyond the embedded library were not verified in this record."
spec:
  package_ecosystem: "crates.io"
  package_name: "tantivy"
  install_command: "cargo add tantivy"
  module_formats: ["rust_crate"]
---

# Tantivy

## Overview
Tantivy is a Rust search library modeled on Lucene's inverted index design. Applications define schemas, write documents through an index writer, commit segments, and run BM25-ranked queries entirely inside their own process — the engine behind tools that embed search without a server.

## When to use
- A Rust application or CLI needs embedded full-text search with BM25 ranking and no separate search server.
- Low-level control over segments, writers, and queries fits inside one Rust binary.

## When to avoid
- You need a clustered search service with built-in replication, or your stack is not Rust.

## Installation and setup
```bash
cargo add tantivy
```

## Configuration and usage
```rust
let schema_builder = Schema::builder();
let title = schema_builder.add_text_field("title", TEXT);
let schema = schema_builder.build();
let index = Index::create_in_dir(index_path, schema)?;
let mut writer = index.writer(50_000_000)?;
writer.add_document(doc!(title => "Rust search engine"))?;
writer.commit()?;
```

## Limitations and trade-offs
- A Rust-native embedded index avoids service operations, but clustering, durability policies, and serving tiers remain yours to build.
- Segment merges and commit policy are exposed controls; naive writers can leave many small segments and stale-deleted documents.

## Security and trust
- Tantivy runs in-process with your index files; validate indexed documents and keep index directories private to the application.
- Run indexed content and index files as trusted local data; apply the same input validation as any in-process library code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Tantivy clustering, segmentation, and managed offerings beyond the embedded library were not verified in this record.
