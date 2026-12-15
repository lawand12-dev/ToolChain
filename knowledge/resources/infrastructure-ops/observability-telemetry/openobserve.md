---
schema_version: "2.0.0"
id: "tech:openobserve"
record_revision: 2
kind: "developer_tool"
name: "OpenObserve"
aliases: []
summary: "Open-source observability platform ingesting logs, metrics, traces, and analytics events via OTLP/HTTP into a compact columnar store, self-hosted or via OpenObserve Cloud."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source", "self-hosted", "observability", "metrics", "analytics", "api-first"]
maintainer:
  name: "OpenObserve"
  type: "company"
  url: "https://openobserve.ai"
external_ids:
  github_repo: "openobserve/openobserve"
links:
  official_site: "https://openobserve.ai"
  documentation: "https://openobserve.ai/docs/"
  repository: "https://github.com/openobserve/openobserve"
  changelog: "https://github.com/openobserve/openobserve/releases"
  pricing: "https://openobserve.ai/pricing/"
  security_advisories: "https://github.com/openobserve/openobserve/security/advisories"
license:
  spdx: "AGPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "AGPL-3.0 open-source core free to self-host; OpenObserve Cloud/Enterprise editions are billed separately per official pricing and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Cloud Professional
      price_usd_month: null
      summary: 'Fully managed cloud, pay-as-you-go: $0.50/GB ingested (annual commitment; pay-as-you-go option $0.70/GB) plus $0.01/GB queried. Metrics retention: 15 months; non-metrics retention: 30 days.'
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing for custom scale and compliance; volume discounts and BYOB.
    - name: Open Source
      price_usd_month: 0
      summary: Self-hosted, full stack; free forever with no limits.
    - name: Self-Hosted Professional
      price_usd_month: 0
      summary: Own infrastructure with enterprise controls; free for up to 50 GB/day ingestion, with sales contact for higher volumes or additional support.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Open-source core plus Cloud/Enterprise editions; check the repository LICENSE and edition terms before redistribution or commercial self-hosting at scale."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.3.0-rc1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2023-02-17"
    - major: '1'
      status: current
      released_at: "2026-09-11"
fit:
  use_when:
    - statement: "You want a self-hosted (or cloud) logs/metrics/traces backend ingesting OTLP/HTTP data into compact storage, queried with SQL-style dashboards and alerts."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a vendor SaaS APM with managed agents/support only, or you cannot accept AGPL/enterprise edition terms for the component you deploy."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Single-system, storage-efficient observability you can self-host, traded against operating storage/retention yourself and edition-license boundaries."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Applications/Collectors send logs, metrics, and traces via OTLP (and HTTP/JSON APIs) to OpenObserve streams for SQL-style querying."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:signoz"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Self-hosted observability alternative to SigNoz for teams preferring OpenObserve's single-binary/storage and deployment model."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:loki"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "OpenObserve and Loki both serve log analytics deployments; OpenObserve unifies logs, metrics, and traces while Loki is the log component of the Grafana LGTM stack."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listener", "storage_access", "outbound_network"]
  trust_notes: "OpenObserve ingests telemetry that often contains sensitive payloads: authenticate ingestion/UI users, put TLS/private networking in front, scrub at instrumentation, and govern retention like logs."
evidence:
  - id: "ev-001"
    claim: "The openobserve/openobserve repository LICENSE is the GNU Affero General Public License v3 text for the open-source core; enterprise terms are separate."
    source_url: "https://github.com/openobserve/openobserve/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official OpenObserve documentation/pricing describes logs/metrics/traces ingestion, self-hosting, Cloud/Enterprise editions, and its AGPL-3.0 open-source core."
    source_url: "https://openobserve.ai/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official openobserve/openobserve release v1.3.0-rc1 confirms version 1.3.0-rc1 listed as latest_stable in this record."
    source_url: "https://github.com/openobserve/openobserve/releases/tag/v1.3.0-rc1"
    source_tier: "tier1_official_primary"
    version_scope: "1.3.0-rc1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official openobserve/openobserve releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/openobserve/openobserve/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:openobserve: pricing.tiers (source: https://openobserve.ai/pricing/).'
    source_url: https://openobserve.ai/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official OpenObserve documentation includes a migration path from Grafana LGTM, moving Loki workloads onto a single platform."
    source_url: "https://openobserve.ai/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact edition boundaries, Cloud/Enterprise pricing, and latest release are not pinned here; verify the repository LICENSE (AGPL-3.0 core) and official pricing before redistribution or budgeting."
spec:
  interface: "daemon"
  install_methods: ["Docker image", "Kubernetes/Helm", "OpenObserve Cloud (hosted)"]
  primary_workflows: ["ingest logs/metrics/traces via OTLP and HTTP APIs", "SQL-style querying over streams", "dashboards and alerts", "retention and organisation/user management"]
  config_files: ["ZO_* environment variables", "organization/stream configuration via UI/API"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# OpenObserve

## Overview
OpenObserve is an observability platform for logs, metrics, traces, and analytics events: collectors/applications send data via OTLP or HTTP/JSON APIs into streams stored in a compact columnar format, then engineers query with SQL-style syntax in dashboards and alerts. Deploy the open-source core yourself (single binary/Docker/Kubernetes) or use OpenObserve Cloud/Enterprise editions.

## When to use
- You want a self-hosted (or cloud) logs/metrics/traces backend ingesting OTLP/HTTP data into compact storage, queried with SQL-style dashboards and alerts.

## When to avoid
- You need a vendor SaaS APM with managed agents/support only, or you cannot accept AGPL/enterprise edition terms for the component you deploy.

## Installation and setup
Run the official Docker image with a persistent data directory (see docs for current image/env vars), then open the UI to create an organisation/user:

```bash
mkdir -p ./data
docker run -d --name openobserve -p 5080:5080 -v ./data:/data -e ZO_DATA_DIR=/data/openobserve openobserve/openobserve:latest
curl -s http://localhost:5080/health || true # verify health endpoint/port in official docs
```

## Configuration and usage
Point an OpenTelemetry Collector (or app SDKs) at OpenObserve's OTLP/API endpoints with an organisation stream key; scrub sensitive fields before export:

```yaml
exporters:
  otlp/openobserve:
    endpoint: openobserve.example.org:5080
    headers: {Authorization: "Basic <base64-org-stream-key>"} # verify current auth header in official docs
service: {pipelines: {logs: {receivers: [otlp], exporters: [otlp/openobserve]}}}
```

## Limitations and trade-offs
- Self-hosting means sizing storage, retention, and upgrades yourself; Cloud/Enterprise changes cost/trust and feature boundaries.
- SQL-style querying over unified streams is productive, but dashboards/alerts/retention policies are OpenObserve config to re-create if you migrate.

## Security and trust
- License boundary matters: the open-source core is AGPL-3.0 (see Sources) while Enterprise features are separately licensed — confirm which edition you run before redistribution.
- Telemetry payloads can carry user/business data: scrub at instrumentation, authenticate ingestion, and do not expose a default install publicly.

## Version notes
- OpenObserve follows semver for releases; the exact latest stable release is not pinned — check GitHub releases and official edition docs before pinning images.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The openobserve/openobserve repository LICENSE is the GNU Affero General Public License v3 text for the open-source core; enterprise terms are separate. | github.com | 2026-12-11 |
| `ev-002` | Official OpenObserve documentation/pricing describes logs/metrics/traces ingestion, self-hosting, Cloud/Enterprise editions, and its AGPL-3.0 open-source core. | openobserve.ai | 2026-12-11 |

**Unknowns:** Exact edition boundaries, Cloud/Enterprise pricing, and latest release are not pinned here; verify the repository LICENSE (AGPL-3.0 core) and official pricing before redistribution or budgeting.
