---
schema_version: "2.0.0"
id: tech:sonic
record_revision: 2
kind: developer_tool
name: "Sonic"
aliases: []
summary: "Rust single-binary search server providing realtime full-text indexing and querying over a lightweight TCP channel protocol."
primary_category: data-systems
subcategory: search-engines
tags: ["full-text-search", "rust", "open-source", "self-hosted"]
maintainer:
  name: "Valerian Saliou"
  type: individual
  url: "https://github.com/valeriansaliou/sonic"
external_ids:
  github_repo: valeriansaliou/sonic
links:
  official_site: null
  documentation: "https://github.com/valeriansaliou/sonic/blob/HEAD/README.md"
  repository: "https://github.com/valeriansaliou/sonic"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Sonic is MIT-licensed open source; hosting and operations are self-provided."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Rust"]
software_status:
  state: maintenance
  replaced_by: null
  note: "Release cadence was not pinned in this record; check the Sonic repository releases before production adoption."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "1.10.2"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2019-03-18"
fit:
  use_when:
    - {statement: "Small single-node search services needing a lightweight Rust daemon with realtime indexing and simple TCP ingest commands.", evidence_ids: ["ev-002"]}
    - {statement: "Sidecar search indexes where a single binary replaces embedding a search library and managing its lifecycle in-process.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need distributed clustering, aggregations, or a large client ecosystem beyond Sonic single-node TCP protocol.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "A small single-binary server is easy to operate, at the cost of single-node limits and a niche client ecosystem.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:meilisearch, relation: alternative_to, status: conditional, conditions: "Both are self-hosted search servers; Sonic uses a TCP channel protocol while Meilisearch provides HTTP JSON APIs.", evidence_ids: ["ev-002"]}
  - {target_id: tech:typesense, relation: alternative_to, status: conditional, conditions: "Both offer lightweight self-hosted search; Sonic centers a Rust TCP daemon while Typesense centers HTTP APIs.", evidence_ids: ["ev-002"]}
  - {target_id: tech:elasticsearch, relation: alternative_to, status: conditional, conditions: "Sonic is a lightweight Rust search engine alternative to larger search systems such as Elasticsearch for small deployments.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Sonic TCP listener accepts ingest and search commands; bind it to trusted interfaces, set a strong auth token, and restrict disk paths."
lock_in:
  level: low
  notes: "MIT single-binary server with rebuildable text indexes; protocol and config shape migration to larger search engines."
evidence:
  - {id: ev-001, claim: "Sonic GitHub repository publishes Sonic under the MIT License.", source_url: https://github.com/valeriansaliou/sonic, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Sonic repository documentation covers configuration, the TCP channel protocol, ingest, and search commands.", source_url: https://github.com/valeriansaliou/sonic/blob/master/README.md, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official valeriansaliou/sonic release v1.10.2 confirms latest stable version 1.10.2.","source_url":"https://github.com/valeriansaliou/sonic/releases/tag/v1.10.2","source_tier":"tier1_official_primary","version_scope":"1.10.2","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official valeriansaliou/sonic releases page publishes the 1.x release history used for tracked majors.'
    source_url: https://github.com/valeriansaliou/sonic/releases
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Sonic release cadence and maintenance status were not pinned in this record; pin a released version before production use."
spec:
  interface: "daemon"
  install_methods: ["source build", "Docker image", "prebuilt binary"]
  primary_workflows: ["realtime_indexing", "full_text_search", "document_ingest"]
---

# Sonic

## Overview
Sonic is a Rust search server inspired by Algolia and Meilisearch. A single binary listens on a TCP channel where clients push documents into collections and issue realtime search queries, with indexes stored on local disk.

## When to use
- Small single-node search services needing a lightweight Rust daemon with realtime indexing and simple TCP ingest commands.
- Sidecar search indexes where a single binary replaces embedding a search library and managing its lifecycle in-process.

## When to avoid
- You need distributed clustering, aggregations, or a large client ecosystem beyond Sonic single-node TCP protocol.

## Installation and setup
```bash
docker run -d --name sonic -p 1491:1491 -v sonic-data:/data valeriansaliou/sonic:latest
```

## Configuration and usage
```toml
[server]
hostname = "127.0.0.1"
port = 1491
log_level = "info"

[auth]
# Set a strong token before exposing the port.
token = "change-me"
```

## Limitations and trade-offs
- A small single-binary server is easy to operate, at the cost of single-node limits and a niche client ecosystem.
- Single-node Sonic has no built-in clustering or replication; large corpora and high availability need an external search platform.

## Security and trust
- Sonic TCP listener accepts ingest and search commands; bind it to trusted interfaces, set a strong auth token, and restrict disk paths.
- Restrict network exposure, enforce authentication and TLS where a proxy terminates it, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Release cadence was not pinned in this record; pin versions from official release notes before production use.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Sonic release cadence and maintenance status were not pinned in this record; pin a released version before production use.
