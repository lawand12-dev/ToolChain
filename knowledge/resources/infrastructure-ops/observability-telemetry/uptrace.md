---
schema_version: "2.0.0"
id: "tech:uptrace"
record_revision: 2
kind: "developer_tool"
name: "Uptrace"
aliases: []
summary: "Open-core observability backend ingesting OpenTelemetry traces, metrics, and logs into ClickHouse, with self-hosted deployment, dashboards, alerting, and error/uptime monitoring."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["self-hosted", "observability", "api-first", "metrics"]
maintainer:
  name: "Uptrace"
  type: "company"
  url: "https://uptrace.dev/"
external_ids:
  github_repo: "uptrace/uptrace"
links:
  official_site: "https://uptrace.dev/"
  documentation: "https://uptrace.dev/get/open-source/"
  repository: "https://github.com/uptrace/uptrace"
  changelog: "https://github.com/uptrace/uptrace/releases"
  pricing: "https://uptrace.dev/pricing"
  security_advisories: null
license:
  spdx: "AGPL-3.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Self-hosted open-core backend plus commercial cloud/enterprise tiers; exact license boundary and current prices are not pinned here — check official Uptrace docs/pricing."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Uptrace Community Edition
      price_usd_month: 0
      summary: Self-hosted; free forever with no limits.
platforms: ["linux", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Self-hosted backend plus hosted/commercial tiers exist; license boundary between open core and commercial features is recorded as unknown here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.2.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2021-12-25'
    - major: '1'
      status: unknown
      released_at: '2022-09-06'
    - major: '2'
      status: current
      released_at: '2025-07-24'
fit:
  use_when:
    - statement: "You are OpenTelemetry-native and want a self-hosted traces/metrics/logs backend on ClickHouse with dashboards and alerting in one system."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a fully managed SaaS-only APM (no self-hosting), or your stack is not OTLP-based and would need gateway translation throughout."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "OTLP-native, ClickHouse-backed unified observability you operate (or buy hosted), traded against running ClickHouse/storage capacity yourself."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Applications send OTLP traces/metrics/logs to Uptrace (directly or via the Collector), which stores and queries them in ClickHouse."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:signoz"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Self-hosted OTLP observability alternative to SigNoz for teams preferring Uptrace's ClickHouse-based backend and deployment model."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:clickhouse"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Uptrace is built on ClickHouse per its official site."
    status: "verified"
    evidence_ids: ["ev-008"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listener", "clickhouse_storage_access", "outbound_network"]
  trust_notes: "Uptrace ingests application telemetry that often contains sensitive payloads: keep endpoints on trusted networks, authenticate clients where possible, and govern retention like logs."
evidence:
  - id: "ev-001"
    claim: "Official Uptrace site and open-source docs describe its OpenTelemetry-native observability backend and self-hosted deployment; exact license/pricing boundaries are not pinned here."
    source_url: "https://uptrace.dev/get/open-source/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The uptrace/uptrace repository is the official Uptrace backend source; check its LICENSE file for the current open-core terms before redistribution."
    source_url: "https://github.com/uptrace/uptrace"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official uptrace/uptrace release tag v2.2.0 confirms latest stable version 2.2.0."
    source_url: "https://github.com/uptrace/uptrace/releases/tag/v2.2.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.2.0"
    observed_at: "2026-12-15"
  - id: ev-004
    claim: "Official pricing page states: Pricing highlights: Uptrace Cloud free up to 50 GB/month then from $0.075/GB (slider text; another section states rates start at $0.10/GB), and FAQ says self-host Community Edition free forever; amounts are as shown on the…"
    source_url: https://uptrace.dev/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: "ev-005"
    claim: "Official uptrace/uptrace releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/uptrace/uptrace/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:uptrace: pricing.tiers (source: https://uptrace.dev/pricing).'
    source_url: https://uptrace.dev/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-007"
    claim: "Official uptrace/uptrace releases page lists versioned releases with their publication dates."
    source_url: "https://github.com/uptrace/uptrace/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Uptrace site states Uptrace is built on OpenTelemetry and ClickHouse."
    source_url: "https://uptrace.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact SPDX licensing for every Uptrace component/tier and current cloud pricing are not pinned here; verify on the official repository LICENSE and pricing pages before redistribution or budgeting."
spec:
  interface: "daemon"
  install_methods: ["Docker Compose (self-hosted)", "Kubernetes/Helm", "Uptrace Cloud (hosted)"]
  primary_workflows: ["OTLP trace/metric/log ingestion", "dashboards and alerting", "error tracking and uptime monitors", "ClickHouse-backed querying"]
  config_files: ["config.yml (self-hosted)", "docker-compose / Helm values"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Uptrace

## Overview
Uptrace is an OpenTelemetry-native observability backend: applications (or an OTEL Collector) send traces, metrics,
and logs via OTLP, Uptrace stores them in ClickHouse, and serves dashboards, alerts, error tracking, and uptime
monitoring from one self-hosted (or hosted) system. It is classified here as a developer tool you deploy/operate
rather than a pure SaaS record — check the current open-core boundaries on official docs.

## When to use
- You are OpenTelemetry-native and want a self-hosted traces/metrics/logs backend on ClickHouse with dashboards and alerting in one system.

## When to avoid
- You need a fully managed SaaS-only APM (no self-hosting), or your stack is not OTLP-based and would need gateway translation throughout.

## Installation and setup
Self-host with Docker Compose per official docs (ClickHouse included), then send OTLP data to the configured endpoint:

```bash
docker compose up -d   # from the official self-hosted compose bundle
curl -s http://localhost:14317/health   # otlp grpc/http ingestion (verify port in docs)
```

## Configuration and usage
Point services-side instrumentation (or a Collector exporter) at Uptrace's OTLP endpoint and a project token:

```yaml
receivers:
  otlp:
    protocols:
      grpc: {endpoint: 0.0.0.0:4317}
exporters:
  otlp/uptrace:
    endpoint: uptrace:4317
    headers: {uptrace-dsn: 'https://<key>@uptrace.example.org/<project>'}
```

## Limitations and trade-offs
- Self-hosting means operating ClickHouse sizing, retention, and upgrades; hosted tiers change the cost/trust balance.
- OTLP-first ingestion is a strength only if your stack already emits (or can emit) OpenTelemetry data cleanly.

## Security and trust
- Telemetry payloads can carry user/business data: scrub at instrumentation and set retention deliberately.
- Put auth/TLS in front of ingestion/UI endpoints; do not expose a default self-hosted install to the public internet.

## Version notes
- Uptrace follows semver for the backend; the exact latest stable release is not pinned in this entry — check GitHub releases before pinning images.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Uptrace site and open-source docs describe its OpenTelemetry-native observability backend and self-hosted deployment; exact license/pricing boundaries are not pinned here. | uptrace.dev | 2026-12-11 |
| `ev-002` | The uptrace/uptrace repository is the official Uptrace backend source; check its LICENSE file for the current open-core terms before redistribution. | github.com | 2026-12-11 |

**Unknowns:** Exact SPDX licensing for every Uptrace component/tier and current cloud pricing are not pinned here; verify on the official repository LICENSE and pricing pages before redistribution or budgeting.
