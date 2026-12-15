---
schema_version: "2.0.0"
id: "tech:zipkin"
record_revision: 2
kind: "developer_tool"
name: "Zipkin"
aliases: ["OpenZipkin"]
summary: "Distributed tracing system collecting spans over HTTP/Kafka, storing and querying traces, and visualising latency paths through its web UI and query API."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source", "self-hosted", "observability", "api-first"]
maintainer:
  name: "OpenZipkin community"
  type: "community"
  url: "https://zipkin.io/"
external_ids:
  github_repo: "openzipkin/zipkin"
links:
  official_site: "https://zipkin.io/"
  documentation: "https://zipkin.io/pages/"
  repository: "https://github.com/openzipkin/zipkin"
  changelog: "https://github.com/openzipkin/zipkin/releases"
  pricing: null
  security_advisories: "https://github.com/openzipkin/zipkin/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source tracing server self-hosted via Docker/JAR; storage backends and compute are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Self-hosted Zipkin server; instrumentation libraries (Brave/OpenTelemetry Zipkin exporter) version independently of the server."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.6.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2013-08-27'
    - major: '2'
      status: unknown
      released_at: '2017-09-12'
    - major: '3'
      status: current
      released_at: '2024-01-11'
fit:
  use_when:
    - statement: "You want a small self-hosted trace collector/UI for Zipkin-format spans (Brave or OTel Zipkin exporter) without running Jaeger/Tempo."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your stack is OpenTelemetry-native at scale and you prefer vendor-neutral OTLP backends such as Jaeger, Tempo, or a managed SaaS tracer."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Tiny operational footprint and simple span model, traded against thinner querying/search than full observability backends."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:jaeger"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Minimal self-hosted distributed-tracing alternative: Zipkin collects/stores/queries traces without Jaeger's query/agent topology."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:grafana"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Grafana can query Zipkin through its Zipkin data source alongside dashboards for metrics/logs correlation."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The OpenTelemetry Collector Zipkin receiver accepts Zipkin spans (V1 and V2) for processing and forwarding in OpenTelemetry pipelines."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listener", "trace_ingestion_access", "storage_access"]
  trust_notes: "Zipkin has no built-in auth by default: keep the collector/query ports on trusted networks, front it with your gateway/auth, and treat trace tags as potentially sensitive log data."
evidence:
  - id: "ev-001"
    claim: "The openzipkin/zipkin repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/openzipkin/zipkin/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The official Zipkin site covers the tracing system, collectors, storage options, query API, and trace visualisation UI."
    source_url: "https://zipkin.io/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official openzipkin/zipkin release 3.6.1 confirms latest stable version 3.6.1."
    source_url: "https://github.com/openzipkin/zipkin/releases/tag/3.6.1"
    source_tier: "tier1_official_primary"
    version_scope: "3.6.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official openzipkin/zipkin releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/openzipkin/zipkin/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official openzipkin/zipkin releases page lists versioned releases."
    source_url: "https://github.com/openzipkin/zipkin/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official OpenTelemetry Collector contrib Zipkin receiver documentation states this receiver receives spans from Zipkin (V1 and V2)."
    source_url: "https://raw.githubusercontent.com/open-telemetry/opentelemetry-collector-contrib/main/receiver/zipkinreceiver/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Zipkin server release number is not pinned here; check openzipkin/zipkin releases before pinning container images."
spec:
  interface: "daemon"
  install_methods: ["Docker image openzipkin/zipkin", "self-built server JAR"]
  primary_workflows: ["span collection via HTTP/Kafka", "trace storage and search", "service/latency dependency views", "trace visualisation UI"]
  config_files: ["application.properties", "STORAGE_TYPE environment configuration"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Zipkin

## Overview
Zipkin is the Apache-2.0 OpenZipkin distributed tracing system: applications report spans (Brave instrumentation, the OpenTelemetry Zipkin exporter, or agents/libraries) to collectors over HTTP or Kafka, Zipkin stores them (in-memory for dev, or Elasticsearch/Cassandra/MySQL backends), and serves trace search/visualisation through its query API and web UI on port 9411.

## When to use
- You want a small self-hosted trace collector/UI for Zipkin-format spans (Brave or OTel Zipkin exporter) without running Jaeger/Tempo.

## When to avoid
- Your stack is OpenTelemetry-native at scale and you prefer vendor-neutral OTLP backends such as Jaeger, Tempo, or a managed SaaS tracer.

## Installation and setup
Run the stock server with in-memory storage for local development, then point an instrumented app at `http://localhost:9411`:

```bash
docker run -d --name zipkin -p 9411:9411 openzipkin/zipkin
curl -s http://localhost:9411/health
```

## Configuration and usage
Select a persistent storage backend with environment variables in production (example: Elasticsearch):

```bash
docker run -d --name zipkin -p 9411:9411 \
  -e STORAGE_TYPE=elasticsearch \
  -e ES_HOSTS=http://elasticsearch:9200 \
  openzipkin/zipkin
```

## Limitations and trade-offs
- Query/search depth and cardinality handling trail Jaeger/Tempo at scale; retention and storage sizing become your problem.
- Zipkin-format-centric ingestion means OTel stacks need the Zipkin exporter or a translating collector in the path.

## Security and trust
- Zipkin ships without authentication: bind it privately and put auth/TLS in front (gateway, mTLS, or reverse proxy).
- Span tags routinely carry user IDs, URLs, and error payloads: scrub at instrumentation and govern retention like logs.

## Version notes
- Zipkin server follows semver on its 3.x line; the exact latest stable release is not pinned — check GitHub releases before pinning images.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The openzipkin/zipkin repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | The official Zipkin site covers the tracing system, collectors, storage options, query API, and trace visualisation UI. | zipkin.io | 2026-12-11 |

**Unknowns:** Latest stable Zipkin server release number is not pinned here; check openzipkin/zipkin releases before pinning container images.
