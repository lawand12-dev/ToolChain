---
schema_version: "2.0.0"
id: tech:glitchtip
record_revision: 3
kind: cloud_service
name: GlitchTip
aliases: []
summary: "Open-source error tracking compatible with Sentry client SDKs, offered hosted or self-hosted, collecting exceptions, performance transactions, logs, and uptime events."
primary_category: infrastructure-ops
subcategory: observability-telemetry
tags: [open-source, self-hosted, managed-saas, error-tracking, observability, api-first, free-tier]
maintainer:
  name: Burke Software and Consulting
  type: company
  url: https://burkesoftware.com
external_ids: {}
links:
  official_site: https://glitchtip.com
  documentation: https://glitchtip.com/documentation
  repository: https://gitlab.com/glitchtip/glitchtip
  changelog: null
  pricing: https://glitchtip.com/pricing
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "Per-event hosted pricing: free Hobby & Trial up to 1,000 events/mo, then Small $15/mo, Medium $50/mo, and Large $250/mo; self-hosting is free."
  status: verified
  evidence_ids: ["ev-003"]
  tiers:
  - name: Hobby & Trial
    price_usd_month: 0
    summary: "Up to 1,000 events/mo, error tracking, 30 days of event retention"
  - name: Small
    price_usd_month: 15
    summary: "Up to 100k events/mo, 90 days retention, unlimited projects and team members"
  - name: Medium
    price_usd_month: 50
    summary: "Up to 500k events/mo, priority email and live chat support"
  - name: Large
    price_usd_month: 250
    summary: "Up to 3 million events/mo, development support and prioritisation, BAA available"
platforms: [cloud, linux, macos, windows, browser]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Hosted at app.glitchtip.com (US and EU/Germany hosting) or self-hosted on your own server per the official documentation."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
  - statement: An app already sending errors via Sentry client SDKs wants a simpler, cheaper error-tracking backend, hosted or self-hosted.
    evidence_ids: ["ev-002"]
  - statement: You want per-event pricing with a free tier and optional on-demand overage capped by a monthly spend limit.
    evidence_ids: ["ev-003"]
  avoid_when:
  - statement: You depend on Sentry's full proprietary feature set beyond SDK-compatible error ingestion and triage.
    evidence_ids: ["ev-002"]
  - statement: You need a specific self-hosted release pinned; hosted rollouts are unversioned and self-host upgrades were not pinned here.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Sentry-SDK-compatible ingestion with hosted or MIT self-hosted deployment, at the cost of a narrower feature surface than the full Sentry platform.
    evidence_ids: ["ev-001", "ev-002"]
relationships:
- target_id: tech:sentry
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both collect application errors from client SDKs; GlitchTip accepts Sentry SDKs with simpler hosted per-event pricing or MIT self-hosting, Sentry is the full platform.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:datadog"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both monitor application errors and performance, with GlitchTip offering open-source Sentry-compatible error tracking and Datadog offering a commercial observability platform."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "tech:newrelic"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are application observability platforms, with GlitchTip focused on open-source error tracking and New Relic providing full-stack telemetry."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [sentry_dsn, outbound_https, self_host_server_access]
  trust_notes: "Error events can contain sensitive payloads and stack data: scrub PII in Sentry SDKs before sending, scope DSNs/projects per application, and protect self-hosted servers like any production service."
evidence:
- id: ev-001
  claim: GlitchTip source LICENSE (GitLab glitchtip/glitchtip, master) is the MIT License, Copyright David Burke.
  source_url: https://gitlab.com/glitchtip/glitchtip/-/raw/master/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-002
  claim: Official GlitchTip site describes open-source error tracking compatible with Sentry client SDKs, runnable on your own server or hosted by GlitchTip.
  source_url: https://glitchtip.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-003
  claim: Official pricing page lists Hobby & Trial free (1,000 events/mo), Small $15/mo, Medium $50/mo, and Large $250/mo per-event hosted plans.
  source_url: https://glitchtip.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- The GitHub name GlitchTip/glitchtip resolves to the organisation-profile repository; the product source and its MIT LICENSE live on GitLab, so the repository link points there.
- Annual-billing discount amounts and exact self-hosted release versioning were not pinned here.
spec:
  service_model: saas_api
  self_hostable: true
  api_styles: [rest_http, sdk, sentry_client_sdks]
  auth_methods: [sentry_dsn, api_key]
  regions_summary: "US hosting plus EU hosting in Germany on all plans"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Hobby & Trial free forever: up to 1,000 events/mo with 30 days of event retention"
  data_portability: "Sentry-compatible ingestion; event export path was not pinned here"
---

# GlitchTip

## Overview
GlitchTip is an open-source error tracking service compatible with Sentry's open-source client SDKs. Applications report exceptions, log messages, performance transactions, uptime checks, and related events to one place for triage and alerts. You can use the hosted service (US or EU/Germany) on per-event pricing or run the MIT-licensed server on your own infrastructure.

## When to use
- An app already sending errors via Sentry client SDKs wants a simpler, cheaper error-tracking backend, hosted or self-hosted.
- You want per-event pricing with a free tier and optional on-demand overage capped by a monthly spend limit.

## When to avoid
- You depend on Sentry's full proprietary feature set beyond SDK-compatible error ingestion and triage.
- You need a specific self-hosted release pinned; hosted rollouts are unversioned and self-host upgrades were not pinned here.

## Installation and setup
Hosted: register at app.glitchtip.com and point your existing Sentry SDKs at GlitchTip. Self-hosted: follow the official install documentation to run GlitchTip on your own server:

```bash
# Hosted: create an account at app.glitchtip.com, then configure your Sentry SDK DSN to GlitchTip
# Self-hosted: follow https://glitchtip.com/documentation/install
```

## Configuration and usage
Point a Sentry SDK DSN at your GlitchTip organisation/project and events flow into the same triage flow:

```text
SENTRY_DSN is set to your GlitchTip DSN in the environment; errors, performance, and uptime events appear in GlitchTip
```

## Limitations and trade-offs
- Sentry-SDK-compatible ingestion with hosted or MIT self-hosted deployment, at the cost of a narrower feature surface than the full Sentry platform.
- Per-event billing rewards event discipline; noisy clients can hit throttling before hitting a hard failure.

## Security and trust
- Error events can contain sensitive payloads and stack data: scrub PII in Sentry SDKs before sending and scope DSNs/projects per application.
- Treat a self-hosted GlitchTip server as production infrastructure: patch releases, back up its database, and restrict access to the ingestion and admin surfaces.

## Version notes
- The hosted service is `unversioned` here; self-hosted releases roll separately, so pin and test upgrades from the official documentation before deploying.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GlitchTip source LICENSE (GitLab glitchtip/glitchtip, master) is the MIT License, Copyright David Burke. | https://gitlab.com/glitchtip/glitchtip/-/raw/master/LICENSE | 2026-12-12 |
| `ev-002` | Official GlitchTip site describes open-source error tracking compatible with Sentry client SDKs, runnable on your own server or hosted by GlitchTip. | https://glitchtip.com | 2026-12-12 |
| `ev-003` | Official pricing page lists Hobby & Trial free (1,000 events/mo), Small $15/mo, Medium $50/mo, and Large $250/mo per-event hosted plans. | https://glitchtip.com/pricing | 2026-12-12 |

**Unknowns:** The GitHub name GlitchTip/glitchtip resolves to the organisation-profile repository; the product source and its MIT LICENSE live on GitLab, so the repository link points there. Annual-billing discount amounts and exact self-hosted release versioning were not pinned here.
