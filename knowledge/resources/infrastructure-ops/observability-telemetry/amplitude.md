---
schema_version: "2.0.0"
id: "tech:amplitude"
record_revision: 3
kind: "cloud_service"
name: "Amplitude"
aliases: []
summary: "Product analytics and digital-analytics SaaS tracking user events through SDKs/APIs to analyse acquisition, activation, retention, funnels, experimentation, and session behaviour."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["managed-saas", "product-analytics", "analytics", "api-first", "free-tier"]
maintainer:
  name: "Amplitude, Inc."
  type: "company"
  url: "https://amplitude.com"
links:
  official_site: "https://amplitude.com"
  documentation: "https://amplitude.com/docs"
  repository: null
  changelog: null
  pricing: "https://amplitude.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium analytics priced by plan and event volume; Free/Plus/Growth/Enterprise plan pricing verified on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0; 2M events/month, no credit card required."
    - name: "Plus"
      price_usd_month: null
      summary: "Starts at $0 for the first 2M events/month; volume-priced beyond (e.g. $94/month estimated at 3M events/month on monthly payment)."
    - name: "Growth"
      price_usd_month: null
      summary: "Custom event-based pricing; contact sales."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom event-based pricing; contact sales."
platforms: ["browser", "ios", "android", "cloud", "linux", "macos"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted analytics rolls continuously; Amplitude SDKs/libraries release independently and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
    - statement: "You want curated event-based product analytics (funnels, retention, cohorts, experiments) across web/mobile with governed taxonomy and warehouse export."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You prefer autocapture-first retroactive analytics with minimal instrumentation, need self-hosted product analytics, or only lightweight pageview stats."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Governed event taxonomy and deep cohort/experiment analysis, traded against upfront instrumentation discipline and volume-based pricing."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:mixpanel"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Event-taxonomy product-analytics alternative to Mixpanel for teams comparing segmentation, cohorts, experimentation, and pricing models."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:heap"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Curated-instrumentation alternative to autocapture-first Heap when a governed event taxonomy matters more than retroactive capture."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:snowflake"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Amplitude streams or exports tracked events to warehouses such as Snowflake for downstream analysis."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_key", "project_secret_key", "outbound_network"]
  trust_notes: "Server API keys/secret keys can write/identify users and export data: keep secret keys server-side only, scrub PII from event properties, and govern taxonomy changes."
evidence:
  - id: "ev-001"
    claim: "Official Amplitude site describes its digital/product analytics platform; specific current pricing/plan limits are not pinned in this entry."
    source_url: "https://amplitude.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Amplitude documentation covers SDK event tracking, taxonomy/governance, funnels/retention/cohorts, experiments, audiences, and data export/warehouse integrations."
    source_url: "https://amplitude.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Amplitude pricing page lists commercial Amplitude plans priced by event volume."
    source_url: "https://amplitude.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current pricing by events/users, retention, and plan-gated features are not pinned here; check official Amplitude pricing/docs before budgeting."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["JavaScript/mobile/server SDKs", "HTTP API v2", "warehouse streaming/export"]
  auth_methods: ["api_key", "secret_key (server-side)", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Amplitude offers a free/Starter tier; exact current limits are not pinned here"
  data_portability: "Raw events stream/export to warehouses; charts, cohorts, experiments, and taxonomy governance need re-creation elsewhere"
---

# Amplitude

## Overview
Amplitude is a proprietary product/digital analytics SaaS: web, mobile, and server SDKs/APIs send curated user events and properties into Amplitude, where teams analyse acquisition, activation, retention, funnels, cohorts, and experiments (plus session replay/autocapture options on some plans). It sits at the governed-instrumentation end of product analytics — taxonomy first, analysis second.

## When to use
- You want curated event-based product analytics (funnels, retention, cohorts, experiments) across web/mobile with governed taxonomy and warehouse export.

## When to avoid
- You prefer autocapture-first retroactive analytics with minimal instrumentation, need self-hosted product analytics, or only lightweight pageview stats.

## Installation and setup
Create an Amplitude project, install the browser/mobile/server SDK per official docs with your API key, and verify events in the debugger before shipping analyses:

```bash
npm install @amplitude/analytics-browser # verify current package name/version in official docs
```

## Configuration and usage
Instrument meaningful product events with stable names/properties, identify users server- or client-side, and govern taxonomy centrally:

```javascript
import * as amplitude from "@amplitude/analytics-browser";
amplitude.init("<api-key>"); // verify init/current SDK surface in official docs
amplitude.track("Signup Completed", {plan: "free"});
amplitude.identify({userId: "<user-id>"});
```

## Limitations and trade-offs
- Value depends on instrumentation quality: inconsistent event names/properties or duplicate identities silently corrupt funnels and cohorts.
- Event/user-volume pricing punishes chatty autocapture and ungoverned properties; model volume against plan allowances before rollout.

## Security and trust
- Never ship secret/server keys to browsers; scrub PII from event properties/user IDs and honour consent/deletion requirements in SDK config.
- Govern who can edit taxonomy, cohorts, and experiments; an "experiment" with bad allocation is a production change to real users.

## Version notes
- The hosted service is `unversioned` here and rolls continuously; Amplitude SDKs release independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Amplitude site describes its digital/product analytics platform; specific current pricing/plan limits are not pinned in this entry. | amplitude.com | 2026-12-11 |
| `ev-002` | Official Amplitude documentation covers SDK event tracking, taxonomy/governance, funnels/retention/cohorts, experiments, audiences, and data export/warehouse integrations. | amplitude.com | 2026-12-11 |

**Unknowns:** Exact current pricing by events/users, retention, and plan-gated features are not pinned here; check official Amplitude pricing/docs before budgeting.
