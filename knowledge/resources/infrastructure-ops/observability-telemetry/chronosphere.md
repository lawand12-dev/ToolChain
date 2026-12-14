---
schema_version: "2.0.0"
id: "tech:chronosphere"
record_revision: 1
kind: "cloud_service"
name: "Chronosphere"
aliases: []
summary: "Cloud-native observability platform unifying metrics, logs, and traces at scale with Kubernetes-aware dashboards, alerting, and cost controls, ingesting OpenTelemetry and Prometheus-compatible data."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["managed-saas", "observability", "metrics", "kubernetes", "api-first"]
maintainer:
  name: "Chronosphere"
  type: "company"
  url: "https://chronosphere.io"
links:
  official_site: "https://chronosphere.io"
  documentation: "https://docs.chronosphere.io"
  repository: null
  changelog: null
  pricing: "https://chronosphere.io/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary SaaS billed by ingested/hosted observability volume and related usage; current prices belong on official Chronosphere pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["browser", "cloud", "linux", "macos", "windows"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted observability platform rolls continuously; collectors/APIs release independently and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You run Kubernetes/cloud-native workloads at scale and want hosted metrics/logs/traces with dashboards, alerting, and cardinality/cost controls in one platform."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require a fully self-hosted observability backend on your own storage, or only minimal metrics from a stack you already operate (Prometheus/Grafana)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Managed multi-signal observability and scale/cost tooling, traded against SaaS ingestion pricing and re-creating dashboards/alerts if you leave."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Applications/Collectors send metrics, logs, and traces via OpenTelemetry/OTLP to Chronosphere ingestion endpoints."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:prometheus"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Hosted Prometheus-compatible metrics platform alternative to self-operating Prometheus at scale, while keeping PromQL-style querying/data paths."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "service_account_keys", "outbound_network"]
  trust_notes: "Ingestion keys write telemetry and API tokens can read/dashboards/alerts: scope keys per service/environment, scrub sensitive payloads at instrumentation, and audit alert/dashboard changes."
evidence:
  - id: "ev-001"
    claim: "Official Chronosphere site describes its cloud-native observability platform; specific current pricing/plan limits are not pinned in this entry."
    source_url: "https://chronosphere.io"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Chronosphere documentation covers metrics/logs/traces ingestion (including OpenTelemetry/Prometheus paths), dashboards, alerting, and Kubernetes observability."
    source_url: "https://docs.chronosphere.io"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:chronosphere: license.spdx (source: https://chronosphere.io/pricing).'
    source_url: https://chronosphere.io/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current pricing, ingestion allowances, retention, and regions are not pinned here; check official Chronosphere pricing/docs before budgeting or migrating dashboards/alerts."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "OpenTelemetry OTLP", "Prometheus remote-write/query APIs"]
  auth_methods: ["api_token", "oauth2", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Telemetry is queryable/exportable via OTLP/Prometheus-compatible APIs; dashboards, alert rules, monitors, and SLO definitions need re-creation elsewhere"
---

# Chronosphere

## Overview
Chronosphere is a proprietary hosted observability platform for cloud-native/Kubernetes workloads, unifying metrics, logs, and traces with dashboards, alerting, SLOs, and cardinality/cost controls. Applications and collectors ingest OpenTelemetry/Prometheus-compatible telemetry into Chronosphere instead of operating a Prometheus/Thanos/Loki/Tempo-scale stack yourself.

## When to use
- You run Kubernetes/cloud-native workloads at scale and want hosted metrics/logs/traces with dashboards, alerting, and cost controls in one platform.

## When to avoid
- You require a fully self-hosted observability backend on your own storage, or only minimal metrics from a stack you already operate (Prometheus/Grafana).

## Installation and setup
Create an organisation/token in Chronosphere, then point your OpenTelemetry Collector/services at the Chronosphere OTLP endpoint from official docs (endpoint and key are account-specific):

```bash
export CHRONOSPHERE_OTLP_ENDPOINT="<account-otlp-endpoint>" # from secret storage / official docs
otelcol --config collector.yaml
```

## Configuration and usage
A Collector exporter forwards all signals to Chronosphere with an API key header; keep payload scrubbing in processors before export:

```yaml
exporters:
  otlp/chronosphere:
    endpoint: "${env:CHRONOSPHERE_OTLP_ENDPOINT}"
    headers: {Authorization: "ApiKey ${env:CHRONOSPHERE_API_KEY}"} # verify header scheme in official docs
service: {pipelines: {traces: {receivers: [otlp], exporters: [otlp/chronosphere]}}}
```

## Limitations and trade-offs
- SaaS ingestion economics punish uncontrolled cardinality/labels: model custom metrics, log volume, and retention before rollout, not after the bill.
- Dashboards/alerts/SLOs are platform config; export paths help, but moving providers means re-creating monitors and notification wiring.

## Security and trust
- Telemetry often carries user/business data: scrub at instrumentation/processors, set retention deliberately, and scope ingestion keys per service.
- Treat tokens that can modify dashboards/alerts as production-change credentials and audit them separately from read-only keys.

## Version notes
- The hosted platform is `unversioned` here and rolls continuously; collector/API client releases roll independently and are not pinned.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Chronosphere site describes its cloud-native observability platform; specific current pricing/plan limits are not pinned in this entry. | chronosphere.io | 2026-12-11 |
| `ev-002` | Official Chronosphere documentation covers metrics/logs/traces ingestion (including OpenTelemetry/Prometheus paths), dashboards, alerting, and Kubernetes observability. | docs.chronosphere.io | 2026-12-11 |

**Unknowns:** Exact current pricing, ingestion allowances, retention, and regions are not pinned here; check official Chronosphere pricing/docs before budgeting or migrating dashboards/alerts.
