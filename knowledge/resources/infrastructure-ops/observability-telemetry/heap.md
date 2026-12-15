---
schema_version: "2.0.0"
id: "tech:heap"
record_revision: 2
kind: "cloud_service"
name: "Heap"
aliases: []
summary: "Product analytics SaaS autocapturing web and app events so teams can build funnels, retention, and journeys from retroactively available interaction data without manual event instrumentation."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["managed-saas", "product-analytics", "analytics", "api-first", "free-tier"]
maintainer:
  name: "Heap"
  type: "company"
  url: "https://heap.io"
links:
  official_site: "https://heap.io"
  documentation: "https://help.heap.io/"
  repository: null
  changelog: null
  pricing: "https://heap.io/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Proprietary SaaS by plan/session volume with frontend autocapture pricing; current prices belong on official Heap pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free plan; up to 10k monthly sessions. Includes core analytics charts, unlimited enrichment sources, Guides integrations, 6 months data history, and SSO.
    - name: Growth
      price_usd_month: null
      summary: No fixed monthly price shown; sign up and install the free snippet to get an estimate. Unlimited users and reports, chart customization, CSV exports, 12 months data history, and email support.
    - name: Pro
      price_usd_month: null
      summary: Custom session pricing; contact sales. Includes Growth features plus account analytics, engagement matrix, report alerts, Session Replay as an add-on, and standard support.
    - name: Premier
      price_usd_month: null
      summary: Custom session pricing; contact sales. Includes Pro features plus data warehouse integration, behavioral targeting, unlimited projects, advanced user permissions, dedicated CSM, standard support, and region-specific storage.
platforms: ["browser", "ios", "android", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted analytics rolls continuously; SDKs release independently and are not pinned here."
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
    - statement: "You want product funnels/retention/journeys from web/app behaviour without instrumenting every event up front, using autocapture's retroactive data."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need precise curated event taxonomy as the source of truth, warehouse-native analysis only, or strict data-minimisation that autocapture conflicts with."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Autocaptured, retroactively queryable behaviour with fast setup, traded against session-based pricing, PII capture risk, and defining events after the fact."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:mixpanel"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Autocapture-first product-analytics alternative to Mixpanel for teams preferring retroactive event definition over upfront taxonomy instrumentation."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:posthog"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Hosted autocapture analytics alternative to self-hosted/open PostHog for teams that want a managed product-analytics service."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:amplitude"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Amplitude is another hosted product analytics platform competing with Heap's autocapture approach."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["heap_app_id", "api_key", "outbound_network"]
  trust_notes: "Autocapture can collect form/input and URL data: configure redaction/samplers deliberately, review privacy settings per property, and treat API keys as analytics-data credentials."
evidence:
  - id: "ev-001"
    claim: "Official Heap site describes autocapture product analytics; specific current pricing/plan limits are not pinned in this entry."
    source_url: "https://heap.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Heap help/docs cover autocapture, events/segments, funnels, retention, journeys, SDK installation, privacy/redaction, and data export basics."
    source_url: "https://help.heap.io/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Heap pricing page lists plans for its proprietary hosted autocapture product analytics platform."
    source_url: "https://heap.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:heap: pricing.tiers (source: https://www.heap.io/pricing).'
    source_url: https://www.heap.io/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current pricing by sessions/plan, retention, and export allowances are not pinned here; check official Heap pricing/docs before budgeting."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["JavaScript/mobile SDKs", "REST analytics/export APIs"]
  auth_methods: ["api_key", "oauth2", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Heap offers a free tier; exact current limits are not pinned here"
  data_portability: "Events are exportable via API/warehouse sync paths; segments, dashboards, and defined events need re-creation elsewhere"
---

# Heap

## Overview
Heap is a proprietary product-analytics SaaS built on autocapture: its web/mobile SDKs record clicks, taps, form interactions, and pageviews by default, letting teams define events/segments retroactively and analyse funnels, retention, and user journeys. The pitch is skipping upfront event taxonomy work — you instrument once (the SDK), then decide what counts as an event later.

## When to use
- You want product funnels/retention/journeys from web/app behaviour without instrumenting every event up front, using autocapture's retroactive data.

## When to avoid
- You need precise curated event taxonomy as the source of truth, warehouse-native analysis only, or strict data-minimisation that autocapture conflicts with.

## Installation and setup
Create a Heap project/env, install the web snippet or mobile SDK per official docs, restrict sensitive fields, then verify events arriving:

```html
<script> /* Heap web snippet with your app_id per official docs; configure privacy/redaction before shipping */ </script>
```

## Configuration and usage
Define events from captured elements (text/selector-based) and identity-merge users; keep PII out via redaction config, not hope:

```javascript
heap.identify("<user-id>"); // example; verify current SDK API in official docs/SDK version
heap.track("Signup Completed"); // explicit events still allowed alongside autocapture
```

## Limitations and trade-offs
- Autocapture volume and session pricing can surprise; high-traffic properties need sampling/plan modelling before rollout.
- Retroactive definitions are powerful but can produce inconsistent metrics if teams define "the same" event differently over time — governance still matters.

## Security and trust
- Configure input/PII redaction, URL scrubbing, and consent behaviour before enabling autocapture; default capture may include sensitive form data.
- Scope API keys per environment/tooling, honour deletion/export requests, and review data-sharing with warehouses/other processors.

## Version notes
- The hosted service is `unversioned` here and rolls continuously; Heap SDKs release independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Heap site describes autocapture product analytics; specific current pricing/plan limits are not pinned in this entry. | heap.io | 2026-12-11 |
| `ev-002` | Official Heap help/docs cover autocapture, events/segments, funnels, retention, journeys, SDK installation, privacy/redaction, and data export basics. | help.heap.io | 2026-12-11 |

**Unknowns:** Exact current pricing by sessions/plan, retention, and export allowances are not pinned here; check official Heap pricing/docs before budgeting.
