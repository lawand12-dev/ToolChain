---
schema_version: "2.0.0"
id: "tech:pagerduty"
record_revision: 2
kind: "cloud_service"
name: "PagerDuty"
aliases: []
summary: "Proprietary incident-management SaaS for on-call scheduling, escalation policies, incident response coordination, and alerting integrations, with per-user and platform-fee pricing."
primary_category: "infrastructure-ops"
subcategory: "incident-management"
tags: ["managed-saas", "incident-management", "free-tier", "api-first", "observability"]
maintainer:
  name: "PagerDuty"
  type: "company"
  url: "https://www.pagerduty.com"
links:
  official_site: "https://www.pagerduty.com"
  documentation: "https://docs.pagerduty.com/"
  repository: null
  changelog: null
  pricing: "https://www.pagerduty.com/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free plan for a single team (5 users); Professional listed at $21/user/month billed annually ($25 monthly); Reliability Platform bundles use annual platform fees."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "Single team: 5 users, 1 on-call schedule, 1 escalation policy (official pricing page accessed 2026-12-12)."
    - name: "Professional"
      price_usd_month: 21
      summary: "$21/user/month billed annually ($25 monthly); incident-management features beyond the Free plan."
platforms: ["browser", "ios", "android", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Proprietary hosted platform; service license recorded as unknown."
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
    - statement: "You need on-call schedules, escalation policies, and coordinated incident response across many alerting/integration sources."
      evidence_ids: ["ev-001", "ev-003"]
  avoid_when:
    - statement: "You only need uptime pings with notifications, or a lightweight Slack-native incident workflow for one small team."
      evidence_ids: ["ev-001", "ev-003"]
  tradeoffs:
    - statement: "Deep incident-management and integrations, traded against per-user pricing and annual platform bundles that are easy to mis-budget."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:incident-io"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: Both coordinate incident response and on-call; PagerDuty is the broad incumbent platform, incident.io is Slack-native incident management.
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "Scope API tokens per integration, audit who can acknowledge/escalate incidents, and review escalation policies like production runbooks."
evidence:
  - id: "ev-001"
    claim: "Official PagerDuty site presents its operations/reliability platform for incident management and on-call response."
    source_url: "https://www.pagerduty.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official PagerDuty pricing lists a Free plan (5 users, 1 schedule) and Professional at $21/user/month billed annually ($25 monthly)."
    source_url: "https://www.pagerduty.com/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official PagerDuty documentation covers configuring and operating incident management, developer resources, and the API reference."
    source_url: "https://docs.pagerduty.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pagerduty: license.spdx (source: https://www.pagerduty.com/pricing/).'
    source_url: https://www.pagerduty.com/pricing/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Full plan limits, add-on prices (for example AIOps), and seat inclusions in annual platform bundles were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_token"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Free: single team, 5 users, 1 on-call schedule, 1 escalation policy"
  data_portability: "Schedules, services, and escalation policies need re-creation elsewhere; incident history export depends on plan/API access"
---

# PagerDuty

## Overview
PagerDuty is a proprietary SaaS incident-management platform: services, on-call schedules, and escalation policies route alerts to responders, who acknowledge and coordinate incidents through the web/mobile UI and integrations. Pricing mixes a free single-team plan, per-user incident-management tiers, and annual Reliability Platform bundles.

## When to use
- You need on-call schedules, escalation policies, and coordinated incident response across many alerting/integration sources.

## When to avoid
- You only need uptime pings with notifications, or a lightweight Slack-native incident workflow for one small team.

## Installation and setup
Create a PagerDuty account/team, define services and escalation policies, connect alerting sources via integrations, and add responders to schedules. Alert sources typically POST events to the Events API:

```bash
curl -X POST "https://events.pagerduty.com/v2/enqueue" \
  -H "Content-Type: application/json" \
  -d '{"routing_key":"<integration-key>","event_action":"trigger","payload":{"summary":"API latency high","severity":"critical","source":"api"}}'
```

## Configuration and usage
Schedules rotate responders; escalation policies decide who gets paged when acknowledgements stall. Manage users, services, and policies in the UI or REST API, and keep integration keys in secret storage.

## Limitations and trade-offs
- Per-user pricing scales with headcount, including stakeholders who only view incidents.
- Annual platform bundles (Starter/Essential/Plus) use yearly platform fees instead of per-user prices, so compare like-for-like before budgeting.

## Security and trust
- Scope API tokens per integration and rotate them on ownership changes.
- Audit schedule/escalation changes like production runbooks: a broken policy pages nobody at 03:00.

## Version notes
- The hosted platform is `unversioned` here; pricing tiers captured on 2026-12-12 are the versioned fact in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site presents the operations/reliability platform for incident management. | pagerduty.com | 2026-12-12 |
| `ev-002` | Official pricing lists Free (5 users) and Professional $21/user/month billed annually. | pagerduty.com | 2026-12-12 |
| `ev-003` | Official docs cover incident management configuration/operation and the API reference. | docs.pagerduty.com | 2026-12-12 |

**Unknowns:** Full plan limits, add-on prices (for example AIOps), and seat inclusions in annual platform bundles were not pinned here.
