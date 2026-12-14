---
schema_version: "2.0.0"
id: "tech:superlog"
record_revision: 2
kind: "cloud_service"
name: "Superlog"
aliases: []
summary: "Hosted log-anomaly investigator that scans telemetry in real time, deduplicates against already-tracked problems, and posts vetted production issues with root cause to Slack."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["managed-saas", "api-first", "observability", "debugging", "y-combinator"]
maintainer:
  name: "Superlog"
  type: "company"
  url: "https://superlog.sh"
links:
  official_site: "https://superlog.sh"
  documentation: "https://superlog.sh/docs"
  repository: null
  changelog: null
  pricing: "https://superlog.sh/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Paid plans priced by posted findings (only posted findings count) plus optional per-GB telemetry storage; no free plan tier is listed on the pricing page."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Pro"
      price_usd_month: 100
      summary: "$100/month, 1 seat, 50 findings/month included then $2.50 per extra finding, up to 50 GB telemetry/month, email support."
    - name: "Team"
      price_usd_month: 200
      summary: "$200/month, unlimited seats, 100 findings/month included then $2.50 per extra finding, up to 250 GB telemetry/month, email support."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing; unlimited seats, custom finding limits, telemetry past 250 GB/month, SSO/SAML, audit logs, invoice billing, support SLA."
platforms: ["cloud", "linux", "macos", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted service rolls continuously; no pinned service version is recorded here."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "Production issues hide in log volume with no alert watching the path, and you want investigated findings (impact, cause, evidence) in Slack."
      evidence_ids: ["ev-001"]
    - statement: "You already emit OpenTelemetry/Sentry/Datadog/Grafana/CloudWatch telemetry and want anomaly scanning layered on top without replacing tools."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You need Superlog to modify code directly — it reads selected repos read-only and never changes them, per the homepage."
      evidence_ids: ["ev-001"]
    - statement: "Telemetry/logs cannot leave your existing providers, or finding-volume pricing does not fit (Enterprise custom required past plan limits)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Continuous fingerprinting/anomaly investigation with dedupe against Linear/GitHub/Slack/alerts, traded against per-finding pricing and hosted telemetry retention."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:relvy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Superlog scans telemetry for log anomalies and posts vetted production issues to Slack, while Relvy investigates production incidents from alerts, logs, metrics and recent code changes."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["telemetry_ingest_credentials", "read_only_repository_access", "slack_app_access", "outbound_https"]
  trust_notes: "Superlog stores logs/traces/metrics for 30 days when sent to it (EU or US per pricing) and reads chosen GitHub repos read-only; scope repo/telemetry access per service, use SSO/audit logs on Enterprise, or keep telemetry in your providers and let Superlog read it there."
evidence:
  - id: "ev-001"
    claim: "Official Superlog site describes real-time log scanning that investigates anomalies, checks GitHub/Linear/Slack/alerts to skip tracked problems, and posts findings with impact, root cause, evidence, and suggested fixes to Slack."
    source_url: "https://superlog.sh"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Pro at $100/month (50 findings, 1 seat), Team at $200/month (100 findings, unlimited seats), Enterprise custom; extra findings $2.50 each and telemetry storage $0.04/GB standalone."
    source_url: "https://superlog.sh/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Superlog in the Spring 2026 batch (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/superlog"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:superlog: license.spdx (source: https://superlog.sh/pricing).'
    source_url: https://superlog.sh/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact ingest/API auth methods and fingerprinting SLAs were not pinned here; check official docs before wiring production telemetry."
  - "Hosted service license recorded as unknown per record policy; proprietary terms were not evaluated."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["telemetry ingest (OpenTelemetry)", "Slack delivery", "REST API"]
  auth_methods: ["api_key", "sso (Enterprise)"]
  regions_summary: "Telemetry storage offered in EU or US per pricing page; full region list was not pinned here."
  compliance_certifications: []
  sla_uptime: "Support SLA on Enterprise only (per homepage/pricing)."
  free_tier_limits: null
  data_portability: "Telemetry can stay in your existing providers (Superlog reads it there, excluded from plan GB limits); findings/investigations are hosted state with plan-dependent retention controls."
---

# Superlog

## Overview
Superlog scans log lines as they arrive (OpenTelemetry, or connected Sentry/Datadog/Grafana/AWS CloudWatch/Google Cloud), fingerprints errors and odd patterns — including paths no alert watches — and investigates what is new by reading the GitHub repositories you select and checking Linear, GitHub, Slack, and your alerts to skip problems already tracked. Each finding posted to Slack carries impact, likely root cause, evidence, and a suggested fix; Superlog never changes your code. It also scans code/telemetry for alerting weaknesses and missing logs/traces/metrics/tags. Telemetry sent to Superlog is stored 30 days (EU or US), or kept in your providers.

## When to use
- Production issues hide in log volume with no alert watching the path, and you want investigated findings (impact, cause, evidence) in Slack.
- You already emit OpenTelemetry/Sentry/Datadog/Grafana/CloudWatch telemetry and want anomaly scanning layered on top without replacing tools.

## When to avoid
- You need Superlog to modify code directly — it reads selected repos read-only and never changes them, per the homepage.
- Telemetry/logs cannot leave your existing providers, or finding-volume pricing does not fit (Enterprise custom required past plan limits).

## Installation and setup
Create an account, then connect your telemetry sources, selected GitHub repositories (read-only), and Slack; no local agent install is described on the homepage:

```bash
# Hosted service: sign up at https://superlog.sh, connect telemetry + repos + Slack, pick a findings channel.
```

## Configuration and usage
Send telemetry via OpenTelemetry or connect Sentry/Datadog/Grafana/CloudWatch/Google Cloud, choose repositories Superlog may read, and pick the Slack channel for findings. Only posted findings count toward your plan (extra findings $2.50 each on Pro/Team); storage of logs/traces/metrics in Superlog is included up to 50 GB/month (Pro) or 250 GB/month (Team), or keep telemetry in your own providers.

## Limitations and trade-offs
- Pricing is by posted findings with a 1-seat Pro plan; inviting teammates requires Team.
- Findings quality depends on repo/telemetry access granted; data-retention controls below 30 days are Team/Enterprise items per pricing comparison.

## Security and trust
- Superlog stores logs/traces/metrics for 30 days when sent to it (EU or US per pricing) and reads chosen GitHub repos read-only; scope repo/telemetry access per service, use SSO/audit logs on Enterprise, or keep telemetry in your providers and let Superlog read it there.
- Never grant write permissions: the homepage states Superlog reads repositories and never changes them.

## Version notes
- The hosted service is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Real-time log anomaly investigation; dedupe vs tracked issues; Slack findings | superlog.sh | 2026-12-12 |
| `ev-002` | Pro $100/month/50 findings, Team $200/month/100 findings, Enterprise custom; $2.50/extra finding | superlog.sh/pricing | 2026-12-12 |
| `ev-003` | YC Spring 2026 listing | ycombinator.com/companies/superlog | 2026-12-12 |

**Unknowns:** Exact ingest/API auth methods and fingerprinting SLAs were not pinned here; check official docs before wiring production telemetry. Hosted service license recorded as unknown per record policy.
