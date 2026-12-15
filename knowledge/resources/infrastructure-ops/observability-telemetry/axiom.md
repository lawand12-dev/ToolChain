---
schema_version: "2.0.0"
id: "tech:axiom"
record_revision: 2
kind: "cloud_service"
name: "Axiom"
aliases: ["Axiom.co"]
summary: "Cloud-native observability data platform ingesting logs, traces, and metrics over APIs and OTLP into datasets queryable with APL across serverless workloads."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["managed-saas", "observability", "analytics", "api-first"]
maintainer:
  name: "Axiom"
  type: "company"
  url: "https://axiom.co"
links:
  official_site: "https://axiom.co"
  documentation: "https://axiom.co/docs"
  repository: "https://github.com/axiomhq/axiom-js"
  changelog: null
  pricing: "https://axiom.co/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary SaaS billed by ingested data volume and retention; current prices belong on official Axiom pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Personal
      price_usd_month: 0
      summary: Free per month, permanent; 500 GB/mo data loading compute, 10 GB-hours query compute, 25 GB storage, and 30-day retention.
    - name: Axiom Cloud
      price_usd_month: 25
      summary: $25/month platform fee plus usage, with no minimum commitment; includes 1 TB data loading compute, 100 GB-hours query compute, and 100 GB storage, with configurable retention.
platforms: ["browser", "cloud", "linux", "macos", "windows"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform rolls continuously; client libraries/CLI release independently and are not pinned in this entry."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You want serverless-friendly log/trace/metric ingestion with a query language (APL) and managed retention instead of running a telemetry backend."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require self-hosted/air-gapped telemetry storage, or strict per-GB cost/latency control via your own Prometheus/Loki/Tempo stack."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Zero-ops ingestion and APL search across signals, traded against SaaS custody of telemetry and volume-based bills."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Axiom ingests OpenTelemetry logs, traces, and metrics via OTLP endpoints/collector exporters alongside native APIs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:datadog"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Data-platform alternative to Datadog focused on ingested datasets and APL querying rather than per-host/module packaging."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:splunk"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Axiom and Splunk both support ingesting and querying machine data; Axiom centers on datasets and APL queries."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "Axiom tokens can ingest and query production telemetry: mint scoped tokens per service/environment, scrub sensitive fields before shipping, and audit dataset access."
evidence:
  - id: "ev-001"
    claim: "Official Axiom site describes its observability data platform; specific current pricing is not pinned in this entry."
    source_url: "https://axiom.co"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Axiom documentation covers datasets, ingestion APIs, OTLP, APL queries, dashboards, and retention."
    source_url: "https://axiom.co/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official axiom-js repository describes the official Axiom API bindings for ingesting and querying data."
    source_url: "https://github.com/axiomhq/axiom-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current per-GB prices, retention defaults, and region endpoints change over time; check official Axiom pricing/docs before budgeting."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST ingestion/query APIs", "OTLP ingestion", "CLI"]
  auth_methods: ["api_token", "oauth2"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "OTLP/raw event export works for source signals; datasets schemas, APL queries, and dashboards need re-creation elsewhere"
---

# Axiom

## Overview
Axiom is a proprietary SaaS observability data platform: logs, traces, and metrics are ingested into datasets via REST APIs, client libraries, or OTLP, then queried across signals with Axiom's APL (Axiom Processing Language) and visualized in dashboards/monitors. It targets serverless/edge-shaped workloads where running your own telemetry backend is the cost to avoid.

## When to use
- You want serverless-friendly log/trace/metric ingestion with a query language (APL) and managed retention instead of running a telemetry stack.

## When to avoid
- You require self-hosted/air-gapped telemetry storage, or strict per-GB cost/latency control via your own Prometheus/Loki/Tempo stack.

## Installation and setup
Create a dataset and an ingestion token in Axiom, keep the token in your secret manager, then verify reachability:

```bash
export AXIOM_TOKEN="xaat-..."
curl -s https://api.axiom.co/v1/datasets -H "Authorization: Bearer $AXIOM_TOKEN" | head -c 200
```

## Configuration and usage
Ship events to a dataset over the ingest API (or exporters/collectors for OTLP streams); model fields at ingest time:

```bash
curl -X POST "https://api.axiom.co/v1/datasets/app-logs/ingest" \
  -H "Authorization: Bearer $AXIOM_TOKEN" -H "Content-Type: application/json" \
  -d '[{"_time":"2026-12-11T00:00:00Z","level":"info","msg":"deploy ok"}]'
```

## Limitations and trade-offs
- Ingestion-volume pricing rewards disciplined sampling/redaction; verbose debug logs become a direct bill.
- APL and dataset schemas are vendor-specific: portability covers raw signals, not your saved queries/dashboards.

## Security and trust
- Telemetry leaving your boundary needs field-level scrubbing (tokens, emails, payloads) before ingestion.
- Scope tokens per service/environment and review who can query datasets containing production payloads.

## Version notes
- The hosted platform is `unversioned` here and rolls continuously; client libraries and CLI releases are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Axiom site describes its observability data platform; specific current pricing is not pinned in this entry. | axiom.co | 2026-12-11 |
| `ev-002` | Official Axiom documentation covers datasets, ingestion APIs, OTLP, APL queries, dashboards, and retention. | axiom.co | 2026-12-11 |

**Unknowns:** Exact current per-GB prices, retention defaults, and region endpoints change over time; check official Axiom pricing/docs before budgeting.
