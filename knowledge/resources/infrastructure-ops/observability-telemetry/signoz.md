---
schema_version: "2.0.0"
id: "tech:signoz"
record_revision: 2
kind: "cloud_service"
name: "SigNoz"
aliases: []
summary: "OpenTelemetry-native observability platform unifying traces, metrics, and logs with ClickHouse storage, available as SaaS or self-hosted Docker/Kubernetes."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source", "self-hosted", "managed-saas", "observability", "metrics"]
maintainer:
  name: "SigNoz"
  type: "company"
  url: "https://signoz.io"
external_ids:
  github_repo: "SigNoz/signoz"
links:
  official_site: "https://signoz.io"
  documentation: "https://signoz.io/docs/"
  repository: "https://github.com/SigNoz/signoz"
  changelog: null
  pricing: "https://signoz.io/pricing/"
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "MIT-licensed core is free to self-host; SigNoz Cloud and Enterprise features are commercially priced — current cloud prices are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Community Edition
      price_usd_month: 0
      summary: '$0/mo self-hosted: install and manage yourself (MIT-licensed core free to self-host); comparison-table edition column, pricing card carries no price'
    - name: Teams
      price_usd_month: 49
      summary: '$49/month minimum incl. $49 of usage (was $199): then traces/logs $0.30/GB at 15d retention (rising with retention), metrics $0.10/mn samples; unlimited teammates/hosts'
    - name: Enterprise
      price_usd_month: 4000
      summary: 'Custom, starts at $4,000/month: SigNoz Cloud Dedicated (usage to $4,000 incl.), BYOC, or self-hosted w/ support; volume discounts, HIPAA/BAA, dedicated support, SLA'
platforms: ["linux", "cloud", "browser"]
languages: ["TypeScript", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Core (frontend/backend/query-service) is MIT; some enterprise features are separately licensed. Self-hosting runs the full stack including ClickHouse/Zookeeper."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.154.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2021-05-02"
fit:
  use_when:
    - statement: "You want a single OpenTelemetry-native home for traces, metrics, and logs without paying per-GB SaaS APM pricing, and can self-host."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You must avoid operating ClickHouse-backed infrastructure, or licence policy cannot accommodate mixed MIT/enterprise components."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Unified OTel signals on open-source storage, traded against self-hosting a sizeable stack (ClickHouse, Zookeeper, query-service)."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:prometheus"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "SigNoz can replace a Prometheus-plus-tracing patchwork with unified OTLP-native metrics, traces, and logs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:opentelemetry"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "SigNoz ingests OpenTelemetry signals natively via its OTLP endpoint/gateway."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:clickhouse"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "SigNoz's architecture is built on ClickHouse for storing telemetry in self-hosted deployments."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["otlp_ingest_network", "clickhouse_storage"]
  trust_notes: "SigNoz stores full telemetry including potentially sensitive attributes: restrict UI access with SSO/RBAC, scrub spans/logs at instrumentation, and protect the ClickHouse backend."
evidence:
  - id: "ev-001"
    claim: "The SigNoz/signoz repository publishes SigNoz core under the MIT license on GitHub."
    source_url: "https://github.com/SigNoz/signoz"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official SigNoz documentation covers OpenTelemetry ingestion, self-hosting, Kubernetes deployment, and querying traces/metrics/logs."
    source_url: "https://signoz.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official SigNoz/signoz release v0.154.0 confirms latest stable version 0.154.0 (accessed 2026-12-12)."
    source_url: "https://github.com/SigNoz/signoz/releases/tag/v0.154.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.154.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official SigNoz/signoz releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/SigNoz/signoz/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official SigNoz pricing page describes SigNoz Cloud and Enterprise pricing tiers."
    source_url: "https://signoz.io/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official SigNoz architecture documentation states SigNoz leverages OpenTelemetry and ClickHouse to deliver its observability platform."
    source_url: "https://signoz.io/docs/architecture/"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact current SigNoz Cloud pricing and which features are enterprise-only change over time; check official SigNoz pricing/docs."
  - "Latest stable SigNoz release number is not pinned in this partially verified entry."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["OTLP ingestion", "REST", "ClickHouse-backed query APIs"]
  auth_methods: ["email_password", "oauth2", "sso", "api_key"]
  regions_summary: "SigNoz Cloud regions per official docs, or your own Docker/Kubernetes hosts when self-hosted"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Telemetry is standard OTLP; dashboards/alert definitions export as JSON but ClickHouse retention needs re-platforming"
---

# SigNoz

## Overview
SigNoz is an OpenTelemetry-native observability platform storing traces, metrics, and logs in ClickHouse behind a query UI for filtering, aggregation, dashboards, and alerts. It ships as SigNoz Cloud (managed SaaS) or as a self-hosted Docker/Kubernetes stack (query-service, frontend, ClickHouse, Zookeeper). The core repositories are MIT-licensed, with some enterprise features sold separately.

## When to use
- You want a single OpenTelemetry-native home for traces, metrics, and logs without paying per-GB SaaS APM pricing, and can self-host.

## When to avoid
- You must avoid operating ClickHouse-backed infrastructure, or licence policy cannot accommodate mixed MIT/enterprise components.

## Installation and setup
The compose stack in `deploy/` brings up the full self-hosted platform; follow the official self-host docs for production sizing and persistence.

```bash
git clone -b main https://github.com/SigNoz/signoz.git
cd signoz/deploy && docker compose up -d
# Open http://localhost:3301 and send OpenTelemetry data to the OTLP endpoint
```

## Configuration and usage
SigNoz is OTel-first: point SDKs or an OpenTelemetry Collector exporter at its ingestion endpoint, then build dashboards/alerts in the UI:

```bash
export OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4317
export OTEL_EXPORTER_OTLP_PROTOCOL=grpc
export OTEL_SERVICE_NAME=my-service
# Instrument with your OpenTelemetry SDK/collector and query in the SigNoz UI
```

## Limitations and trade-offs
- Self-hosting means operating ClickHouse and Zookeeper with retention/scaling care — not a single binary.
- Mixed open-core licensing means feature availability depends on edition; verify before building workflows on enterprise-only features.

## Security and trust
- Harden the self-hosted stack (auth, TLS, network segmentation) and restrict who can query high-cardinality telemetry.
- Scrub PII/secrets from spans and logs at instrumentation; telemetry stores tend to accumulate sensitive attributes.

## Version notes
- SigNoz releases frequently; the exact latest stable release is not pinned in this partially verified entry — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The SigNoz/signoz repository publishes SigNoz core under the MIT license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official SigNoz documentation covers OpenTelemetry ingestion, self-hosting, Kubernetes deployment, and querying traces/metrics/logs. | signoz.io | 2026-12-11 |

**Unknowns:** Exact current SigNoz Cloud pricing and which features are enterprise-only change over time; check official SigNoz pricing/docs.
Latest stable SigNoz release number is not pinned in this partially verified entry.
