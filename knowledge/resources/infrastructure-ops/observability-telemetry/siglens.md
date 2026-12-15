---
schema_version: "2.0.0"
id: "tech:siglens"
record_revision: 2
kind: "developer_tool"
name: "SigLens"
aliases: []
summary: "Apache-2.0 high-volume log/metrics analytics database ingesting logs and metrics at scale with SQL/PipeR-style querying, Elasticsearch-compatible APIs, and a lightweight single-binary deployment."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source", "observability", "analytics", "self-hosted", "api-first"]
maintainer:
  name: "SigLens contributors"
  type: "community"
  url: "https://github.com/siglens/siglens"
external_ids:
  github_repo: "siglens/siglens"
links:
  official_site: null
  documentation: "https://github.com/siglens/siglens/blob/main/README.md"
  repository: "https://github.com/siglens/siglens"
  changelog: "https://github.com/siglens/siglens/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source software free to run; servers, storage, and ingestion pipelines are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream; SigLens releases independently of the log shippers/OTel collectors feeding it."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.0.57"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2023-11-08'
    - major: '1'
      status: current
      released_at: '2024-11-07'
fit:
  use_when:
    - statement: "You ingest high-volume logs (and metrics) and want a self-hosted, single-binary analytics store with fast search/query and Elasticsearch/OTLP ingestion instead of a managed log SaaS bill."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a full managed observability suite with APM/tracing/RUM, vendor SLA/support, or cannot operate retention/clustering yourself."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Cheap, fast self-hosted log analytics at scale, traded against running ingestion, retention, and query capacity as an operational service."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "SigLens ingests logs/metrics shipped by OpenTelemetry Collector and other shippers via OTLP/HTTP APIs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:loki"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Self-hosted log-storage alternative to Grafana Loki for teams preferring SigLens search/query ergonomics and single-binary operations."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:clickhouse"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both store and query large volumes of operational data; SigLens is a purpose-built single-binary observability store while ClickHouse is a general OLAP database."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["ingest_api_keys", "storage_access", "outbound_network"]
  trust_notes: "Ingest/query APIs and stored logs are sensitive: authenticate shippers per source, restrict query UI/API by team, and set retention/deletion policies — logs leak secrets by default."
evidence:
  - id: "ev-001"
    claim: "The siglens/siglens repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/siglens/siglens/blob/develop/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "develop"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official SigLens README/docs cover ingesting logs/metrics via Elasticsearch-compatible and OTLP APIs, querying/analytics, retention, and single-binary/cluster deployments."
    source_url: "https://github.com/siglens/siglens/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official siglens/siglens release 1.0.57 confirms latest stable version 1.0.57 (accessed 2026-12-12)."
    source_url: "https://github.com/siglens/siglens/releases/tag/1.0.57"
    source_tier: "tier1_official_primary"
    version_scope: "1.0.57"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official siglens/siglens releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/siglens/siglens/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official siglens/siglens repository is the primary source for the SigLens observability software."
    source_url: "https://github.com/siglens/siglens"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official ClickHouse documentation describes ClickHouse as a column-oriented SQL database management system for online analytical processing (OLAP)."
    source_url: "https://clickhouse.com/docs/get-started/about/intro"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable SigLens release and clustering/retention limits for your volume are not pinned here; check siglens/siglens releases/docs and load-test ingestion/query before replacing a log stack."
spec:
  interface: "daemon"
  install_methods: ["Docker image", "single binary releases", "Kubernetes manifests/Helm charts"]
  primary_workflows: ["ingest logs/metrics via ES-compatible/OTLP APIs", "search and aggregate with SQL/PipeR-style queries", "visualise in bundled dashboards/Grafana", "apply retention and tiered storage policies"]
  config_files: ["server.yaml / environment configuration", "ingest API keys and retention policies"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# SigLens

## Overview
SigLens is the Apache-2.0 self-hosted log/metrics analytics database built for high ingestion volume: a lightweight (single-binary) Go service accepting logs/metrics over Elasticsearch-compatible and OpenTelemetry APIs, with fast full-text/aggregate querying (SQL and PipeR-style pipelines), dashboards, and retention — positioned between Loki-class self-hosted stores and Splunk-class SaaS log bills.

## When to use
- You ingest high-volume logs (and metrics) and want a self-hosted, single-binary analytics store with fast search/query and Elasticsearch/OTLP ingestion instead of a managed log SaaS bill.

## When to avoid
- You need a full managed observability suite with APM/tracing/RUM, vendor SLA/support, or cannot operate retention/clustering yourself.

## Installation and setup
Run SigLens from its Docker image/binary per official docs, set ingest credentials, then verify with a test log shipment:

```bash
docker run -d -p 8081:8081 -p 9200:9200 siglens/siglens:latest # example shape; verify image/ports/config in official docs
curl -s localhost:8081/health # verify health endpoint in official docs
```

## Configuration and usage
Ship logs from your collector (OTLP/Fluent/ES output) with per-source keys and define retention before production volume arrives:

```
# collector/shipper example shape only; verify SigLens ingest endpoints/keys in official docs
# OTLP/HTTP exporter -> SigLens ingest endpoint with per-source API key from secret storage
```

## Limitations and trade-offs
- You own capacity: ingestion spikes, indexing, and retention deletions are operations, and query performance degrades without cardinality discipline.
- Log/metrics analytics only — tracing/APM, alerting maturity, and ecosystem integrations trail full observability suites.

## Security and trust
- Authenticate every shipper, restrict query access per team, and scrub secrets/PII at the source; logs routinely contain tokens and payloads.
- Encrypt in transit/at rest where your deployment requires it and test retention/deletion — 'delete my logs' must be an operation, not a hope.

## Version notes
- SigLens follows semver; the exact latest stable release is not pinned — check GitHub releases and pin SigLens plus collector versions per environment.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The siglens/siglens repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official SigLens README/docs cover ingesting logs/metrics via Elasticsearch-compatible and OTLP APIs, querying/analytics, retention, and single-binary/cluster deployments. | github.com | 2026-12-11 |

**Unknowns:** Latest stable SigLens release and clustering/retention limits for your volume are not pinned here; check siglens/siglens releases/docs and load-test ingestion/query before replacing a log stack.
