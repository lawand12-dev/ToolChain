---
schema_version: "2.0.0"
id: "tech:relvy"
record_revision: 2
kind: "cloud_service"
name: "Relvy"
aliases: ["Relvy AI"]
summary: "AI debugging workspace for production incidents that connects to existing observability stacks to investigate alerts and logs, find root causes from metrics and recent code changes, and answer follow-up questions in Slack."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["managed-saas", "observability", "incident-management", "debugging", "y-combinator"]
maintainer:
  name: "Relvy"
  type: "company"
  url: "https://relvy.ai"
links:
  official_site: "https://relvy.ai"
  documentation: https://relvy.ai/docs
  repository: null
  changelog: null
  pricing: "https://relvy.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Relvy Cloud is $100/seat/month including 360 pooled credits ($1 per 3 extra credits) after a 30-day free trial; self-hosted is talk-to-us with no listed price."
  status: "unknown"
  evidence_ids: ["ev-002","ev-006"]
  tiers:
    - name: Relvy Cloud
      price_usd_month: 100
      summary: $100/seat/month with 360 included credits per seat; extra credits $1 per 3.
    - name: Self-hosted
      price_usd_month: null
      summary: Talk to us per pricing page; price genuinely not listed there, so null. Docker Compose trial repo linked from the same page.
platforms: ["browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted service rolls continuously; service license recorded as unknown."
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
    - statement: "On-call engineers lose time manually querying logs/metrics after alerts, and you want an AI investigation layer over your existing observability stack that returns root-cause analysis."
      evidence_ids: ["ev-001", "ev-003"]
  avoid_when:
    - statement: "You need a primary telemetry store/dashboards product (Relvy investigates through your existing stack), or you cannot grant a hosted AI service access to production logs."
      evidence_ids: ["ev-003"]
  tradeoffs:
    - statement: "Continuous automated debugging of alerts/logs with guided correction, traded against hosted access to sensitive telemetry and unverified public pricing."
      evidence_ids: ["ev-002", "ev-003"]
relationships:
  - target_id: "tech:superlog"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Relvy is an AI debugging workspace investigating alerts, logs and code changes for production incidents, while Superlog scans telemetry for log anomalies and posts vetted issues to Slack."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["observability_stack_access", "api_key", "outbound_network"]
  trust_notes: "Relvy connects to your observability tools and queries them for investigations (per YC launch description); scope connections read-only where possible, review what log data is exposed, and confirm retention/subprocessor terms before connecting production sources."
evidence:
  - id: "ev-001"
    claim: "Official Relvy site describes AI-powered on-call runbook execution to reduce MTTR (meta description fetched 2026-12-12)."
    source_url: "https://relvy.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official Relvy pricing URL (https://relvy.ai/pricing) returned a JS application shell with no extractable tier prices in fetched HTML or text on 2026-12-12; pricing is therefore unverified here."
    source_url: "https://relvy.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC directory lists Relvy AI as Fall 2024, Active, with AI-powered debugging notebooks that find root cause in over 70% of alerts automatically and let engineers guide corrections."
    source_url: "https://www.ycombinator.com/companies/relvy-ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:relvy: links.documentation (source: https://relvy.ai/docs).'
    source_url: https://relvy.ai/docs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:relvy: license.spdx (source: https://www.relvy.ai/pricing).'
    source_url: https://www.relvy.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: pricing model set to paid from official pricing page (source: https://www.relvy.ai/pricing). Relvy''s official pricing page lists Relvy Cloud at $100/seat/month with 360 included credits per seat, $1 per 3 additional credits, a 30-day…'
    source_url: https://www.relvy.ai/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Pricing could not be verified from the JS-rendered pricing page on 2026-12-12; no tiers are pinned here."
  - "Exact integrations, authentication methods and docs URL were not pinned here; the YC launch text describes connecting to existing observability tools and Slack/on-call channels."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "observability-stack integrations"]
  auth_methods: ["api_key", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Investigations run over your existing observability stack; notebook/investigation history is hosted state and would not transfer automatically to another AI-debugging tool"
---

# Relvy

## Overview
Relvy is an AI debugging workspace for production incidents: it connects to your existing observability tools, continuously watches logs/alerts, and investigates issues by querying related metrics and recent code changes to produce a root-cause analysis engineers can guide or correct. The official site frames it as AI-powered on-call runbook execution to reduce MTTR; the YC directory describes it as AI-powered debugging notebooks for incident response.

## When to use
- On-call engineers lose time manually querying logs/metrics after alerts, and you want an AI investigation layer over your existing observability stack that returns root-cause analysis.

## When to avoid
- You need a primary telemetry store/dashboards product (Relvy investigates through your existing stack), or you cannot grant a hosted AI service access to production logs.

## Installation and setup
Create a Relvy workspace and connect your observability tools (plus on-call Slack alerts where applicable); Relvy then monitors your log queries/alerts continuously:

```bash
# Hosted service: sign up at https://relvy.ai, connect your observability stack, and point Relvy at the logs/alerts to monitor.
```

## Configuration and usage
Provide the log queries or alerts to watch; Relvy detects issues, debugs them across metrics and recent commits, posts actionable root-cause findings, and answers follow-up questions in the incident channel. Engineers can guide or correct an investigation when the automatic pass misses the cause.

## Limitations and trade-offs
- Value depends on the observability sources and history Relvy can query; it does not replace the underlying telemetry stack.
- Public pricing could not be verified from the JS-rendered pricing page, so budgeting requires talking to the vendor or checking the live page in a browser.

## Security and trust
- Scope observability connections as narrowly as the integrations allow and review which log/metric data an AI investigation can read.
- Confirm data retention, subprocessor and residency terms for production telemetry before connecting regulated sources.

## Version notes
- The hosted service is `unversioned` here; no pinned release version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site: AI-powered on-call runbook execution to reduce MTTR. | relvy.ai | 2026-12-12 |
| `ev-002` | Pricing URL returned a JS app shell with no extractable prices; pricing unverified. | relvy.ai/pricing | 2026-12-12 |
| `ev-003` | YC Fall 2024: AI debugging notebooks, root cause in over 70% of alerts automatically. | ycombinator.com/companies/relvy-ai | 2026-12-12 |

**Unknowns:** Pricing could not be verified from the JS-rendered pricing page on 2026-12-12; no tiers are pinned here. Exact integrations, authentication methods and docs URL were not pinned here; the YC launch text describes connecting to existing observability tools and Slack/on-call channels.
