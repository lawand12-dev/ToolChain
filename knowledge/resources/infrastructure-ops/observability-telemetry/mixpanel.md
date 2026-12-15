---
schema_version: "2.0.0"
id: "tech:mixpanel"
record_revision: 2
kind: "cloud_service"
name: "Mixpanel"
aliases: []
summary: "Product analytics SaaS tracking user events via SDKs/APIs to analyse funnels, retention, flows, cohorts, and experiments with Lexicon-governed event taxonomy and warehouse-connected analysis."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["managed-saas", "product-analytics", "analytics", "api-first", "free-tier"]
maintainer:
  name: "Mixpanel, Inc."
  type: "company"
  url: "https://mixpanel.com"
links:
  official_site: "https://mixpanel.com"
  documentation: "https://docs.mixpanel.com/"
  repository: null
  changelog: null
  pricing: "https://mixpanel.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Proprietary SaaS by plan and tracked event/user volume; current prices belong on official Mixpanel pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free forever; unlimited seats, up to 1M events/month, 10K session replays/month, up to 1k MEU/month for experiments, and up to 10 active feature flags.
    - name: Growth
      price_usd_month: 0
      summary: Starts at $0/month; event-based pricing with volume discounts. Includes unlimited seats, up to 20M events/month (first 1M free), 20K session replays/month included, and 5k MEU/month for experiments included.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; includes unlimited seats, up to 1T events/month, custom session replay and experiment/feature-flag volumes, and dedicated account support.
platforms: ["browser", "ios", "android", "cloud", "linux", "macos"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted analytics rolls continuously; Mixpanel SDKs/libraries release independently and are not pinned here."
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
    - statement: "You want event-based product analytics (funnels, retention, flows, cohorts, A/B tests) with Lexicon taxonomy governance across web/mobile/server sources."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You prefer autocapture-first retroactive analytics, need self-hosted product analytics, or only need lightweight pageview/privacy-first stats."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Mature event analytics UX and experimentation, traded against instrumentation/taxonomy discipline and volume-based pricing."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:amplitude"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Product-analytics alternative to Amplitude for teams comparing event taxonomy, funnel/retention analysis, experimentation, and pricing."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:heap"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Curated-instrumentation alternative to autocapture-first Heap when retroactive capture is less important than governed events."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:posthog"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are product analytics platforms; Mixpanel centers on event funnels and retention while PostHog adds session replay and feature flags."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["project_token", "api_secret", "outbound_network"]
  trust_notes: "Project tokens ship in clients while API secrets must stay server-side: segregate environments by project, scrub PII from super properties, and restrict Lexicon/org admin roles."
evidence:
  - id: "ev-001"
    claim: "Official Mixpanel site describes its product analytics platform; specific current pricing/plan limits are not pinned in this entry."
    source_url: "https://mixpanel.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Mixpanel documentation covers SDK event tracking, Lexicon taxonomy, funnels/retention/flows/cohorts, experimentation, identities, and data pipelines/exports."
    source_url: "https://docs.mixpanel.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "The official Mixpanel JavaScript client library repository provides the mixpanel object for sending events to Mixpanel projects."
    source_url: "https://github.com/mixpanel/mixpanel-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current pricing by events/users, retention, and plan-gated features are not pinned here; check official Mixpanel pricing/docs before budgeting."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["JavaScript/mobile/server SDKs", "HTTP tracking API", "warehouse/pipeline integrations"]
  auth_methods: ["project_token", "api_secret", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Mixpanel offers a free tier; exact current limits are not pinned here"
  data_portability: "Raw events export via APIs/pipelines; boards, cohorts, Lexicon config, and experiments need re-creation elsewhere"
---

# Mixpanel

## Overview
Mixpanel is a proprietary product-analytics SaaS: SDKs and HTTP APIs ingest user events/properties from web, mobile, and servers into Mixpanel, where teams explore funnels, retention, flows, and cohorts, govern the event taxonomy in Lexicon, and run experiments. It represents the classic curated-instrumentation model — define events deliberately, then analyse them deeply.

## When to use
- You want event-based product analytics (funnels, retention, flows, cohorts, A/B tests) with Lexicon taxonomy governance across web/mobile/server sources.

## When to avoid
- You prefer autocapture-first retroactive analytics, need self-hosted product analytics, or only need lightweight pageview/privacy-first stats.

## Installation and setup
Create a Mixpanel project (separate projects per environment where plans allow), install the SDK per official docs with your project token, and verify events via Live View/debug tools:

```bash
npm install mixpanel-browser # verify current package name/version in official docs
```

## Configuration and usage
Track stable, well-named events with plain properties, set distinct IDs consistently, and govern/hide junk events in Lexicon rather than in every query:

```javascript
import mixpanel from "mixpanel-browser";
mixpanel.init("<project-token>", {debug: true}); // verify init options in official docs
mixpanel.identify("<distinct-id>");
mixpanel.track("Signup Completed", {plan: "free"});
```

## Limitations and trade-offs
- Garbage taxonomy in, garbage funnels out: duplicate/renamed events and identity merges need ongoing Lexicon governance by a named owner.
- Event-volume pricing punishes verbose client tracking and autocapture-style noise; model events/user/month against plan limits first.

## Security and trust
- Keep API secrets/ingestion credentials server-side where required, scrub PII from properties/super-properties, and configure consent/deletion flows.
- Restrict org/project/Lexicon admin roles; anyone who can hide/merge events or edit cohorts can quietly rewrite reported product metrics.

## Version notes
- The hosted service is `unversioned` here and rolls continuously; Mixpanel SDKs release independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Mixpanel site describes its product analytics platform; specific current pricing/plan limits are not pinned in this entry. | mixpanel.com | 2026-12-11 |
| `ev-002` | Official Mixpanel documentation covers SDK event tracking, Lexicon taxonomy, funnels/retention/flows/cohorts, experimentation, identities, and data pipelines/exports. | docs.mixpanel.com | 2026-12-11 |

**Unknowns:** Exact current pricing by events/users, retention, and plan-gated features are not pinned here; check official Mixpanel pricing/docs before budgeting.
