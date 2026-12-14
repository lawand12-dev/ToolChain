---
schema_version: "2.0.0"
id: "tech:tempo"
record_revision: 1
kind: "database_engine"
name: "Grafana Tempo"
aliases: ["Tempo"]
summary: "High-volume distributed tracing backend from Grafana Labs storing traces as compressed objects in S3, GCS, or Azure, queried by trace ID and TraceQL search."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source", "self-hosted", "observability", "distributed-systems", "object-storage"]
maintainer:
  name: "Grafana Labs"
  type: "company"
  url: "https://grafana.com"
external_ids:
  github_repo: "grafana/tempo"
links:
  official_site: "https://grafana.com/oss/tempo/"
  documentation: "https://grafana.com/docs/tempo/latest/"
  repository: "https://github.com/grafana/tempo"
  changelog: "https://github.com/grafana/tempo/releases"
  pricing: "https://grafana.com/pricing/"
  security_advisories: "https://github.com/grafana/tempo/security/advisories"
license:
  spdx: "AGPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "AGPL-3.0-only open-source backend free to self-host; Grafana Cloud Traces is the commercial managed counterpart."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Tempo OSS is AGPL-3.0-only; scaling it (ingesters, compactors, queriers) is a distributed-system deployment, not a single binary for production."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.1.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2020-10-23'
    - major: '1'
      status: eol
      released_at: '2021-06-08'
      snapshot_path: "knowledge/versions/tech-tempo/1.md"
      migration_url: "https://api.github.com/repos/grafana/tempo/releases?per_page=100&page=1"
    - major: '2'
      status: unknown
      released_at: '2023-01-31'
    - major: '3'
      status: current
      released_at: '2026-05-28'
fit:
  use_when:
    - statement: "You already run Grafana/Prometheus/Loki and need cheap, long-retention trace storage queryable by exemplars, trace ID, and TraceQL."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a single-node tracing store with indexed span search at small scale, or licence policy forbids AGPL-3.0."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Object-storage economics for traces at very high volume, traded against distributed deployment complexity and search latency at scale."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:grafana"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Grafana queries Tempo as its tracing datasource, including exemplar links from Prometheus/Loki."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Tempo ingests OTLP/Jaeger traces via its distributor receivers from OpenTelemetry collectors and SDKs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:jaeger"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Object-storage tracing backend alternative to Jaeger: Tempo trades span indexing for cheap retention and TraceQL search."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["object_storage_access", "outbound_network"]
  trust_notes: "Trace data often contains sensitive attributes: encrypt object storage, scope bucket credentials per tenant, and scrub spans before ingestion."
evidence:
  - id: "ev-001"
    claim: "The grafana/tempo repository publishes Grafana Tempo under the AGPL-3.0-only license on GitHub."
    source_url: "https://github.com/grafana/tempo"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Tempo documentation covers architecture, object-storage backends, TraceQL, configuration, and deploying Tempo at scale."
    source_url: "https://grafana.com/docs/tempo/latest/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms grafana/tempo latest stable version 3.1.2 (accessed 2026-12-12)."
    source_url: https://github.com/grafana/tempo/releases/tag/v3.1.2
    source_tier: tier2_registry_advisory
    version_scope: "3.1.2"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tempo: versions.tracked_majors (source: https://github.com/grafana/tempo/releases).'
    source_url: https://github.com/grafana/tempo/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/grafana/tempo/releases?per_page=100&page=1). github releases grafana/tempo: major 0 last tag v0.7.0 published 2021-04-22; major 2 first tag v2.…'
    source_url: https://api.github.com/repos/grafana/tempo/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Latest stable Tempo release number is not pinned in this entry; check grafana/tempo releases before pinning."
spec:
  data_model: "distributed traces stored as compressed blocks in object storage"
  query_languages: ["TraceQL", "HTTP API (lookup by trace ID)"]
  acid_support: false
  deployment_modes: ["self_hosted", "managed", "distributed"]
  wire_protocol: null
---

# Grafana Tempo

## Overview
Grafana Tempo is a distributed tracing backend that stores complete traces as compressed blocks in S3/GCS/Azure object storage instead of indexing every span. Traces are retrieved by ID (from exemplars or sampling links) or searched with TraceQL; a blocks/compactor pipeline makes long retention cheap. It is the tracing counterpart to Prometheus (metrics) and Loki (logs) in the Grafana LGTM stack.

## When to use
- You already run Grafana/Prometheus/Loki and need cheap, long-retention trace storage queryable by exemplars, trace ID, and TraceQL.

## When to avoid
- You need a single-node tracing store with indexed span search at small scale, or licence policy forbids AGPL-3.0.

## Installation and setup
Run the single-binary `grafana/tempo` image with a local config for evaluation; production uses the distributed Helm deployment:

```bash
docker run -d --name tempo -p 3200:3200 -p 4317:4317 -p 4318:4318 \
  -v "$PWD/tempo.yaml:/etc/tempo.yaml" grafana/tempo:latest
```

## Configuration and usage
Minimal local config: OTLP receivers on the distributor, local-storage traces backend:

```yaml
server:
  http_listen_port: 3200
distributor:
  receivers:
    otlp:
      protocols:
        http:
          endpoint: 0.0.0.0:4318
storage:
  trace:
    backend: local
    local:
      path: /tmp/tempo/blocks
    wal:
      path: /tmp/tempo/wal
```

## Limitations and trade-offs
- Search latency and compaction behaviour at scale need capacity planning; it is not a magic indexed span database.
- AGPL-3.0 terms apply to modified/distributed Tempo code; Grafana Cloud Traces is separately licensed.

## Security and trust
- Encrypt buckets at rest, scope storage credentials per tenant, and enforce tenant isolation on the HTTP API.
- Scrub span attributes at the Collector/SDK layer; Tempo faithfully stores what you send it.

## Version notes
- Tempo follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The grafana/tempo repository publishes Grafana Tempo under the AGPL-3.0-only license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Tempo documentation covers architecture, object-storage backends, TraceQL, configuration, and deploying Tempo at scale. | grafana.com | 2026-12-11 |

**Unknowns:** Latest stable Tempo release number is not pinned in this entry; check grafana/tempo releases before pinning.
