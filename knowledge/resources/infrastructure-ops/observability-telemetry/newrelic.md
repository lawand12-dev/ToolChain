---
schema_version: "2.0.0"
id: "tech:newrelic"
record_revision: 3
kind: "cloud_service"
name: "New Relic"
aliases: []
summary: "Cloud observability platform combining APM, infrastructure monitoring, logs, browser, and synthetic monitoring, queried with NRQL and NerdGraph APIs."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["managed-saas", "observability", "metrics", "analytics", "api-first"]
maintainer:
  name: "New Relic"
  type: "company"
  url: "https://newrelic.com"
links:
  official_site: "https://newrelic.com"
  documentation: "https://docs.newrelic.com/"
  repository: null
  changelog: null
  pricing: "https://newrelic.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Usage-based observability by data ingest and users; Free/Standard/Pro/Enterprise edition terms verified on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002", "ev-003"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0; 100 GB/month data ingest included, unlimited basic users, one free full platform user."
    - name: "Standard"
      price_usd_month: null
      summary: "Full platform users $10 for the first user and $99 per additional user per month (max 5); core users $49/user/month; ingest $0.40/GB beyond the free 100 GB."
    - name: "Pro"
      price_usd_month: null
      summary: "Full platform users $349/user/month on annual commitment ($418.80 month-to-month); core users $49/user/month; ingest $0.40/GB beyond the free 100 GB."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Contact sales for custom pricing; core users listed at $49/user/month, full platform users custom."
platforms: ["linux", "macos", "windows", "browser", "cloud"]
languages: ["Java", "Python", "Node.js"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform rolls continuously; individual agents/libraries are open source, but the service license is recorded as unknown."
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
    - statement: "You want managed APM plus infrastructure, browser, mobile, logs, and synthetics with one query language (NRQL) across signals."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You must self-host telemetry, need strict data-residency beyond New Relic regions, or cannot accept ingestion/user-based billing."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep auto-instrumentation and correlated signals without operating backends, traded against SaaS cost curves and NRQL/dashboard coupling."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "New Relic ingests OpenTelemetry/OTLP telemetry alongside its native agents and exporters."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:sentry"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Broader APM/infra observability alternative to Sentry's error-focused scope; Sentry remains lighter for exception-only workflows."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:datadog"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are hosted observability and APM platforms with different pricing, agent, and query models."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["license_key", "api_key", "outbound_network"]
  trust_notes: "License/API keys grant ingestion and admin API access: store them in secret managers, scope user/API keys per team, and scrub sensitive attributes from telemetry."
evidence:
  - id: "ev-001"
    claim: "Official New Relic site describes its observability platform; specific current pricing is not pinned in this entry."
    source_url: "https://newrelic.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official New Relic documentation covers APM agents, infrastructure monitoring, NRQL, NerdGraph, logs, browser, and synthetics."
    source_url: "https://docs.newrelic.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official New Relic pricing page lists Free, Standard, Pro and Enterprise editions with usage-based data ingest and per-user prices (accessed 2026-12-12)."
    source_url: "https://newrelic.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "The official New Relic pricing page lists editions and usage-based pricing for its observability platform."
    source_url: "https://newrelic.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current ingestion allowances and per-user prices change over time; check official New Relic pricing before budgeting."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "GraphQL (NerdGraph)", "OTLP ingestion", "agent auto-instrumentation"]
  auth_methods: ["license_key", "api_key", "user_key", "oauth2", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "OTLP export is possible for raw telemetry; NRQL saved queries, dashboards, and alerts need re-creation elsewhere"
---

# New Relic

## Overview
New Relic is a proprietary SaaS observability platform: language agents auto-instrument applications for APM traces/metrics/events, infrastructure and browser/mobile/synthetic components add surrounding signals, and everything is queried with NRQL or the NerdGraph GraphQL API. Dashboards and alerts operate over the unified dataset.

## When to use
- You want managed APM plus infrastructure, browser, mobile, logs, and synthetics with one query language (NRQL) across signals.

## When to avoid
- You must self-host telemetry, need strict data-residency beyond New Relic regions, or cannot accept ingestion/user-based billing.

## Installation and setup
The guided installer (`newrelic install`) detects your stack and installs the matching agent; supply credentials via environment/secret storage:

```bash
NEW_RELIC_LICENSE_KEY="<your-license-key>" newrelic install
```

## Configuration and usage
Query with NRQL per product; keep agents' transaction tracing and log forwarding sampled/scoped to control ingestion:

```sql
SELECT average(duration), count(*) FROM Transaction WHERE appName = 'my-app' SINCE 1 hour ago
```

```bash
curl -X GET "https://api.newrelic.com/graphql" \
  -H "API-Key: $NEW_RELIC_API_KEY" -H "Content-Type: application/json" \
  -d '{"query": "{ actor { accounts { id name } } }"}'
```

## Limitations and trade-offs
- Billing follows ingested GB and user counts; verbose tracing/logs need sampling and retention discipline.
- NRQL dashboards/alerts are New Relic-specific and expensive to recreate in an open stack.

## Security and trust
- Treat license and user API keys as production credentials; rotate them and scope NerdGraph access by team.
- Review agent configuration for attribute harvesting (SQL, request headers) that might capture sensitive data.

## Version notes
- The hosted platform is `unversioned` here; agents/libraries roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official New Relic site describes its observability platform; specific current pricing is not pinned in this entry. | newrelic.com | 2026-12-11 |
| `ev-002` | Official New Relic documentation covers APM agents, infrastructure monitoring, NRQL, NerdGraph, logs, browser, and synthetics. | docs.newrelic.com | 2026-12-11 |

**Unknowns:** Exact current ingestion allowances and per-user prices change over time; check official New Relic pricing before budgeting.
