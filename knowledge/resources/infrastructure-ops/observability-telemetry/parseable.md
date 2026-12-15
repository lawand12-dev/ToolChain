---
schema_version: "2.0.0"
id: "tech:parseable"
record_revision: 2
kind: "developer_tool"
name: "Parseable"
aliases: []
summary: "Self-hosted log analytics server ingesting logs and metrics over HTTP/OpenTelemetry APIs into columnar object-storage-backed indexes for fast SQL querying and Grafana visualisation."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["observability", "analytics", "self-hosted", "api-first", "sql"]
maintainer:
  name: "Parseable"
  type: "company"
  url: "https://www.parseable.com"
external_ids:
  github_repo: "parseablehq/parseable"
links:
  official_site: "https://www.parseable.com"
  documentation: "https://docs.parseable.com/"
  repository: "https://github.com/parseablehq/parseable"
  changelog: "https://github.com/parseablehq/parseable/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "AGPL-3.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Self-hosted server software free to run (exact licence terms belong on official Parseable license/docs and are not pinned here); storage and infrastructure are separate costs."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Self-hosted upstream rolls independently of collectors; exact licence terms and latest release are not pinned here — check official Parseable docs/repo before redistribution."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.2.9"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2022-09-02"
    - major: '1'
      status: unknown
      released_at: "2024-04-25"
    - major: '2'
      status: unknown
      released_at: "2025-04-02"
    - major: '3'
      status: current
      released_at: "2026-08-10"
fit:
  use_when:
    - statement: "You want self-hosted log analytics on your own object storage with simple HTTP/OTLP ingestion, SQL querying, and Grafana dashboards instead of per-GB log SaaS pricing."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a managed SLA-backed log service, full APM/tracing/RUM suite, or cannot operate ingestion/storage/retention yourself."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Object-storage-backed log costs you control with SQL-first querying, traded against running Parseable plus its S3/querier scaling as a service."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Parseable ingests logs/metrics shipped by OpenTelemetry Collector and agents via HTTP/OTLP APIs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:loki"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Object-storage log analytics alternative to Grafana Loki for teams preferring Parseable SQL/columnar storage and ops model."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:grafana"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Parseable data can be queried from Grafana through its Grafana Data Source integration."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["ingest_credentials", "object_storage_credentials", "outbound_network"]
  trust_notes: "Parseable stores your logs on object storage: scope bucket credentials per environment, authenticate ingest/query users, and scrub secrets at shippers — stored logs are a breach target."
evidence:
  - id: "ev-001"
    claim: "Official Parseable site describes a log analytics platform for ingesting, storing, and querying logs/metrics at scale; exact licence terms are not pinned here."
    source_url: "https://www.parseable.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Parseable documentation covers deployment (single/cluster, object storage), HTTP/OTLP ingestion, SQL querying, retention, and Grafana integration."
    source_url: "https://docs.parseable.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official parseablehq/parseable release v3.2.9 confirms latest stable version 3.2.9."
    source_url: "https://github.com/parseablehq/parseable/releases/tag/v3.2.9"
    source_tier: "tier1_official_primary"
    version_scope: "3.2.9"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official parseablehq/parseable releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/parseablehq/parseable/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Parseable documentation provides a Grafana Data Source integration for querying Parseable from Grafana."
    source_url: "https://www.parseable.com/docs/integrations/visualization/grafana"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact SPDX licence expression, latest stable Parseable release, and HA/scaling limits are not pinned here; check official Parseable docs/repository licence before redistribution or large deployments."
spec:
  interface: "daemon"
  install_methods: ["Docker image", "binary releases", "Kubernetes manifests/Helm charts"]
  primary_workflows: ["ingest logs/metrics via HTTP/OTLP APIs to object storage", "query logs with SQL over columnar indexes", "visualise in Grafana/Parseable UI", "apply stream retention policies"]
  config_files: ["Parseable environment/server configuration", "object-storage (S3-compatible) settings", "ingest/query credentials"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Parseable

## Overview
Parseable is the self-hosted log analytics server (Rust) that ingests logs and metrics over HTTP/OpenTelemetry APIs into columnar, object-storage-backed storage, queried with SQL and visualised in Grafana or its own UI. It targets teams tired of per-GB log SaaS bills who want Loki/OpenObserve-class self-hosting with S3 economics and a simple operational surface.

## When to use
- You want self-hosted log analytics on your own object storage with simple HTTP/OTLP ingestion, SQL querying, and Grafana dashboards instead of per-GB log SaaS pricing.

## When to avoid
- You need a managed SLA-backed log service, full APM/tracing/RUM suite, or cannot operate ingestion/storage/retention yourself.

## Installation and setup
Deploy Parseable (Docker/binary/Kubernetes per official docs) backed by your S3-compatible bucket, create ingest credentials, then verify a test shipment:

```bash
docker run -p 8000:8000 -e P_ADDR=0.0.0.0:8000 parseable/parseable:latest # example shape; verify image/env/object-storage config in official docs
curl -s localhost:8000/health # verify health endpoint in official docs
```

## Configuration and usage
Define streams/retention per source and query in SQL; keep the Grafana datasource read-only where possible:

```
-- Example SQL shape only; verify schema/stream names in official Parseable docs
SELECT host, count(*) AS errors FROM app_logs WHERE level = 'error' GROUP BY host
```

## Limitations and trade-offs
- You operate the analytics tier: object-storage lifecycle, query load, and retention are yours; under-provisioned storage turns cheap logs into slow queries.
- Exact licence terms are not pinned in this entry — verify them officially before embedding/redistributing, and note ecosystem integrations trail mature suites.

## Security and trust
- Scope object-storage and ingest/query credentials per environment; stored logs contain payloads and secrets by accident.
- Scrub at the shipper, encrypt in transit, and test stream deletion/retention — compliance erasure must work operationally.

## Version notes
- Parseable follows semver; the exact latest stable release and licence expression are not pinned — check GitHub releases/official license docs and pin versions per deployment.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Parseable site describes a log analytics platform for ingesting, storing, and querying logs/metrics at scale; exact licence terms are not pinned here. | www.parseable.com | 2026-12-11 |
| `ev-002` | Official Parseable documentation covers deployment (single/cluster, object storage), HTTP/OTLP ingestion, SQL querying, retention, and Grafana integration. | docs.parseable.com | 2026-12-11 |

**Unknowns:** Exact SPDX licence expression, latest stable Parseable release, and HA/scaling limits are not pinned here; check official Parseable docs/repository licence before redistribution or large deployments.
