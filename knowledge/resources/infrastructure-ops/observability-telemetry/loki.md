---
schema_version: "2.0.0"
id: "tech:loki"
record_revision: 2
kind: "database_engine"
name: "Grafana Loki"
aliases: []
summary: "Horizontally scalable log aggregation database indexing labels rather than log content, queried with LogQL and typically paired with Grafana and Promtail/Alloy."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source", "self-hosted", "observability", "analytics"]
maintainer:
  name: "Grafana Labs"
  type: "company"
  url: "https://grafana.com"
external_ids:
  github_repo: "grafana/loki"
links:
  official_site: "https://grafana.com/loki"
  documentation: "https://grafana.com/docs/loki/latest/"
  repository: "https://github.com/grafana/loki"
  changelog: "https://github.com/grafana/loki/releases"
  pricing: null
  security_advisories: "https://github.com/grafana/loki/security/advisories"
license:
  spdx: "AGPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Loki OSS is AGPL-3.0-only and free to self-host; Grafana Cloud Logs is the managed commercial counterpart."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Loki is the log database in the Grafana LGTM stack (Loki, Grafana, Tempo, Mimir/Prometheus)."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.7.11"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2019-06-03'
    - major: '1'
      status: eol
      released_at: '2019-11-20'
      snapshot_path: "knowledge/versions/tech-loki/1.md"
      migration_url: "https://endoflife.date/api/v1/products/grafana-loki/releases/1.6"
      eol_at: '2020-10-26'
    - major: '2'
      status: eol
      released_at: '2020-10-26'
      snapshot_path: "knowledge/versions/tech-loki/2.md"
      migration_url: "https://endoflife.date/api/v1/products/grafana-loki/releases/1.6"
      eol_at: '2025-11-07'
    - major: '3'
      status: current
      released_at: '2024-04-08'
fit:
  use_when:
    - statement: "You need cheap, horizontally scalable log storage/querying by labels with LogQL, integrated with Grafana dashboards."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need full-text inverted indexing over log bodies at data scale, or licence policy forbids AGPL-3.0 for your deployment model."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Very low ingestion/index cost versus Prometheus-style label modelling, traded against weaker full-text search than dedicated log engines."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:opentelemetry"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Loki supports OTLP log ingestion, so OpenTelemetry collectors/pipelines can ship logs to Loki."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:prometheus"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Loki indexes logs by Prometheus-style labels and complements Prometheus metrics in Grafana deployments."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:grafana"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Loki is commonly queried with LogQL from Grafana dashboards alongside metrics and traces."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["object_storage_access", "network_ingest"]
  trust_notes: "Loki has no strong built-in multi-tenant auth: run it multi-tenant aware behind a gateway, scope tenants, and restrict query/ingest endpoints to trusted networks."
evidence:
  - id: "ev-001"
    claim: "The grafana/loki repository publishes Loki under the AGPL-3.0-only license on GitHub."
    source_url: "https://github.com/grafana/loki"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Loki documentation covers architecture, LogQL, configuration, storage backends, and operations."
    source_url: "https://grafana.com/docs/loki/latest/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official grafana/loki release v3.7.11 confirms latest stable version 3.7.11."
    source_url: "https://github.com/grafana/loki/releases/tag/v3.7.11"
    source_tier: "tier1_official_primary"
    version_scope: "3.7.11"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official grafana/loki releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/grafana/loki/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official grafana/loki LICENSE file contains GNU Affero General Public License Version 3 terms for Loki."
    source_url: "https://raw.githubusercontent.com/grafana/loki/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official grafana/loki releases page lists versioned Loki releases."
    source_url: "https://github.com/grafana/loki/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Loki release number is not pinned in this entry; check grafana/loki releases before pinning."
spec:
  data_model: "labelled log streams (logs stored compressed by stream, indexed by labels)"
  query_languages: ["LogQL"]
  acid_support: false
  deployment_modes: ["self_hosted", "distributed", "managed"]
  indexing_engines: ["label index (TSDB/compactor)"]
  wire_protocol: "HTTP (push API) and OTLP"
---

# Grafana Loki

## Overview
Grafana Loki is a horizontally scalable, multi-tenant log database that indexes only labels — streams of log lines sharing a label set are compressed as chunks in object storage, and LogQL filters/aggregates them at query time. Agents such as Grafana Alloy/Promtail (or OTLP pipelines) ship logs in. Loki trades full-text indexing for dramatically cheaper ingestion and storage than Elasticsearch-class systems.

## When to use
- You need cheap, horizontally scalable log storage/querying by labels with LogQL, integrated with Grafana dashboards.

## When to avoid
- You need full-text inverted indexing over log bodies at data scale, or licence policy forbids AGPL-3.0 for your deployment model.

## Installation and setup
For anything beyond a local trial, run Loki with a proper config (object storage backend, retention/compactor) — see the configuration example in Grafana's Loki docs.

```bash
mkdir -p /tmp/loki && docker run -d --name loki \
  -p 127.0.0.1:3100:3100 \
  -v /tmp/loki:/loki \
  grafana/loki
```

## Configuration and usage
A minimal single-binary config with filesystem storage is enough to develop against (production uses S3/GCS/Azure object storage):

```yaml
auth_enabled: false
server:
  http_listen_port: 3100
common:
  path_prefix: /loki
  storage:
    filesystem:
      chunks_directory: /loki/chunks
      rules_directory: /loki/rules
  replication_factor: 1
schema_config:
  configs:
    - from: 2024-01-01
      store: boltdb-shipper
      object_store: filesystem
      schema: v13
      index:
        prefix: index_
        period: 24h
```

## Limitations and trade-offs
- High-cardinality labels (request IDs as labels) explode stream counts; keep labels bounded and low-cardinality.
- Full-text `|= "..."` filtering scans chunks rather than using an inverted index, so body-wide searches cost more.

## Security and trust
- Do not expose Loki's HTTP endpoints publicly without a tenant-aware gateway and network restrictions.
- Logs frequently contain secrets/PII: enforce redaction at agents/parsers and restrict tenant query access.

## Version notes
- Loki follows semver on the 3.x line; the exact latest stable release is not pinned in this entry — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The grafana/loki repository publishes Loki under the AGPL-3.0-only license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Loki documentation covers architecture, LogQL, configuration, storage backends, and operations. | grafana.com | 2026-12-11 |

**Unknowns:** Latest stable Loki release number is not pinned in this entry; check grafana/loki releases before pinning.
