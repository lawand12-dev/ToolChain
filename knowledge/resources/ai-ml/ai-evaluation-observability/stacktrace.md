---
schema_version: "2.0.0"
id: "tech:stacktrace"
record_revision: 1
kind: "cloud_service"
name: "Stacktrace"
aliases: []
summary: "Control layer for AI agents (Fleet + Agent Gateway): reads agent session logs on your machines to detect risky actions, enforce policy before tool calls run, and steer agents back on track."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["managed-saas", "security", "observability", "y-combinator"]
maintainer:
  name: "Stacktrace"
  type: "company"
  url: "https://stacktrace.ai"
links:
  official_site: "https://stacktrace.ai"
  documentation: "https://docs.stacktrace.ai"
  repository: null
  changelog: null
  pricing: "https://stacktrace.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Fleet Team is free per org (200 session-hours/month, unlimited users); Enterprise Fleet and Agent Gateway are custom annual pricing by session-hours, quoted via demo."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Team (Fleet)"
      price_usd_month: 0
      summary: "Free per org, unlimited users: 200 session-hours/month, default detections, alerts, Fleet access, one policy, inventory, vulnerability monitoring."
    - name: "Enterprise (Fleet)"
      price_usd_month: null
      summary: "Custom per org billed annually: volume session-hour pricing, active steering, SSO/roles, on-prem support, SLA."
    - name: "Gateway"
      price_usd_month: null
      summary: "Custom per company billed annually: verified customer agents in front of your MCP server, approval controls, masked audit record."
platforms: ["linux", "macos", "cloud"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: null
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
    - statement: "Employees' agents (Claude Code, Codex, Cursor, Devin) run with production access and you need real-time detection, policy blocking, and steering instead of after-the-fact logs."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need a general LLM tracing/eval platform rather than runtime agent supervision, or cannot run hooks/agents on your machines."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Runtime control and masked audit trails traded against custom annual pricing above the free tier and per-session-hour metering (active model/tool time only, by the second)."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: tech:acyclic-labs
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:agnost
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:autosana
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:cekura
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:confident-ai
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_https"]
  trust_notes: null
evidence:
  - id: "ev-001"
    claim: "Official site describes Stacktrace Fleet and Agent Gateway for real-time steering, policy control, and audit of AI agents."
    source_url: "https://stacktrace.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing: Fleet Team free (200 session-hours/month), Enterprise and Gateway custom annual pricing; usage metered by active session time."
    source_url: "https://stacktrace.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator directory page lists Stacktrace in the Fall 2026 batch."
    source_url: "https://www.ycombinator.com/companies/stacktrace"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:acyclic-labs for tech:stacktrace: co-members of collection yc-ai-quality-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-ai-quality-startups).'
    source_url: https://toolchain.run/collections#yc-ai-quality-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:agnost for tech:stacktrace: co-members of collection yc-ai-quality-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-ai-quality-startups).'
    source_url: https://toolchain.run/collections#yc-ai-quality-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:autosana for tech:stacktrace: co-members of collection yc-ai-quality-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-ai-quality-startups).'
    source_url: https://toolchain.run/collections#yc-ai-quality-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:cekura for tech:stacktrace: co-members of collection yc-ai-quality-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-ai-quality-startups).'
    source_url: https://toolchain.run/collections#yc-ai-quality-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:confident-ai for tech:stacktrace: co-members of collection yc-ai-quality-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-ai-quality-startups).'
    source_url: https://toolchain.run/collections#yc-ai-quality-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:stacktrace: license.spdx (source: https://stacktrace.ai/pricing).'
    source_url: https://stacktrace.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Enterprise and Gateway dollar prices are custom and were not published on fetched pages."
  - "Proprietary service license terms were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "webhooks", "Slack alerts"]
  auth_methods: ["sso", "api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "200 session-hours/month on free Team (Fleet)"
  data_portability: "Session transcripts stay on your machines for Fleet; Gateway keeps a masked audit record per session"
---

# Stacktrace

## Overview
Control layer for AI agents (Fleet + Agent Gateway): reads agent session logs on your machines to detect risky actions, enforce policy before tool calls run, and steer agents back on track.

## When to use
- Employees' agents (Claude Code, Codex, Cursor, Devin) run with production access and you need real-time detection, policy blocking, and steering instead of after-the-fact logs.

## When to avoid
- You need a general LLM tracing/eval platform rather than runtime agent supervision, or cannot run hooks/agents on your machines.

## Installation and setup
```bash
# Try Stacktrace Fleet from https://app.stacktrace.ai (docs: https://docs.stacktrace.ai)
```

## Configuration and usage
Stacktrace reads each agent's own session log on the machine (transcripts stay there), applies Off/Detect/Block policy rules in agent hooks and at the gateway, and sends findings to Slack, a webhook, or your SIEM.

## Limitations and trade-offs
- Enterprise/Gateway prices are custom and annual; only the free Team tier has a published $0 price.
- Steering beyond detection/block policy requires the Enterprise tier.
- Runtime control and masked audit trails traded against custom annual pricing above the free tier and per-session-hour metering (active model/tool time only, by the second).

## Security and trust
- Gateway verifies agent identity and requires explicit customer approval for risky actions, keeping a masked audit record.
- Findings can include credential-leak alerts; route them to Slack/SIEM and treat policy changes as audited changes.

## Version notes
- Hosted/local releases roll continuously; this entry is `unversioned` with no pinned stable version unless fetched above.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---:|:---|:---|:---:|
| `ev-001` | Official site describes Stacktrace Fleet and Agent Gateway for real-time steering, poli... | stacktrace.ai | 2026-12-12 |
| `ev-002` | Official pricing: Fleet Team free (200 session-hours/month), Enterprise and Gateway cus... | stacktrace.ai | 2026-12-12 |
| `ev-003` | Official Y Combinator directory page lists Stacktrace in the Fall 2026 batch. | www.ycombinator.com | 2026-12-12 |

**Unknowns:** Enterprise and Gateway dollar prices are custom and were not published on fetched pages. Proprietary service license terms were not pinned here.
