---
schema_version: "2.0.0"
id: "tech:better-stack"
record_revision: 3
kind: "cloud_service"
name: "Better Stack"
aliases: ["BetterStack"]
summary: "Hosted observability suite combining logs, traces, metrics, error tracking, uptime monitoring, incident management and status pages, with a free personal tier and usage or bundle pricing."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["managed-saas", "observability", "incident-management", "error-tracking", "metrics", "free-tier"]
maintainer:
  name: "Better Stack"
  type: "company"
  url: "https://betterstack.com"
links:
  official_site: "https://betterstack.com"
  documentation: "https://betterstack.com/docs"
  repository: null
  changelog: null
  pricing: "https://betterstack.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free for personal projects ($0); observability is usage-priced per GB by region or via bundles (Nano Europe $25/month billed yearly), plus per-responder incident plans."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free observability for personal projects"
      price_usd_month: 0
      summary: "$0/month: 10 monitors and heartbeats, 1 status page, 100,000 exceptions/month, 3 GB logs and 3 GB traces retained 3 days, 30 GB metrics."
    - name: "Nano observability bundle (Europe, billed yearly)"
      price_usd_month: 25
      summary: "$25/month billed yearly ($30 monthly); 40 GB each of traces, logs and metrics with 30-day logs retention."
platforms: ["linux", "macos", "windows", "browser", "ios", "android", "cloud"]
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
    - statement: "You want logs, traces, metrics, errors, uptime checks and on-call/status pages in one hosted suite instead of stitching separate vendors."
      evidence_ids: ["ev-001", "ev-003"]
    - statement: "You need a free personal starting tier, then per-GB usage pricing or fixed bundles by data region."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require a fully self-hosted observability backend, or US-region bundle pricing well above the Europe rates without checking region tables."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Integrated telemetry plus incident workflow with Sentry-compatible error tracking, traded against region-dependent per-GB pricing and suite lock-in."
      evidence_ids: ["ev-002", "ev-003"]
relationships:
  - target_id: "tech:datadog"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Better Stack combines logs, traces, metrics, error tracking, uptime and incidents in one suite, while Datadog unifies metrics, logs, APM traces, RUM and security signals."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:grafana"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both cover logs, metrics, and traces; Better Stack bundles them with uptime and incident tooling in one hosted suite."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:sentry"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Better Stack includes error tracking in its observability suite, while Sentry specializes in application error monitoring."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network", "telemetry_ingest_credentials"]
  trust_notes: "Scope API/ingest tokens per team, anonymize PII before ingest (supported in-product), and note the pricing page states SOC 2 Type II, GDPR/DPA and AES-256 at rest with TLS in transit."
evidence:
  - id: "ev-001"
    claim: "Official Better Stack site presents an observability suite covering logs, traces, metrics, error tracking, uptime monitoring, incident management and status pages."
    source_url: "https://betterstack.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free observability at $0/month, Nano Europe bundle $25/month billed yearly, logs ingestion $0.15/GB in US and $0.10/GB in Europe, Responder $29/license/month billed yearly."
    source_url: "https://betterstack.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official documentation covers logs/tracing, metrics, error tracking, uptime and incident management, plus REST API, Terraform, Pulumi, CLI and MCP setup."
    source_url: "https://betterstack.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Better Stack Terms of Use govern use of the Better Stack observability service."
    source_url: "https://betterstack.com/terms"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Prior-research $6/month entry figure was not verified for observability live on 2026-12-12 (that price appears on the page for cloud servers); observability tiers above are the verified live figures."
  - "Full bundle, region and add-on price tables change over time; check the official pricing page before budgeting."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "Terraform provider", "Pulumi", "MCP server", "OpenTelemetry-compatible ingest"]
  auth_methods: ["api_token", "sso"]
  regions_summary: "Data regions include Europe, United States and Singapore with different per-GB prices (per pricing page)."
  compliance_certifications: ["SOC 2 Type II"]
  sla_uptime: null
  free_tier_limits: "$0/month for personal projects: 10 monitors/heartbeats, 1 status page, 100,000 exceptions/month, 3 GB logs retained 3 days, 30 GB metrics"
  data_portability: "Logs can be archived to S3 or hosted in your own bucket (paid add-on); monitors, incidents, dashboards and on-call state need re-creation elsewhere"
---

# Better Stack

## Overview
Better Stack is a proprietary hosted suite for observability and incident response: log management and distributed tracing, metrics, Sentry-compatible error tracking, uptime/transaction monitoring and heartbeats, on-call/incident management and status pages share one account and data model. It also sells cloud servers and managed databases on the same pricing page, but this record covers the observability suite.

## When to use
- You want logs, traces, metrics, errors, uptime checks and on-call/status pages in one hosted suite instead of stitching separate vendors.
- You need a free personal starting tier, then per-GB usage pricing or fixed bundles by data region.

## When to avoid
- You require a fully self-hosted observability backend, or US-region bundle pricing well above the Europe rates without checking region tables.

## Installation and setup
Create a free account, then create monitors/sources and send telemetry (logs/traces/metrics via collectors or APIs) to the hosted endpoints from your account settings:

```bash
# Hosted service: sign up at https://betterstack.com/users/sign-up, add a monitor/source, copy its ingest token into your collector/agent.
```

## Configuration and usage
Query logs/traces with SQL, PromQL or the drag-and-drop builder; turn logs into metrics, set anomaly/uptime alerts, and route them into built-in on-call schedules, Slack/Teams incident workflows and a status page. Automate resources with the REST API, Terraform/Pulumi providers or the MCP server described in the docs.

## Limitations and trade-offs
- Per-GB ingest/retention prices and bundle inclusions differ sharply by region (Europe cheapest; Singapore far higher), so pin region before comparing totals.
- Incident responder licenses ($29/license/month billed yearly) are separate from telemetry usage, so headcount and GB both drive cost.

## Security and trust
- Keep ingest/API tokens in secret storage and scope them per team/service; enable SSO/2FA where your plan allows.
- Anonymize PII at ingest and confirm data-region/residency terms; the pricing FAQ states SOC 2 Type II, GDPR/DPA coverage and encryption at rest/in transit.

## Version notes
- The hosted platform is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site presents the logs/traces/metrics/errors/uptime/incident suite. | betterstack.com | 2026-12-12 |
| `ev-002` | Free $0 tier; Nano Europe $25/month yearly; logs $0.15/GB US, $0.10/GB Europe; Responder $29/license/yearly. | betterstack.com/pricing | 2026-12-12 |
| `ev-003` | Docs cover telemetry products plus REST API, Terraform, Pulumi, CLI and MCP. | betterstack.com/docs | 2026-12-12 |

**Unknowns:** Prior-research $6/month entry figure was not verified for observability live on 2026-12-12 (that price appears on the page for cloud servers); observability tiers above are the verified live figures. Full bundle, region and add-on price tables change over time; check the official pricing page before budgeting.
