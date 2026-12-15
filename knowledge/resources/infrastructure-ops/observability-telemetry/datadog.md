---
schema_version: "2.0.0"
id: "tech:datadog"
record_revision: 3
kind: "cloud_service"
name: "Datadog"
aliases: []
summary: "Cloud observability platform unifying metrics, logs, APM traces, RUM, and security signals into dashboards, monitors, and notebooks via agents, APIs, and OTLP."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["managed-saas", "observability", "metrics", "analytics", "api-first"]
maintainer:
  name: "Datadog"
  type: "company"
  url: "https://www.datadoghq.com"
links:
  official_site: "https://www.datadoghq.com"
  documentation: "https://docs.datadoghq.com/"
  repository: null
  changelog: null
  pricing: "https://www.datadoghq.com/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Usage-based pricing by product module, hosts and ingestion; Infrastructure Monitoring Basic/Pro/Enterprise per-host prices verified on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002", "ev-003"]
  tiers:
    - name: "Basic"
      price_usd_month: null
      summary: "Priced per host per month; contact sales (no dollar amount shown for Basic on the pricing page)."
    - name: "Pro"
      price_usd_month: 15
      summary: "$15 per host per month billed annually ($18 on-demand)."
    - name: "Enterprise"
      price_usd_month: 23
      summary: "$23 per host per month billed annually ($27 on-demand)."
platforms: ["linux", "macos", "windows", "browser", "cloud"]
languages: ["Python", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform rolls continuously; the Datadog Agent and client libraries are open source, but the service license is recorded as unknown."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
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
    - statement: "You want one vendor for metrics, logs, APM, RUM, and security monitoring with managed alerting instead of running a telemetry stack."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require self-hosted/air-gapped telemetry storage, strict per-GB cost control, or licence policy forbids sending traces/logs to a US SaaS."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Breadth, integrations, and correlation across signals, traded against usage-based bills and proprietary dashboards/monitors."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Datadog ingests OTLP telemetry (agent or direct endpoint) alongside its native agent integrations."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:grafana"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Managed observability alternative to self-hosted Grafana stack: Datadog hosts storage, querying, and alerting."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:prometheus"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Prometheus is the open-source metrics system Datadog replaces as a managed observability alternative."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_key", "app_key", "outbound_network"]
  trust_notes: "Datadog app keys can modify monitors and dashboards: create scoped API/app keys per team, enforce SSO/MFA, and scrub sensitive log attributes before ingestion."
evidence:
  - id: "ev-001"
    claim: "Official Datadog site describes its observability platform; specific current module pricing is not pinned in this entry."
    source_url: "https://www.datadoghq.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Datadog documentation covers the Agent, metrics, logs, APM, RUM, dashboards, monitors, APIs, and OTLP ingestion."
    source_url: "https://docs.datadoghq.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Datadog pricing page lists Infrastructure Monitoring Basic, Pro and Enterprise host plans priced per host per month, plus per-product module pricing (accessed 2026-12-12)."
    source_url: "https://www.datadoghq.com/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Datadog pricing page lists per-host and per-product module pricing for the hosted observability platform sold under proprietary terms."
    source_url: "https://www.datadoghq.com/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current prices per host/ingested GB and module differ by contract; check official Datadog pricing before budgeting."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "CLI/agent", "OTLP ingestion"]
  auth_methods: ["api_key", "app_key", "oauth2", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "OTLP/OpenMetrics export works for raw signals; dashboards, monitors, SLOs, and notebooks need re-creation elsewhere"
---

# Datadog

## Overview
Datadog is a proprietary SaaS observability platform correlating infrastructure metrics, logs, APM traces, real-user monitoring, network, and security signals. Host agents and libraries ship telemetry to Datadog (natively or via OTLP), where dashboards, monitors, notebooks, and watchdogs operate on it. You buy breadth and managed scale; you do not operate the telemetry backend.

## When to use
- You want one vendor for metrics, logs, APM, RUM, and security monitoring with managed alerting instead of running a telemetry stack.

## When to avoid
- You require self-hosted/air-gapped telemetry storage, strict per-GB cost control, or licence policy forbids sending traces/logs to a US SaaS.

## Installation and setup
Install the Datadog Agent with your API key and site; the agent runs host/integration/DogStatsD checks and forwards logs/traces:

```bash
DD_API_KEY="<your-api-key>" DD_SITE="datadoghq.com" \
  bash -c "$(curl -L https://s3.amazonaws.com/dd-agent-install/agent/install_script.sh)"
datadog-agent status
```

## Configuration and usage
Keep secrets out of Git, define logs pipeline patterns, and manage monitors/dashboards via API/Terraform where possible:

```yaml
logs:
  - type: file
    path: "/var/log/app/*.log"
    service: my-app
    source: my-app
```

## Limitations and trade-offs
- Ingestion-based pricing can spike with verbose logs/traces; cardinality and sampling budgets need active governance.
- Proprietary query/dashboard models create migration cost versus open Prometheus/Grafana stacks.

## Security and trust
- Scrub PII/secrets before shipping logs, scope app keys by team, and audit monitor/dashboard changes.
- Review integrations' cloud permissions (especially read paths into production accounts).

## Version notes
- The hosted platform is `unversioned` here; agent/library releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Datadog site describes its observability platform; specific current module pricing is not pinned in this entry. | datadoghq.com | 2026-12-11 |
| `ev-002` | Official Datadog documentation covers the Agent, metrics, logs, APM, RUM, dashboards, monitors, APIs, and OTLP ingestion. | docs.datadoghq.com | 2026-12-11 |

**Unknowns:** Exact current prices per host/ingested GB and module differ by contract; check official Datadog pricing before budgeting.
