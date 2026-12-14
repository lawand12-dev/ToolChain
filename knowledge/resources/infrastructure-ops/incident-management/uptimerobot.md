---
schema_version: "2.0.0"
id: "tech:uptimerobot"
record_revision: 2
kind: "cloud_service"
name: "UptimeRobot"
aliases: []
summary: "Freemium uptime-monitoring SaaS checking websites, APIs, ports, ping, keywords, and cron jobs, with status pages and alert notifications; free plan covers 50 monitors."
primary_category: "infrastructure-ops"
subcategory: "incident-management"
tags: ["managed-saas", "incident-management", "free-tier", "observability"]
maintainer:
  name: "UptimeRobot"
  type: "company"
  url: "https://uptimerobot.com"
links:
  official_site: "https://uptimerobot.com"
  documentation: "https://help.uptimerobot.com/en/"
  repository: null
  changelog: null
  pricing: "https://uptimerobot.com/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free plan EUR 0/month (50 monitors, 5-min interval); paid Solo/Team/Scale plans are listed in EUR (EUR 9/35/65 per month on annual figures), not converted to USD here."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "EUR 0/month: 50 monitors, 5-minute interval, no credit card required (official pricing page accessed 2026-12-12)."
platforms: ["browser", "ios", "android", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Proprietary hosted monitoring service; service license recorded as unknown."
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
    - statement: "You need external uptime/synthetic checks (HTTP, API, port, ping, keyword, cron) with status pages and alert notifications."
      evidence_ids: ["ev-001", "ev-003"]
  avoid_when:
    - statement: "You need full incident coordination/on-call management, or metrics/tracing observability rather than black-box checks."
      evidence_ids: ["ev-001", "ev-003"]
  tradeoffs:
    - statement: "Simple external checks with a generous free plan, traded against EUR-denominated paid tiers and no incident-management workflow depth."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:better-stack"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: Both monitor uptime and alert on downtime; UptimeRobot focuses on uptime checks, Better Stack bundles logs and error tracking.
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_key", "outbound_network"]
  trust_notes: "Checks originate from UptimeRobot infrastructure: avoid embedding secrets in monitored URLs, scope API keys per use, and review status-page visibility."
evidence:
  - id: "ev-001"
    claim: "Official UptimeRobot site describes website/endpoint monitoring types including HTTP, API, port, ping, keyword, and cron job monitoring."
    source_url: "https://uptimerobot.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official UptimeRobot pricing lists Free at EUR 0/month (50 monitors, 5-min interval) and EUR-denominated Solo/Team/Scale paid plans."
    source_url: "https://uptimerobot.com/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official UptimeRobot help centre is its documentation home for monitors, status pages, and alerting setup."
    source_url: "https://help.uptimerobot.com/en/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:uptimerobot: license.spdx (source: https://uptimerobot.com/pricing/).'
    source_url: https://uptimerobot.com/pricing/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "USD pricing was not pinned because official paid-plan prices are shown in EUR; Enterprise pricing was not pinned."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST"]
  auth_methods: ["api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Free: 50 monitors, 5-minute checking interval, no credit card required"
  data_portability: "Monitor definitions need re-creation elsewhere; historical uptime data export depends on plan"
---

# UptimeRobot

## Overview
UptimeRobot is a proprietary freemium uptime-monitoring SaaS: external checks probe websites, APIs, ports, ping, keywords, UDP endpoints, and cron jobs, then alert owners and feed status pages when checks fail. The free plan covers 50 monitors at a 5-minute interval.

## When to use
- You need external uptime/synthetic checks (HTTP, API, port, ping, keyword, cron) with status pages and alert notifications.

## When to avoid
- You need full incident coordination/on-call management, or metrics/tracing observability rather than black-box checks.

## Installation and setup
Create an account, add monitors in the web UI, and configure alert contacts/status pages:

```bash
# No local install: add HTTP/port/API monitors at uptimerobot.com and set notification contacts.
```

## Configuration and usage
Each monitor checks an endpoint on an interval (faster intervals on paid plans) and alerts on downtime/SSL expiry. Status pages publish monitor state publicly or privately; manage monitors via UI or API.

## Limitations and trade-offs
- Paid plans shorten check intervals and raise monitor counts, but pricing is shown in EUR, so budget in that currency.
- Black-box checks prove reachability from UptimeRobot's network, not application-level correctness inside your stack.

## Security and trust
- Do not embed secrets or tokens in monitored URLs/headers beyond what a public probe requires.
- Scope API keys narrowly and decide which status pages are public versus private.

## Version notes
- The hosted service is `unversioned` here; plan shapes captured on 2026-12-12 are the versioned fact in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site describes HTTP, API, port, ping, keyword, and cron monitoring types. | uptimerobot.com | 2026-12-12 |
| `ev-002` | Official pricing lists Free EUR 0/month (50 monitors) and EUR paid Solo/Team/Scale plans. | uptimerobot.com | 2026-12-12 |
| `ev-003` | Official help centre documents monitors, status pages, and alerting setup. | help.uptimerobot.com | 2026-12-12 |

**Unknowns:** USD pricing was not pinned because official paid-plan prices are shown in EUR; Enterprise pricing was not pinned.
