---
schema_version: "2.0.0"
id: "tech:seq"
record_revision: 2
kind: "developer_tool"
name: "Seq"
aliases: []
summary: "Self-hosted structured log server (Datalust) for real-time search and analysis of logs, traces, and metrics with a JSON event store, query language, dashboards, and alerting."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["self-hosted", "observability", "analytics"]
maintainer:
  name: "Datalust"
  type: "company"
  url: "https://datalust.com"
links:
  official_site: "https://datalust.com/seq"
  documentation: "https://docs.datalust.com/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Self-hosted commercial product; exact pricing/free-tier limits are not pinned here — check official Datalust pricing and licence agreement."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Individual
      price_usd_month: null
      summary: $0/year; one user, community support, 50 GB storage, and up to 100 million metric samples.
    - name: Team
      price_usd_month: null
      summary: $1,090/year; up to 10 users, priority email support, 100 GB storage, up to 1 billion metric samples, and 1 server install.
    - name: Standard
      price_usd_month: null
      summary: $2,990/year; unlimited users, priority email support, unlimited storage and metric samples, and up to 3 server installs.
    - name: Datacenter
      price_usd_month: null
      summary: $10,990/year; unlimited users, priority email support, unlimited storage and metric samples and server installs; includes clustering, auditing, SCIM, and assisted onboarding.
platforms: ["linux", "macos", "windows"]
software_status:
  state: "active"
  replaced_by: null
  note: "Proprietary self-hosted product by Datalust (Windows/Docker/Linux per docs); exact licence/SPDX terms are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2026.2"
  lts: null
  tracked_majors: [{"major": "2026", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You want a focused self-hosted structured-log server: ingest logs/traces/metrics, then search, pivot, dashboard, and alert in SeqQL without operating a full ELK/Graylog stack."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need an OSI open-source log platform you can audit/fork, or a fully managed SaaS log service with no self-hosting on Windows/Docker/Linux."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Polished single-purpose log UX (JSON event store, query language, signals/alerts), traded against proprietary licensing and operating your own Seq storage."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:graylog"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Self-hosted log-server alternative to Graylog for teams preferring Seq's structured-event store/SeqQL and single-server deployment over Graylog+OpenSearch."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:loki"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Structured-log alternative to Grafana Loki for teams wanting full-event search/pivots and built-in alerting rather than Loki's label-indexed model."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Seq ingests OpenTelemetry logs, traces, and metrics alongside other structured log sources."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["tls_certificates", "ingestion_credentials", "outbound_network", "storage_access"]
  trust_notes: "Seq concentrates application logs (often containing secrets/PII): serve over TLS, scope users/API keys, scrub secrets before ingestion, and protect storage, backups, and exports."
evidence:
  - id: "ev-001"
    claim: "Official Seq site describes Seq as self-hosted centralized structured logs with real-time search, traces, metrics, and alerts; exact pricing/licence terms are not pinned here."
    source_url: "https://datalust.com/seq"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Seq docs: a real-time search/analysis server for structured logs, traces, and metrics (JSON event store, query language), self-hosted on Windows or Docker/Linux, with HTTP/GELF/OpenTelemetry ingestion."
    source_url: "https://docs.datalust.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 2026.2 confirmed via Official Seq download page: 'Download 2026.2', installer Seq-2026.2.17886.msi, container datalust/seq:2026.2, 'Released 12/10/2026'. (accessed 2026-12-12)."
    source_url: https://datalust.com/download
    source_tier: tier1_official_primary
    version_scope: "2026.2"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: "Official pricing page states: Seq pricing: free Individual license permits one person (multi-user use requires a subscription); Seq is only available by subscription, Datacenter $10,990/year, per official pricing page. (accessed 2026-12-12)."
    source_url: https://datalust.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: "ev-005"
    claim: "Official Datalust site presents Seq as a self-hosted server for structured logs, traces, and metrics."
    source_url: "https://datalust.com/seq"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:seq: pricing.tiers (source: https://datalust.co/Pricing).'
    source_url: https://datalust.co/Pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact licence/SPDX, pricing/free-tier limits, latest stable release, and metastore/storage requirements per version are not pinned here; check official Datalust docs/pricing."
spec:
  interface: "daemon"
  install_methods: ["Docker image per official docs", "native installers (Windows/Linux) per official docs"]
  primary_workflows: ["ingest structured events via logging libraries, HTTP, GELF, or OpenTelemetry", "search, pivot, and dashboard events/traces/metrics in the Seq UI (SeqQL)", "alert to Slack/Teams/email/webhooks on saved signals", "manage retention, storage, and JSON archive/export of events"]
  config_files: ["Seq server configuration (storage paths, URLs/TLS) per official docs", "users/API keys and saved signals in the Seq UI/API"]
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# Seq

## Overview
Seq is Datalust's self-hosted, real-time search and analysis server for structured application logs, traces, and metrics. Events land in a JSON event store and are explored through a purpose-built UI/query language (filtering, pivoting, aggregation, saved signals) with dashboards and alerts to Slack/Teams/email/webhooks. It runs on Windows or under Docker/Linux on your own infrastructure, ingesting from logging libraries and protocols including Serilog, HTTP, GELF, syslog, and OpenTelemetry — a focused log server rather than a full metrics/traces platform.

## When to use
- You want a focused self-hosted structured-log server: ingest logs/traces/metrics, then search, pivot, dashboard, and alert in SeqQL without operating a full ELK/Graylog stack.

## When to avoid
- You need an OSI open-source log platform you can audit/fork, or a fully managed SaaS log service with no self-hosting on Windows/Docker/Linux.

## Installation and setup
Deploy Seq on your own infrastructure (Docker image or native Windows/Linux installer per official docs), configure storage/URLs, then point a logging library at its ingestion endpoint:

```bash
# Example shape only; verify image/installer steps in official Seq deployment docs
# docker run -d --name seq -p 5341:80 datalust/seq:latest # verify current image/ports in docs
curl http://localhost:5341 # example UI/ingestion-endpoint check; verify in docs
```

## Configuration and usage
Send structured events from the app (e.g. Serilog's Seq sink), keep properties structured instead of string-interpolating, and build saved signals for alerting:

```csharp
// Example shape only; verify sink package/endpoint in official Seq docs
Log.Logger = new LoggerConfiguration()
    .WriteTo.Seq("http://localhost:5341") // ingestion endpoint
    .CreateLogger();
```

## Limitations and trade-offs
- Proprietary licensing/pricing: the free/commercial boundary and licence terms must be checked per deployment size — there is no OSI-auditable core to fork.
- You operate it: storage sizing/retention, metastore (SQL Server/PostgreSQL per docs), TLS, upgrades, and backups are your responsibility, unlike a SaaS log service.

## Security and trust
- Logs concentrate secrets/PII: encrypt in transit (TLS) and at rest, scope UI users/API keys by role, and scrub secrets at ingestion before they enter the event store.
- Ingestion endpoints accept machine data from your fleet: restrict who/what can write, rate-limit sources, and audit Seq's own audit log for admin actions.

## Version notes
- Seq releases follow its own `YYYY.x` cadence (the site offered a 2026.2 download when observed); the exact latest stable for your deployment and upgrade path are not pinned — check official Datalust downloads/docs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Seq site describes Seq as self-hosted centralized structured logs with real-time search, traces, metrics, and alerts; exact pricing/licence terms are not pinned here. | datalust.com | 2026-12-11 |
| `ev-002` | Official Seq docs: a real-time search/analysis server for structured logs, traces, and metrics (JSON event store, query language), self-hosted on Windows or Docker/Linux, with HTTP/GELF/OpenTelemetry ingestion. | docs.datalust.com | 2026-12-11 |

**Unknowns:** Exact licence/SPDX, pricing/free-tier limits, latest stable release, and metastore/storage requirements per version are not pinned here; check official Datalust docs/pricing.
