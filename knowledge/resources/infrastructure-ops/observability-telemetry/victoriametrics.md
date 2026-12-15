---
schema_version: "2.0.0"
id: "tech:victoriametrics"
record_revision: 2
kind: "database_engine"
name: "VictoriaMetrics"
aliases: ["VM"]
summary: "Fast, cost-effective time-series database compatible with Prometheus remote-write and PromQL, offering single-server and clustered deployment for metrics storage and querying."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["metrics", "observability", "self-hosted", "distributed-systems", "api-first"]
maintainer:
  name: "VictoriaMetrics"
  type: "company"
  url: "https://victoriametrics.com/"
external_ids:
  github_repo: "VictoriaMetrics/VictoriaMetrics"
links:
  official_site: "https://victoriametrics.com/"
  documentation: "https://docs.victoriametrics.com/"
  repository: "https://github.com/VictoriaMetrics/VictoriaMetrics"
  changelog: "https://github.com/VictoriaMetrics/VictoriaMetrics/releases"
  pricing: "https://victoriametrics.com/pricing/"
  security_advisories: "https://github.com/VictoriaMetrics/VictoriaMetrics/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Open single-server lineage plus commercial/enterprise cluster tiers and managed offerings; exact license boundary and prices are not pinned here — check official VictoriaMetrics docs/pricing."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Launchpad
      price_usd_month: null
      summary: Custom quote; billing basis not stated. Best for small teams; single environment (dev → prod), with best-effort SLA.
    - name: Silver
      price_usd_month: null
      summary: Custom quote; billing basis not stated. For growing businesses and platform teams; multiple clusters or regions; 8×5 support with an 8-hour response time for system-impaired issues.
    - name: Gold
      price_usd_month: null
      summary: Custom quote; billing basis not stated. For platform teams operating production workloads at scale; global or regulated environment; 24×5 support with a 4-hour response time for system-impaired issues.
    - name: Platinum
      price_usd_month: null
      summary: Custom quote; billing basis not stated. For organizations standardizing observability across business units; global or regulated environment; 24×7 support for P1/P2 issues and 24×5 for P3, with a 2-hour response time for system-impaired iss
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "License boundary between the Apache-2.0 single-server lineage and BSL/commercial cluster/enterprise components is recorded as unknown here; verify the exact component LICENSE before redistribution."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.158.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2024-01-30"
fit:
  use_when:
    - statement: "Prometheus metrics volume/retention costs are hurting and you want a drop-in remote-write/PromQL backend with better compression and retention scaling."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a general OLAP/log/trace warehouse or relational features; VictoriaMetrics is a metrics time-series database."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "High-cardinality metrics storage efficiency and Prometheus compatibility, traded against operating a dedicated TSDB tier and component license checks."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:prometheus"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Prometheus-compatible remote-write/PromQL backend alternative to stock Prometheus TSDB storage for long/high-volume metrics retention."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:grafana"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Grafana queries VictoriaMetrics via its Prometheus-compatible Datasource/HTTP API alongside other observability sources."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:thanos"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both extend Prometheus-class metrics handling for long-term retention; VictoriaMetrics provides its own Prometheus-compatible TSDB and MetricsQL, while Thanos provides highly available long-term Prometheus storage."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listener", "remote_write_access", "outbound_network"]
  trust_notes: "Ingestion and query APIs accept high-volume metrics and can be abused for cost/DoS: authenticate remote-write paths, rate-limit tenants, and keep query endpoints private."
evidence:
  - id: "ev-001"
    claim: "Official VictoriaMetrics site/docs describe its Prometheus-compatible time-series database, single-server and clustered modes, and PromQL/MetricsQL querying."
    source_url: "https://docs.victoriametrics.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The VictoriaMetrics/VictoriaMetrics repository is the official source; component license terms vary by edition, so verify the LICENSE for the exact component you redistribute."
    source_url: "https://github.com/VictoriaMetrics/VictoriaMetrics"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official VictoriaMetrics/VictoriaMetrics release tag v1.158.0 confirms latest stable version 1.158.0."
    source_url: "https://github.com/VictoriaMetrics/VictoriaMetrics/releases/tag/v1.158.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.158.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official VictoriaMetrics/VictoriaMetrics releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/VictoriaMetrics/VictoriaMetrics/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:victoriametrics: pricing.tiers (source: https://victoriametrics.com/plans-features/).'
    source_url: https://victoriametrics.com/plans-features/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official Thanos site describes Thanos as a highly available Prometheus setup with long term storage capabilities."
    source_url: "https://thanos.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact per-component licensing (single-server vs cluster/enterprise) and current commercial pricing are not pinned here; check official LICENSE/pricing before redistribution or budgeting."
spec:
  data_model: "time-series metrics (labelled samples, counters/gauges/histograms)"
  query_languages: ["PromQL", "MetricsQL"]
  acid_support: false
  deployment_modes: ["self_hosted", "distributed", "managed"]
  indexing_engines: ["inverted index over time-series/labels"]
  replication_modes: ["cluster replication across vmstorage nodes"]
  wire_protocol: "HTTP (Prometheus remote-write, PromQL HTTP API)"
  extension_ecosystem: null
  backup_pitr: null
---

# VictoriaMetrics

## Overview
VictoriaMetrics is a time-series database built for Prometheus-scale metrics: it accepts remote-write (and other
ingestion protocols), stores labelled samples with high compression, and answers PromQL/MetricsQL queries over long
retentions — as a single-server binary for simplicity or a clustered deployment (vmselect/vmstorage/vminsert) for
HA/scale. It is a metrics backend, not a logs/traces/OLAP warehouse.

## When to use
- Prometheus metrics volume/retention costs are hurting and you want a drop-in remote-write/PromQL backend with better compression and retention scaling.

## When to avoid
- You need a general OLAP/log/trace warehouse or relational features; VictoriaMetrics is a metrics time-series database.

## Installation and setup
Run the single-server binary/image, then point Prometheus remote-write (or vmagent) at it:

```bash
docker run -d -p 8428:8428 victoriametrics/victoria-metrics -storageDataPath=/victoria-metrics-data -retentionPeriod=12m
curl -s http://localhost:8428/health
```

## Configuration and usage
Prometheus remote-write ships metrics to VictoriaMetrics; Grafana/PromQL query the same HTTP API:

```yaml
remote_write:
  - url: http://victoriametrics:8428/api/v1/write
# query: PromQL against http://victoriametrics:8428/select/0/prometheus
```

## Limitations and trade-offs
- Metrics-only scope: logs, traces, and relational/OLAP questions need Loki/Tempo/ClickHouse-class companions.
- Cluster edition/licensing and capacity planning (cardinality, retention, vmstorage sizing) are operational responsibilities to verify up front.

## Security and trust
- Restrict write/query endpoints by network and tenant auth; unauthenticated ingestion is an easy cost-amplification vector.
- Label cardinality from clients can blow up storage: enforce relabelling/drop policies at vmagent/Prometheus.

## Version notes
- VictoriaMetrics follows semver (frequent releases); the exact latest stable release is not pinned in this entry — check GitHub releases before pinning images.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official VictoriaMetrics site/docs describe its Prometheus-compatible time-series database, single-server and clustered modes, and PromQL/MetricsQL querying. | docs.victoriametrics.com | 2026-12-11 |
| `ev-002` | The VictoriaMetrics/VictoriaMetrics repository is the official source; component license terms vary by edition, so verify the LICENSE for the exact component you redistribute. | github.com | 2026-12-11 |

**Unknowns:** Exact per-component licensing (single-server vs cluster/enterprise) and current commercial pricing are not pinned here; check official LICENSE/pricing before redistribution or budgeting.
