---
schema_version: "2.0.0"
id: "tech:prometheus"
record_revision: 1
kind: "developer_tool"
name: "Prometheus"
aliases:
  - "PromQL"
summary: "Open-source pull-based time-series monitoring engine and PromQL query system for infrastructure, Kubernetes, and application metrics with native OTLP ingestion."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags:
  - "open-source"
  - "self-hosted"
  - "observability"
  - "metrics"
  - "kubernetes"
maintainer:
  name: "Cloud Native Computing Foundation (CNCF)"
  type: "foundation"
  url: "https://prometheus.io"
external_ids:
  github_repo: "prometheus/prometheus"
  wikidata_qid: "Q55630633"
links:
  official_site: "https://prometheus.io"
  documentation: "https://prometheus.io/docs/introduction/overview/"
  repository: "https://github.com/prometheus/prometheus"
  changelog: "https://github.com/prometheus/prometheus/releases"
  security_advisories: "https://github.com/prometheus/prometheus/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source monitoring server; self-hosted free of licensing fees."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "cloud"
languages:
  - "Go"
software_status:
  state: "active"
  replaced_by: null
  note: "Prometheus 3.x is the active major release line with native OTLP ingestion and UTF-8 metric support."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "3.16.0"
  recommended_version: "3.x"
  minimum_supported: "3.0"
  lts: null
  tracked_majors:
    - major: "3"
      status: "current"
      released_at: "2024-11-14"
      eol_at: null
      docs_url: "https://prometheus.io/docs/introduction/overview/"
      snapshot_path: null
      migration_url: "https://prometheus.io/docs/prometheus/latest/migration/"
fit:
  use_when:
    - statement: "You want self-hosted dimensional time-series metrics, SLO alerting via Alertmanager, and PromQL queries for services or Kubernetes clusters."
      evidence_ids:
        - "ev-001"
  avoid_when:
    - statement: "You need raw high-cardinality event logs or distributed traces rather than aggregated numeric time-series metrics."
      evidence_ids:
        - "ev-001"
  tradeoffs:
    - statement: "Simple single-binary local TSDB operations trade off against requiring remote-write backends (Thanos, Mimir, VictoriaMetrics) for multi-year federated retention."
      evidence_ids:
        - "ev-001"
relationships:
  - target_id: "tech:opentelemetry"
    relation: "integrates_with"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "Prometheus 3 supports native OTLP metrics ingestion and OpenTelemetry Collector exporters."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Discovers pods, nodes, and endpoints automatically via Kubernetes service discovery."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Prometheus publishes an official Docker image for local deployment of the server."
    status: "verified"
    evidence_ids:
      - "ev-001"
security:
  execution_model: "network_service"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required:
    - "network_scrape_endpoints"
  trust_notes: "Prometheus does not include built-in multi-tenant authentication; place its web UI and admin APIs behind a reverse proxy or private network."
evidence:
  - id: "ev-001"
    claim: "prometheus/prometheus repository confirms Apache-2.0 license and stable release 3.16.0 (2026-11-04)."
    source_url: "https://github.com/prometheus/prometheus/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.16.0"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official documentation for Prometheus describes setup, features, and usage workflows."
    source_url: "https://prometheus.io/docs/introduction/overview/"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official site for Prometheus describes the product, its features, and intended use."
    source_url: "https://prometheus.io"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official repository for Prometheus contains source code, README, and project documentation."
    source_url: "https://github.com/prometheus/prometheus"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
unknowns:
  - "Long-term object-storage cost depends on chosen remote-write backend (Thanos, Grafana Mimir, or managed Prometheus)."
spec:
  interface: "daemon"
  install_methods:
    - "precompiled binary (prometheus.io)"
    - "Docker image prom/prometheus"
    - "kube-prometheus Helm chart"
  primary_workflows:
    - "metrics_scraping"
    - "promql_querying"
    - "alert_rule_evaluation"
  config_files:
    - "prometheus.yml"
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Prometheus

## Overview
Prometheus is a CNCF-graduated monitoring server and local time-series database that scrapes HTTP `/metrics` endpoints or ingests OTLP metrics, evaluates alerting rules, and answers dimensional PromQL queries.

## When to use
- Infrastructure, container, and application latency/error-rate/saturation (RED/USE) monitoring with zero vendor lock-in.
- Pairing with `tech:opentelemetry` for unified metric instrumentation.

## When to avoid
- Unbounded high-cardinality labels (such as `user_id` or raw request IDs), which cause TSDB memory blowups.
- Full-text log search or distributed trace storage.

## Installation and setup
```bash
docker run --rm -p 127.0.0.1:9090:9090 prom/prometheus:latest
```

## Configuration and usage
Define scrape targets in `prometheus.yml` and pair with Alertmanager and Grafana for alert routing and dashboards.

## Limitations and trade-offs
- **Cardinality discipline:** Keep label sets bounded; high-cardinality dimensions belong in traces or columnar stores like ClickHouse.
- **Single-node TSDB:** Multi-cluster long-term retention requires remote-write storage.

## Security and trust
- Do not expose Prometheus port 9090 or `/api/v1/admin` publicly; terminate TLS and authentication in `tech:caddy` or an internal VPN.

## Version notes
- Latest verified stable release is `3.16.0` (released 2026-11-04).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 license and v3.16.0 release (2026-11-04) | prometheus/prometheus Releases | 2026-12-01 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Long-term storage costs depend on the external remote-write store selected.
