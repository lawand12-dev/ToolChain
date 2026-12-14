---
schema_version: "2.0.0"
id: "tech:hyperdx"
record_revision: 1
kind: "cloud_service"
name: "HyperDX"
aliases: []
summary: "Open-core observability platform built on ClickHouse for searching logs, traces, and metrics with session replay and alerting, self-hostable or via HyperDX Cloud."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source", "self-hosted", "managed-saas", "observability", "analytics"]
maintainer:
  name: "HyperDX (ClickHouse)"
  type: "company"
  url: "https://www.hyperdx.io"
external_ids:
  github_repo: "hyperdxio/hyperdx"
links:
  official_site: "https://www.hyperdx.io"
  documentation: "https://www.hyperdx.io/docs"
  repository: "https://github.com/hyperdxio/hyperdx"
  changelog: "https://github.com/hyperdxio/hyperdx/releases"
  pricing: "https://www.hyperdx.io/pricing"
  security_advisories: "https://github.com/hyperdxio/hyperdx/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "MIT-licensed open-core self-hosting is free; HyperDX Cloud paid plans exist and current prices are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: '$0/mo: up to 3 GB/mo ingested, 3-day retention, up to 1 user; no credit card required; card notes a 14-day Starter trial is included'
    - name: Starter
      price_usd_month: 20
      summary: '$20/mo flat rate: includes 50 GB/mo, 30-day retention, unlimited users; $0.40 per additional GB and $0.40 per 100 metric DPM; 14-day trial, no payment info taken'
    - name: Enterprise
      price_usd_month: null
      summary: 'Custom pricing/contact sales: grows with business needs — custom contracts/retention, SAML SSO, volume discounts available; no fixed price on the card'
platforms: ["linux", "browser", "cloud"]
languages: ["TypeScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "HyperDX became the UI component of ClickHouse's ClickStack; the hyperdxio/hyperdx repository remains open source."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 2.45.0
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You want fast ClickHouse-backed log/trace search with session replay and OpenTelemetry ingestion, self-hosted or managed."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your standard is the Grafana/Prometheus ecosystem, or you cannot operate ClickHouse schema/retention for the self-hosted path."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Sub-second full-text log search and correlations on ClickHouse, traded against ClickHouse operations and a product transitioning into ClickStack."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:clickhouse"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "HyperDX stores and queries telemetry in ClickHouse tables it manages (logs, traces, metrics, sessions)."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "HyperDX ingests OpenTelemetry logs/traces/metrics via its OTel collector endpoints."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:grafana"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "ClickHouse-native observability UI alternative to assembling Grafana with Loki/Tempo/Prometheus backends."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["clickhouse_access", "outbound_network"]
  trust_notes: "Ingestion keys can flood ClickHouse storage: scope team/API keys, set retention/TTL deliberately, and keep the UI behind SSO on self-hosted installs."
evidence:
  - id: "ev-001"
    claim: "The hyperdxio/hyperdx repository describes HyperDX as open core under the MIT license, with a cloud-hosted version at hyperdx.io."
    source_url: "https://github.com/hyperdxio/hyperdx"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official HyperDX documentation covers deployment (cloud/self-hosted), OpenTelemetry ingestion, searching, dashboards, and alerts on ClickHouse."
    source_url: "https://www.hyperdx.io/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:hyperdx: pricing.tiers (source: https://www.hyperdx.io/pricing).'
    source_url: https://www.hyperdx.io/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:hyperdx: versions.latest_stable (source: https://github.com/hyperdxio/hyperdx/blob/main/CHANGELOG.md).'
    source_url: https://github.com/hyperdxio/hyperdx/blob/main/CHANGELOG.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact HyperDX Cloud plan prices and the final HyperDX-to-ClickStack product boundary are not pinned in this partially verified entry."
  - "Latest stable HyperDX release number is not pinned here; check hyperdxio/hyperdx releases before pinning."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "OTLP ingestion", "ClickHouse SQL (underlying store)"]
  auth_methods: ["api_key", "oauth2", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Telemetry lives in ClickHouse tables in documented schemas; dashboards/alerts and session data need re-creation elsewhere"
---

# HyperDX

## Overview
HyperDX is an open-core observability platform built on ClickHouse: OpenTelemetry logs, traces, and metrics are ingested into ClickHouse and searched from a UI emphasising fast full-text log search, trace-to-log correlation, dashboards, alerts, and session replay. It is MIT-licensed for self-hosting with a commercial cloud, and its UI became the ClickStack UI under ClickHouse.

## When to use
- You want fast ClickHouse-backed log/trace search with session replay and OpenTelemetry ingestion, self-hosted or managed.

## When to avoid
- Your standard is the Grafana/Prometheus ecosystem, or you cannot operate ClickHouse schema/retention for the self-hosted path.

## Installation and setup
Self-host with the official Docker Compose stack (which includes ClickHouse and the collector), or create a HyperDX Cloud account and copy its ingestion key:

```bash
git clone https://github.com/hyperdxio/hyperdx.git
cd hyperdx/docker && docker compose up -d
```

## Configuration and usage
Point OpenTelemetry exporters at HyperDX's OTLP endpoint with your ingestion key; search/alert from the UI or API:

```yaml
exporters:
  otlp/hyperdx:
    endpoint: https://in-otel.hyperdx.io
    headers:
      Authorization: <HYPERDX_API_KEY>
service:
  pipelines:
    traces: {receivers: [otlp], exporters: [otlp/hyperdx]}
```

## Limitations and trade-offs
- ClickHouse storage economics are excellent at scale but schema/TTL design is on you in self-hosted mode.
- The standalone HyperDX brand is transitioning into ClickStack; check current product direction before standardising.

## Security and trust
- Protect ingestion/API keys, scope teams to log namespaces, and scrub tokens/PII before export.
- Self-hosted UI must sit behind SSO/VPN; it exposes production telemetry search to anyone authenticated.

## Version notes
- HyperDX follows semver for the open-core stack; the exact latest stable release is not pinned in this entry — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The hyperdxio/hyperdx repository describes HyperDX as open core under the MIT license, with a cloud-hosted version at hyperdx.io. | github.com | 2026-12-11 |
| `ev-002` | Official HyperDX documentation covers deployment (cloud/self-hosted), OpenTelemetry ingestion, searching, dashboards, and alerts on ClickHouse. | hyperdx.io | 2026-12-11 |

**Unknowns:** Exact HyperDX Cloud plan prices and the final HyperDX-to-ClickStack product boundary are not pinned in this partially verified entry.
Latest stable HyperDX release number is not pinned here; check hyperdxio/hyperdx releases before pinning.
