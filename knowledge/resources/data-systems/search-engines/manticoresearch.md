---
schema_version: "2.0.0"
id: tech:manticoresearch
record_revision: 2
kind: database_engine
name: "Manticore Search"
aliases: ["Manticore"]
summary: "Open-source search database providing full-text, vector, and hybrid search with real-time indexing and a SQL interface."
primary_category: data-systems
subcategory: search-engines
tags: ["full-text-search", "hybrid-search", "sql", "open-source", "self-hosted", "gpl"]
maintainer:
  name: "Manticore Software"
  type: company
  url: "https://manticoresearch.com"
external_ids:
  github_repo: manticoresoftware/manticoresearch
links:
  official_site: "https://manticoresearch.com"
  documentation: "https://manual.manticoresearch.com/"
  repository: "https://github.com/manticoresoftware/manticoresearch"
license:
  spdx: "GPL-3.0-only"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Manticore Search is open source under GPLv3; managed cloud offerings are billed separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["SQL", "C++"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "32.1.3"
  lts: null
  tracked_majors:
    - major: '2'
      status: eol
      released_at: '2017-10-17'
    - major: '3'
      status: eol
      released_at: '2019-05-09'
      snapshot_path: "knowledge/versions/tech-manticoresearch/3.md"
      migration_url: "https://api.github.com/repos/manticoresoftware/manticoresearch/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2021-09-21'
      snapshot_path: "knowledge/versions/tech-manticoresearch/4.md"
      migration_url: "https://api.github.com/repos/manticoresoftware/manticoresearch/releases?per_page=100&page=1"
    - major: '5'
      status: eol
      released_at: '2022-05-18'
      snapshot_path: "knowledge/versions/tech-manticoresearch/5.md"
      migration_url: "https://api.github.com/repos/manticoresoftware/manticoresearch/releases?per_page=100&page=1"
    - major: '6'
      status: unknown
      released_at: '2023-02-08'
    - major: '7'
      status: unknown
      released_at: '2025-01-30'
    - major: '9'
      status: unknown
      released_at: '2025-03-28'
    - major: '10'
      status: unknown
      released_at: '2025-06-10'
    - major: '13'
      status: unknown
      released_at: '2025-07-08'
    - major: '27'
      status: current
      released_at: '2026-06-19'
fit:
  use_when:
    - {statement: "You need full-text search with a SQL interface and real-time indexing.", evidence_ids: ["ev-002"]}
    - {statement: "Hybrid lexical plus vector search should run in one self-hosted engine.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You cannot accept GPL obligations for the deployment or distribution model you have in mind.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "GPL terms and vendor roadmap should be reviewed; compare ecosystem maturity with Elasticsearch or OpenSearch before committing.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:elasticsearch, relation: alternative_to, status: conditional, conditions: "Both provide full-text search; Manticore uses a SQL interface and GPL licensing instead of a JSON DSL ecosystem.", evidence_ids: ["ev-002"]}
  - {target_id: tech:opensearch, relation: alternative_to, status: conditional, conditions: "Both are self-hostable search engines; Manticore emphasizes SQL and lightweight operations.", evidence_ids: ["ev-002"]}
  - target_id: "tech:mysql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Clients can connect to Manticore over the MySQL wire protocol documented in the manual; this is protocol compatibility, not MySQL server replication."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Search daemons accept queries and indexing commands; bind them to trusted networks and enable authentication for production."
lock_in:
  level: low
  notes: "Open source with a SQL interface keeps data export straightforward, although GPL terms constrain some deployments."
evidence:
  - {id: ev-001, claim: "Manticore Search GitHub LICENSE publishes the search database under GPL version 3.", source_url: "https://github.com/manticoresoftware/manticoresearch/blob/main/LICENSE", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Manticore manual describes SQL-created indexes, full-text and vector search, and real-time indexing.", source_url: "https://manual.manticoresearch.com/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 32.1.3 confirmed via Official GitHub manticoresoftware/manticoresearch release 'Manticore Search 32.1.3' (2026-11-20). (accessed 2026-12-12).", "source_url": "https://github.com/manticoresoftware/manticoresearch/releases/tag/release-32.1.3", "source_tier": "tier1_official_primary", "version_scope": "32.1.3", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official manticoresoftware/manticoresearch releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/manticoresoftware/manticoresearch/releases"
    source_tier: "tier1_official_primary"
    version_scope: "32.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official manticoresoftware/manticoresearch releases page lists releases with publication dates used for tracked majors."
    source_url: "https://github.com/manticoresoftware/manticoresearch/releases"
    source_tier: "tier1_official_primary"
    version_scope: "32.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Manticore manual documents a MySQL protocol option for connecting to the server."
    source_url: "https://manual.manticoresearch.com/Connecting_to_the_server/MySQL_protocol"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact GPL obligations for a specific distribution model were not verified in this record."
spec:
  data_model: "document_search"
  query_languages: ["SQL", "REST API"]
  acid_support: false
  deployment_modes: ["self_hosted", "managed"]
---

# Manticore Search

## Overview
Manticore Search is an open-source search database derived from Sphinx, offering full-text, vector, and hybrid search in one engine. Indexes are created and queried with SQL, with real-time updates and replication across nodes.

## When to use
- You need full-text search with a SQL interface and real-time indexing.
- Hybrid lexical plus vector search should run in one self-hosted engine.

## When to avoid
- You cannot accept GPL obligations for the deployment or distribution model you have in mind.

## Installation and setup
```bash
docker run -d --name manticore -p 9308:9308 manticoresearch/manticore:latest
```

## Configuration and usage
```sql
CREATE TABLE products (title TEXT, price INT);
INSERT INTO products (id, title, price) VALUES (1, 'wireless keyboard', 49);
SELECT * FROM products WHERE MATCH('keyboard');
```

## Limitations and trade-offs
- GPL terms and vendor roadmap should be reviewed; compare ecosystem maturity with Elasticsearch or OpenSearch before committing.
- Index design and tokenization determine relevance; tune morphological and stop-field settings per corpus.

## Security and trust
- Search daemons accept queries and indexing commands; bind them to trusted networks and enable authentication for production.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository or official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact GPL obligations for a specific distribution model were not verified in this record.
