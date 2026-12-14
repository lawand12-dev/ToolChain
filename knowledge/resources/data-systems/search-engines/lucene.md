---
schema_version: "2.0.0"
id: tech:lucene
record_revision: 1
kind: library
name: "Apache Lucene"
aliases: []
summary: "Java full-text search library providing inverted indexes, analyzers, scoring, and faceted search embedded in applications."
primary_category: data-systems
subcategory: search-engines
tags: ["full-text-search", "java", "open-source", "embedded"]
maintainer:
  name: "Apache Software Foundation"
  type: foundation
  url: "https://lucene.apache.org"
external_ids:
  context7_id: "/apache/lucene"
  github_repo: apache/lucene
links:
  official_site: "https://lucene.apache.org/"
  documentation: "https://lucene.apache.org/core/documentation.html"
  repository: "https://github.com/apache/lucene"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache Lucene is Apache-2.0 open source; servers built on it are operated separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Java"]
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
  latest_stable: "10.6.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2006-06-11'
    - major: '2'
      status: eol
      released_at: '2006-06-11'
      snapshot_path: "knowledge/versions/tech-lucene/2.md"
      migration_url: "https://search.maven.org/solrsearch/select?q=g:org.apache.lucene+AND+a:lucene-core&core=gav&rows=200&wt=json"
    - major: '3'
      status: eol
      released_at: '2009-11-25'
      snapshot_path: "knowledge/versions/tech-lucene/3.md"
      migration_url: "https://search.maven.org/solrsearch/select?q=g:org.apache.lucene+AND+a:lucene-core&core=gav&rows=200&wt=json"
    - major: '4'
      status: eol
      released_at: '2012-10-11'
      snapshot_path: "knowledge/versions/tech-lucene/4.md"
      migration_url: "https://search.maven.org/solrsearch/select?q=g:org.apache.lucene+AND+a:lucene-core&core=gav&rows=200&wt=json"
    - major: '5'
      status: eol
      released_at: '2015-02-19'
      snapshot_path: "knowledge/versions/tech-lucene/5.md"
      migration_url: "https://search.maven.org/solrsearch/select?q=g:org.apache.lucene+AND+a:lucene-core&core=gav&rows=200&wt=json"
    - major: '6'
      status: eol
      released_at: '2016-04-07'
      snapshot_path: "knowledge/versions/tech-lucene/6.md"
      migration_url: "https://search.maven.org/solrsearch/select?q=g:org.apache.lucene+AND+a:lucene-core&core=gav&rows=200&wt=json"
    - major: '7'
      status: eol
      released_at: '2017-09-19'
      snapshot_path: "knowledge/versions/tech-lucene/7.md"
      migration_url: "https://endoflife.date/api/v1/products/apache-lucene/releases/7"
    - major: '8'
      status: eol
      released_at: '2019-03-13'
      snapshot_path: "knowledge/versions/tech-lucene/8.md"
      migration_url: "https://endoflife.date/api/v1/products/apache-lucene/releases/7"
      eol_at: '2024-10-14'
    - major: '9'
      status: supported
      released_at: '2021-12-07'
    - major: '10'
      status: current
      released_at: '2024-10-14'
fit:
  use_when:
    - {statement: "A Java application needs embedded full-text search with analyzers, relevance scoring, and near-real-time indexing.", evidence_ids: ["ev-002"]}
    - {statement: "Platform teams building search servers want the foundational inverted-index library under Elasticsearch or Solr.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a ready-made distributed search cluster with operations included; use Elasticsearch, OpenSearch, or Solr instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Lucene gives full control over indexing and scoring, at the cost of building your own server, clustering, and operations.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:elasticsearch, relation: works_with, status: conditional, conditions: "Elasticsearch is built on Apache Lucene indexes, so Lucene provides its low-level search and indexing primitives.", evidence_ids: ["ev-002"]}
  - {target_id: tech:solr, relation: works_with, status: conditional, conditions: "Apache Solr is a server built on Lucene, adding HTTP APIs and clustering over the same indexing core.", evidence_ids: ["ev-002"]}
  - {target_id: tech:bleve, relation: alternative_to, status: conditional, conditions: "Both embed full-text search in-process; Lucene targets Java applications while Bleve targets Go applications.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["persistent_storage"]
  trust_notes: "Lucene runs in-process with your index files; sanitize indexed content and keep index directories out of untrusted uploads."
lock_in:
  level: low
  notes: "Apache-2.0 Java library with standard APIs; indexes can be rebuilt from source documents."
evidence:
  - {id: ev-001, claim: "Apache Lucene GitHub repository publishes Lucene under the Apache License 2.0.", source_url: "https://github.com/apache/lucene", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Lucene documentation covers indexes, analyzers, queries, scoring, and the Java APIs.", source_url: "https://lucene.apache.org/core/documentation.html", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 10.6.1 confirmed via Official Apache Lucene homepage: 'Apache Lucene 10.6.1 available (08.Dec)'; Maven Central lucene-core metadata release = 10.6.1. (accessed 2026-12-12).", "source_url": "https://lucene.apache.org/", "source_tier": "tier1_official_primary", "version_scope": "10.6.1", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:lucene: versions.tracked_majors (source: https://search.maven.org/solrsearch/select?q=g:org.apache.lucene+AND+a:lucene-core&core=gav&rows=200&wt=json).'
    source_url: https://search.maven.org/solrsearch/select?q=g:org.apache.lucene+AND+a:lucene-core&core=gav&rows=200&wt=json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/apache-lucene/releases/7). endoflife.date product ''apache-lucene'' (https://endoflife.date/api/v1/products/apache-lucene), latest cycl…'
    source_url: https://endoflife.date/api/v1/products/apache-lucene/releases/7
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://search.maven.org/solrsearch/select?q=g:org.apache.lucene+AND+a:lucene-core&core=gav&rows=200&wt=json). maven versions: major 1 last published 2006-06-11; major 3 fi…'
    source_url: https://search.maven.org/solrsearch/select?q=g:org.apache.lucene+AND+a:lucene-core&core=gav&rows=200&wt=json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Lucene version compatibility across distributions such as Elasticsearch and Solr was not verified in this record."
spec:
  package_ecosystem: "Maven Central"
  package_name: "org.apache.lucene:lucene-core"
  install_command: "mvn dependency:get -Dartifact=org.apache.lucene:lucene-core"
  module_formats: ["jar"]
---

# Apache Lucene

## Overview
Apache Lucene is the foundational Java search library. It builds inverted indexes with configurable analyzers, executes Boolean and ranked queries with relevance scoring, and supports near-real-time readers, facets, and grouping inside the host application.

## When to use
- A Java application needs embedded full-text search with analyzers, relevance scoring, and near-real-time indexing.
- Platform teams building search servers want the foundational inverted-index library under Elasticsearch or Solr.

## When to avoid
- You need a ready-made distributed search cluster with operations included; use Elasticsearch, OpenSearch, or Solr instead.

## Installation and setup
```bash
mvn dependency:get -Dartifact=org.apache.lucene:lucene-core
```

## Configuration and usage
```java
import org.apache.lucene.document.*;
import org.apache.lucene.analysis.standard.StandardAnalyzer;
import org.apache.lucene.index.*;
import org.apache.lucene.store.*;
IndexWriter w = new IndexWriter(FSDirectory.open(Path.of("index")), new IndexWriterConfig(new StandardAnalyzer()));
Document doc = new Document(); doc.add(new TextField("title", "Go Systems", Field.Store.YES)); w.addDocument(doc); w.close();
```

## Limitations and trade-offs
- Lucene gives full control over indexing and scoring, at the cost of building your own server, clustering, and operations.
- Lucene is a library, not a server: replication, security, and distributed search are built by products such as Elasticsearch and Solr.

## Security and trust
- Lucene runs in-process with your index files; sanitize indexed content and keep index directories out of untrusted uploads.
- Run indexed content and index files as trusted local data; apply the same input validation as any in-process library code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Lucene version compatibility across distributions such as Elasticsearch and Solr was not verified in this record.
