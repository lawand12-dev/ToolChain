---
schema_version: "2.0.0"
id: "tech:honeycomb"
record_revision: 3
kind: "cloud_service"
name: "Honeycomb"
aliases: []
summary: "Hosted observability SaaS for debugging production systems with high-cardinality traces, logs, and metrics/events queried interactively for performance, errors, and behaviour analysis."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["managed-saas", "observability", "debugging", "api-first"]
maintainer:
  name: "Honeycomb"
  type: "company"
  url: "https://www.honeycomb.io"
links:
  official_site: "https://www.honeycomb.io"
  documentation: "https://docs.honeycomb.io"
  repository: null
  changelog: null
  pricing: "https://www.honeycomb.io/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Usage-based observability by event volume; Free/Pro/Enterprise plan pricing verified on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002", "ev-003"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0; up to 20M events and 100M metrics data points per month."
    - name: "Pro"
      price_usd_month: 150
      summary: "Starting at $150/month ($150 per 50M events; up to 750M events/month)."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom plans; talk to sales."
platforms: ["browser", "cloud", "linux", "macos", "windows"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted observability platform rolls continuously; SDKs/collectors release independently and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "You debug distributed production behaviour and want hosted high-cardinality traces/logs/events with interactive querying, SLOs/alerting, and trace-to-log correlation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require a self-hosted observability backend, long-term cheap metric storage at Prometheus scale, or telemetry that cannot leave your VPC/accounts."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Powerful exploratory debugging over rich event data, traded against event-volume SaaS pricing and provider-specific queries/dashboards."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Honeycomb ingests OpenTelemetry traces/logs/metrics (OTLP/collector/SDKs), enriching events you query interactively in its UI/APIs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:jaeger"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Hosted tracing/observability alternative to self-operating Jaeger when you want managed querying, correlation, and alerting over the same trace data."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:datadog"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are hosted observability platforms; Honeycomb centers on querying high-cardinality events while Datadog covers a broader monitoring suite."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_key", "environment_keys", "outbound_network"]
  trust_notes: "API/environment keys write and can read telemetry that often contains sensitive payloads: keep keys secret/s scoped per environment, scrub fields at instrumentation, and govern retention deliberately."
evidence:
  - id: "ev-001"
    claim: "Official Honeycomb site describes its hosted observability/debugging platform; specific current pricing/plan limits are not pinned in this entry."
    source_url: "https://www.honeycomb.io"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Honeycomb documentation covers OpenTelemetry ingestion, queries, datasets/environments, SLOs/alerting, traces, and API/key management."
    source_url: "https://docs.honeycomb.io"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Honeycomb pricing page lists Free, Pro and Enterprise plans with event-volume allowances and a Pro starting price (accessed 2026-12-12)."
    source_url: "https://www.honeycomb.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Honeycomb pricing page describes plan tiers and event-volume allowances for its hosted observability platform."
    source_url: "https://www.honeycomb.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current event pricing, free-tier allowances, retention, and regions are not pinned here; check official Honeycomb pricing/docs before budgeting or sending sensitive telemetry."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["OpenTelemetry OTLP", "REST API", "events API/SDKs"]
  auth_methods: ["api_key", "oauth2"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Events/traces are exportable via API/OTLP pipelines; queries, boards, SLOs, and alerts need re-creation in another observability product"
---

# Honeycomb

## Overview
Honeycomb is a proprietary hosted observability platform built for debugging production systems: applications send rich traces, logs, metrics, and custom events (often via OpenTelemetry) into Honeycomb, where engineers slice high-cardinality data interactively — by user, request, feature flag, deployment, or error — and build SLOs/alerts from the same data.

## When to use
- You debug distributed production behaviour and want hosted high-cardinality traces/logs/events with interactive querying, SLOs/alerting, and trace-to-log correlation.

## When to avoid
- You require a self-hosted observability backend, long-term cheap metric storage at Prometheus scale, or telemetry that cannot leave your VPC/accounts.

## Installation and setup
Create an environment/API key in Honeycomb, then instrument with OpenTelemetry SDKs or a Collector exporter per official docs (keys stay in secret storage):

```bash
export HONEYCOMB_API_KEY="…" # from secret storage, never committed
otelcol --config collector.yaml
```

## Configuration and usage
Forward OTLP signals to Honeycomb with the environment API key header; scrub sensitive attributes in processors before export:

```yaml
exporters:
  otlp/honeycomb:
    endpoint: api.honeycomb.io:443
    headers: {x-honeycomb-team: "${env:HONEYCOMB_API_KEY}"}
service: {pipelines: {traces: {receivers: [otlp], exporters: [otlp/honeycomb]}}}
```

## Limitations and trade-offs
- Event-volume pricing rewards disciplined instrumentation: chatty logs/custom events and careless sampling choices dominate the bill.
- Honeycomb queries/boards/SLOs are not portable definitions elsewhere; moving means re-creating investigations, not just changing an endpoint.

## Security and trust
- Telemetry can contain PII/secrets in attributes and payloads: allowlist fields, scrub in the SDK/Collector, and set retention per environment.
- Scope keys by environment/service, rotate on staff/tooling changes, and restrict who can manage triggers/alert destinations.

## Version notes
- The hosted platform is `unversioned` here and rolls continuously; SDK/collector releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Honeycomb site describes its hosted observability/debugging platform; specific current pricing/plan limits are not pinned in this entry. | honeycomb.io | 2026-12-11 |
| `ev-002` | Official Honeycomb documentation covers OpenTelemetry ingestion, queries, datasets/environments, SLOs/alerting, traces, and API/key management. | docs.honeycomb.io | 2026-12-11 |

**Unknowns:** Exact current event pricing, free-tier allowances, retention, and regions are not pinned here; check official Honeycomb pricing/docs before sending sensitive telemetry.
