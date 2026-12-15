---
schema_version: "2.0.0"
id: "tech:jaeger"
record_revision: 2
kind: "developer_tool"
name: "Jaeger"
aliases: []
summary: "Open-source distributed tracing system collecting, storing, and querying OpenTelemetry spans with a trace-search UI and omnidirectional backends."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source", "self-hosted", "observability", "cli-first"]
maintainer:
  name: "Jaeger contributors (CNCF)"
  type: "community"
  url: "https://www.jaegertracing.io"
external_ids:
  github_repo: "jaegertracing/jaeger"
links:
  official_site: "https://www.jaegertracing.io"
  documentation: "https://www.jaegertracing.io/docs/"
  repository: "https://github.com/jaegertracing/jaeger"
  changelog: "https://github.com/jaegertracing/jaeger/releases"
  pricing: null
  security_advisories: "https://github.com/jaegertracing/jaeger/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source tracing system; storage backends (Elasticsearch/OpenSearch/Cassandra) carry their own costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Jaeger v1 components are being succeeded by the Jaeger v2 (OpenTelemetry-native) architecture; check migration docs."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.23.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2017-07-01'
    - major: '1'
      status: eol
      released_at: '2017-12-06'
      snapshot_path: "knowledge/versions/tech-jaeger/1.md"
      migration_url: "https://endoflife.date/api/v1/products/jaeger/releases/1"
      eol_at: '2025-12-31'
    - major: '2'
      status: current
      released_at: '2026-01-02'
fit:
  use_when:
    - statement: "You instrument services with OpenTelemetry and need span storage, trace search, and latency/dependency visualisation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want a fully managed tracing SaaS with no self-hosted storage to operate, or your traces already live in a backend you prefer (Tempo/Zipkin-class)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Vendor-neutral trace storage/search with OTLP ingestion, traded against operating your own span storage and index lifecycle."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:opentelemetry"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Jaeger accepts OTLP traces from OpenTelemetry SDKs/collectors and implements the OTLP receiver natively (v2)."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:zipkin"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Zipkin is an open-source distributed tracing system; Jaeger also collects and stores traces with vendor-neutral backends and a query UI."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:elasticsearch"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Jaeger can store spans in Elasticsearch or OpenSearch storage backends for trace search and analytics."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["trace_ingest_network", "storage_backend_access"]
  trust_notes: "Trace data often contains sensitive request/response attributes: restrict Jaeger's query UI, scrub span attributes at instrumentation, and protect storage backends."
evidence:
  - id: "ev-001"
    claim: "The jaegertracing/jaeger repository publishes Jaeger under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/jaegertracing/jaeger"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Jaeger documentation covers architecture, deployment, storage backends, sampling, and OTLP ingestion."
    source_url: "https://www.jaegertracing.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official jaegertracing/jaeger release v2.23.0 confirms latest stable version 2.23.0."
    source_url: "https://github.com/jaegertracing/jaeger/releases/tag/v2.23.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.23.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official jaegertracing/jaeger releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/jaegertracing/jaeger/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jaegertracing/jaeger LICENSE file contains Apache License Version 2.0 terms for Jaeger."
    source_url: "https://raw.githubusercontent.com/jaegertracing/jaeger/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official jaegertracing/jaeger releases page lists versioned Jaeger releases."
    source_url: "https://github.com/jaegertracing/jaeger/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Jaeger release number (including the v1-to-v2 transition state) is not pinned in this entry; check jaegertracing/jaeger releases."
spec:
  interface: "browser"
  install_methods: ["docker image jaegertracing/all-in-one", "binary_release", "Helm chart / operator"]
  primary_workflows: ["distributed_tracing", "trace_search", "latency_analysis", "dependency_graph"]
  config_files: ["jaeger-config.yaml (collector/query flags)"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Jaeger

## Overview
Jaeger is a CNCF distributed-tracing system: applications emit spans via OpenTelemetry (OTLP), Jaeger collects, indexes, and stores them (memory, Elasticsearch/OpenSearch, or Cassandra backends), and a query UI searches traces by service, operation, duration, and tags. The v2 line rebuilds Jaeger on OpenTelemetry Collector components with native OTLP ingestion.

## When to use
- You instrument services with OpenTelemetry and need span storage, trace search, and latency/dependency visualisation.

## When to avoid
- You want a fully managed tracing SaaS with no self-hosted storage to operate, or your traces already live in a backend you prefer (Tempo/Zipkin-class).

## Installation and setup
The all-in-one image is for local evaluation (in-memory storage). Production deployments use separate collector/query components with a persistent backend.

```bash
docker run -d --name jaeger \
  -e COLLECTOR_OTLP_ENABLED=true \
  -p 4317:4317 -p 4318:4318 \
  -p 127.0.0.1:16686:16686 \
  jaegertracing/all-in-one:latest
```

## Configuration and usage
Instrument with OpenTelemetry and export OTLP to Jaeger; sampling decisions belong in your SDK/collector pipeline:

```bash
export OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4318
export OTEL_SERVICE_NAME=my-service
# Point your OpenTelemetry SDK/collector at Jaeger's OTLP receiver, then open:
# http://localhost:16686
```

## Limitations and trade-offs
- In-memory all-in-one storage loses traces on restart and does not scale; production needs a real backend and retention policy.
- High-cardinality span tags in Elasticsearch/OpenSearch backends need deliberate index and sampling design.

## Security and trust
- Keep the query UI on trusted networks; traces can expose internal endpoints, user IDs, and payload fragments.
- Scrub sensitive attributes during instrumentation and set retention limits on the storage backend.

## Version notes
- Jaeger is transitioning from v1 to an OpenTelemetry-native v2; exact latest stable numbers are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The jaegertracing/jaeger repository publishes Jaeger under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Jaeger documentation covers architecture, deployment, storage backends, sampling, and OTLP ingestion. | www.jaegertracing.io | 2026-12-11 |

**Unknowns:** Latest stable Jaeger release number (including the v1-to-v2 transition state) is not pinned in this entry; check jaegertracing/jaeger releases.
