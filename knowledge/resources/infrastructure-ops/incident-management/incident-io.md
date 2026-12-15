---
schema_version: "2.0.0"
id: "tech:incident-io"
record_revision: 3
kind: "cloud_service"
name: "incident.io"
aliases: []
summary: "Slack- and Microsoft Teams-native incident-management SaaS covering incident response, on-call scheduling, alerting workflows, and status pages, with a free Basic plan."
primary_category: "infrastructure-ops"
subcategory: "incident-management"
tags: ["managed-saas", "incident-management", "free-tier", "api-first"]
maintainer:
  name: "incident.io"
  type: "company"
  url: "https://incident.io"
links:
  official_site: "https://incident.io"
  documentation: "https://docs.incident.io/"
  repository: null
  changelog: null
  pricing: "https://incident.io/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Basic is free forever; Team listed at $15/user/month billed annually ($19 monthly), Pro at $25/user/month; on-call adds $10/user/month on Team."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Basic"
      price_usd_month: 0
      summary: "Free forever: Slack/Teams-native incident response, single-team on-call, status page (official pricing page)."
    - name: "Team"
      price_usd_month: 15
      summary: "$15/user/month billed annually ($19 monthly): multi-team on-call and alerting, workflows."
    - name: "Pro"
      price_usd_month: 25
      summary: "$25/user/month: everything in Team plus advanced insights, custom dashboards, custom post-incident process."
platforms: ["browser", "ios", "android", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Proprietary hosted platform; service license recorded as unknown."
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
    - statement: "Your incidents already coordinate in Slack or Microsoft Teams and you want native incident/on-call workflows there."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need deep integrations outside chat-centric workflows, or only external uptime monitoring without incident coordination."
      evidence_ids: ["ev-001", "ev-003"]
  tradeoffs:
    - statement: "Chat-native incident flow and simpler per-user pricing, traded against a proprietary SaaS workflow model."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:pagerduty"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: Both coordinate incident response and on-call; incident.io is Slack-native, PagerDuty is the broad incumbent platform.
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:datadog"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both coordinate incident response; incident.io is a dedicated response tool while Datadog bundles incident workflows in its observability suite."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:grafana"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Grafana incident tooling is part of an observability platform, while incident.io focuses on Slack-native incident response."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "Scope API/webhook credentials per integration, review who can declare/escalate incidents, and keep post-incident data access aligned with your retention policy."
evidence:
  - id: "ev-001"
    claim: "Official incident.io site presents its software reliability platform for incident management."
    source_url: "https://incident.io"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official incident.io pricing lists Basic free forever, Team $15/user/month billed annually ($19 monthly), and Pro $25/user/month."
    source_url: "https://incident.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official incident.io help centre/documentation covers incident response, on-call, and alerting workflows."
    source_url: "https://docs.incident.io/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official incident.io terms and conditions govern use of the incident-management service."
    source_url: "https://incident.io/legal/terms"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Enterprise custom pricing and exact Slack-vs-Teams feature parity were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_token"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Basic free forever: single-team on-call, Slack/Teams incident response, status page"
  data_portability: "Incident timelines and post-incident records need re-creation elsewhere; export options depend on plan"
---

# incident.io

## Overview
incident.io is a proprietary SaaS incident-management platform built around Slack and Microsoft Teams: incidents are declared and coordinated inside chat, with on-call schedules, alerting workflows, and status pages attached. A free Basic plan covers single-team use; paid tiers add multi-team on-call and reporting.

## When to use
- Your incidents already coordinate in Slack or Microsoft Teams and you want native incident/on-call workflows there.

## When to avoid
- You need deep integrations outside chat-centric workflows, or only external uptime monitoring without incident coordination.

## Installation and setup
Connect incident.io to your Slack or Microsoft Teams workspace, define teams/on-call schedules, and wire alert sources as integrations. Incident workflows then run inside chat channels.

```bash
# No local install: connect the incident.io app to Slack/Teams and configure schedules in the web app.
```

## Configuration and usage
Declare incidents from chat or alerts, assign roles and responders, and let workflows drive follow-ups and post-incident reviews. Schedules and escalation behaviour are configured per team/on-call in the web UI.

## Limitations and trade-offs
- Chat-native coordination is fast, but teams standardised on other response tooling must adopt incident.io's channel/workflow model.
- On-call is an add-on in some tiers (for example +$10/user/month on Team), so model incident-response and on-call seats separately.

## Security and trust
- Scope API/webhook credentials per integration and rotate them with ownership changes.
- Review who can declare, escalate, and close incidents; post-incident records often contain customer-impact details.

## Version notes
- The hosted platform is `unversioned` here; tier prices captured on 2026-12-12 are the versioned fact in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site presents the incident-management reliability platform. | incident.io | 2026-12-12 |
| `ev-002` | Official pricing lists Basic free forever, Team $15/user/month annually, Pro $25/user/month. | incident.io | 2026-12-12 |
| `ev-003` | Official help centre covers incident response, on-call, and alerting workflows. | docs.incident.io | 2026-12-12 |

**Unknowns:** Enterprise custom pricing and exact Slack-vs-Teams feature parity were not pinned here.
