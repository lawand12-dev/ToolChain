---
schema_version: "2.0.0"
id: "tech:dynatrace"
record_revision: 3
kind: "cloud_service"
name: "Dynatrace"
aliases: []
summary: "Proprietary APM and observability platform covering infrastructure, application, log, RUM and synthetic monitoring with automated root-cause analysis under an annual platform commitment."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["managed-saas", "observability", "analytics", "api-first"]
maintainer:
  name: "Dynatrace"
  type: "company"
  url: "https://www.dynatrace.com"
links:
  official_site: "https://www.dynatrace.com"
  documentation: "https://docs.dynatrace.com"
  repository: null
  changelog: null
  pricing: "https://www.dynatrace.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Annual platform commitment (DPS) drawn down at rate-card prices; host tiers list Foundation $7/host/month, Infrastructure $29/host/month and Full-Stack $58 per 8 GiB host/month."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Foundation & Discovery"
      price_usd_month: 7
      summary: "$7/month per host ($0.01/host-hour); basic infrastructure monitoring and IT inventory."
    - name: "Infrastructure Monitoring"
      price_usd_month: 29
      summary: "$29/month per host ($0.04/host-hour); infrastructure observability plus 4.4M custom metric data points."
    - name: "Full-Stack Monitoring"
      price_usd_month: 58
      summary: "$58/month per 8 GiB host ($0.01/memory-GiB-hour); APM, automated root-cause analysis, Kubernetes monitoring and code profiling."
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform rolls continuously; service license recorded as unknown."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You need full-stack APM, infrastructure, log and RUM observability with automated root-cause analysis across hosts, containers and Kubernetes."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You prefer one annual platform commitment drawn down by consumption over separate per-capability contracts."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need an open-source or self-hosted observability backend, or only low-cost log/metric ingestion without APM host pricing."
      evidence_ids: ["ev-002", "ev-003"]
  tradeoffs:
    - statement: "Broad observability with included trace/log allowances, traded against annual-commitment budgeting and per-host/per-GiB rate-card consumption."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:splunk"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Dynatrace is an APM and observability platform with automated root-cause analysis, while Splunk is a data platform for searching and monitoring machine data at scale."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:datadog"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide APM and observability platforms; Dynatrace emphasizes automated root-cause analysis under annual platform commitments."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:grafana"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Dynatrace is a full commercial observability platform, while Grafana is an open-source visualization and monitoring stack you assemble."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["platform_token", "outbound_network", "agent_or_otlp_ingest"]
  trust_notes: "Scope platform tokens/OAuth clients per integration, use SSO and IP allowlists from the pricing-page enterprise controls, and review retention masking for log/trace data sent to the platform."
evidence:
  - id: "ev-001"
    claim: "Official Dynatrace site presents its APM and observability platform for application and infrastructure monitoring."
    source_url: "https://www.dynatrace.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing uses an annual platform commitment with rate cards: Foundation $7/host/month, Infrastructure $29/host/month, Full-Stack $58 per 8 GiB host/month, logs ingest $0.20/GiB."
    source_url: "https://www.dynatrace.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official documentation covers OneAgent and OpenTelemetry ingest, DQL queries, dashboards, alerting, platform tokens/OAuth clients and the API reference."
    source_url: "https://docs.dynatrace.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Dynatrace legal page links Dynatrace terms, policies, and trust documentation."
    source_url: "https://www.dynatrace.com/company/legal/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Discounted DPS commit prices by volume and full rate-card terms beyond host/log/traces rates shown were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "OpenTelemetry (OTLP)", "DQL"]
  auth_methods: ["platform_token", "oauth2", "sso"]
  regions_summary: null
  compliance_certifications: ["ISO 27001", "SOC 2 Type II", "FedRAMP Moderate", "HIPAA"]
  sla_uptime: null
  free_tier_limits: "15-day free trial per pricing page; no permanent free tier pinned here"
  data_portability: "Telemetry is ingested via OneAgent/OTLP and queried with DQL; dashboards, topology and Davis AI history are platform-specific state to re-create elsewhere"
---

# Dynatrace

## Overview
Dynatrace is a proprietary APM and observability platform: OneAgent or OpenTelemetry ingest feeds infrastructure, application tracing, logs, metrics, events, RUM and synthetic signals into one SaaS backend with automated root-cause analysis. Commercially it sells an annual Dynatrace Platform Subscription commitment drawn down at published rate-card prices, with unlimited seats per the pricing page.

## When to use
- You need full-stack APM, infrastructure, log and RUM observability with automated root-cause analysis across hosts, containers and Kubernetes.
- You prefer one annual platform commitment drawn down by consumption over separate per-capability contracts.

## When to avoid
- You need an open-source or self-hosted observability backend, or only low-cost log/metric ingestion without APM host pricing.

## Installation and setup
Start the free trial or sign an annual commitment, then deploy OneAgent (or send OpenTelemetry) from the tenant UI; agents report to the hosted platform over outbound HTTPS:

```bash
# Hosted service: create tenant at https://www.dynatrace.com/try-free/ then install OneAgent / configure OTLP per docs.dynatrace.com
```

## Configuration and usage
Ingest with OneAgent for supported stacks or OTLP for vendor-neutral telemetry, then query and alert with DQL/dashboards. Watch consumption in the platform's forecasting views, since logs/traces/events draw down the same commitment at rate-card prices (for example logs ingest and process at $0.20 per GiB).

## Limitations and trade-offs
- Host pricing scales per host or per 8 GiB host; container, log, trace and RUM consumption adds separate metered lines.
- Dashboards, notebooks, topology correlation and AI problem detection are Dynatrace-specific models, not portable to a self-hosted backend.

## Security and trust
- Scope platform tokens and OAuth clients narrowly; rotate them like production credentials.
- Use the SSO, granular access policies and IP allowlists listed on the pricing page, and configure masking/retention for sensitive log and trace payloads.

## Version notes
- The hosted platform is `unversioned` here; OneAgent and SaaS releases roll continuously and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site presents the APM/observability platform. | dynatrace.com | 2026-12-12 |
| `ev-002` | Annual commitment pricing; Foundation $7, Infrastructure $29, Full-Stack $58 per host tiers. | dynatrace.com/pricing | 2026-12-12 |
| `ev-003` | Docs cover OneAgent/OTLP ingest, DQL, alerting, tokens/OAuth and APIs. | docs.dynatrace.com | 2026-12-12 |

**Unknowns:** Discounted DPS commit prices by volume and full rate-card terms beyond host/log/traces rates shown were not pinned here.
