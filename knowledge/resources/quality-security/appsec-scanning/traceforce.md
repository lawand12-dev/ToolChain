---
schema_version: "2.0.0"
id: "tech:traceforce"
record_revision: 1
kind: "cloud_service"
name: "Traceforce"
aliases: []
summary: "On-device AI security and control platform that inventories AI apps, MCPs, CLIs, and skills on employee devices, blocks dangerous agent actions, and stops data leakage."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["managed-saas", "free-tier", "security", "mcp", "y-combinator"]
maintainer:
  name: "Traceforce"
  type: "company"
  url: "https://www.traceforce.ai"
links:
  official_site: "https://www.traceforce.ai"
  documentation: "https://traceforce.readme.io/docs/overview"
  repository: null
  changelog: null
  pricing: "https://www.traceforce.ai/pricing"
  security_advisories: "https://www.traceforce.ai/security-advisories"
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free Trial covers risk assessment over 900+ AI apps/MCPs and leakage detection for up to 10 devices/30 days; Pro is per-device with price not displayed on the fetched pricing page."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free Trial"
      price_usd_month: 0
      summary: "$0 for 10 devices, up to 30 days, no credit card; includes telemetry API access and dangerous-action detection for Claude Code, Cursor, Codex."
    - name: "Pro"
      price_usd_month: null
      summary: "Per-device price not shown on the fetched pricing page; adds runtime control (Claude Cowork, ChatGPT desktop), connector admin controls, MCP registry approvals, unlimited devices."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom; SSO, multi-tenant support, dedicated support, onboarding services."
platforms: ["cloud", "macos", "windows", "linux"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "On-device agent plus hosted control plane; homepage highlights an open-source MCP scanner (github.com/traceforce/mcp-xray)."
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
    - statement: "Employees run Claude Code, Cursor, Codex, desktop AI, and MCP servers across a device fleet and you need inventory plus runtime blocking, not just network logs."
      evidence_ids: ["ev-001"]
    - statement: "You need sensitive-data leakage detection and a security-approved MCP registry before staff connect third-party MCPs/skills."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Your fleet is servers/containers only, with no employee endpoints running AI apps or coding agents."
      evidence_ids: ["ev-001"]
    - statement: "Policy forbids an on-device agent with prompt/tool-call visibility, even under MDM-scoped deployment."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Device-layer prompts, tool calls, and outcomes made visible and blockable, traded against privileged endpoint-agent deployment and per-device pricing whose Pro rate is sales-visible only."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:greptile
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:caution
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:cubic
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:ellipsis
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:gitcafe
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["on_device_agent", "mdm_deployment", "outbound_https"]
  trust_notes: "Traceforce runs on the device and can stop dangerous actions and auto-patch AI packages on-device per the homepage, so treat its agent as a privileged endpoint control: deploy via MDM with scoped policy, review audit logs, and confirm ISO 27001/SOC 2 claims on its trust pages before rollout."
evidence:
  - id: "ev-001"
    claim: "Official Traceforce homepage describes on-device visibility and control over browser AI, desktop apps, and CLI agents, tracking MCP-to-CLI tool calls and stopping dangerous actions; it publishes security advisories."
    source_url: "https://www.traceforce.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists a $0 Free Trial (10 devices, 30 days), a per-device Pro plan whose price is not displayed on the fetched page, and Enterprise custom."
    source_url: "https://www.traceforce.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Traceforce (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/traceforce"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:greptile for tech:traceforce: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:caution for tech:traceforce: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cubic for tech:traceforce: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:ellipsis for tech:traceforce: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:gitcafe for tech:traceforce: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:traceforce: license.spdx (source: https://www.traceforce.ai/pricing).'
    source_url: https://www.traceforce.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Per-device Pro price was not displayed on the fetched pricing page; obtain it from Traceforce before budgeting (no price invented here)."
  - "Exact on-device agent permissions per OS were not pinned here; check official docs/security pages before fleet deployment."
  - "Hosted service license identifier recorded as unknown per record policy."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["on-device agent", "MDM deployment", "telemetry API", "hosted control plane"]
  auth_methods: ["sso"]
  regions_summary: null
  compliance_certifications: ["ISO 27001 (badge shown on official homepage)", "SOC 2 Type 2 (badge shown on official homepage)"]
  sla_uptime: null
  free_tier_limits: "Free Trial: 10 devices, up to 30 days, no credit card (per pricing page)."
  data_portability: "Telemetry is API-accessible per the pricing page; device policies, MCP registry approvals, and TraceGraph history are Traceforce-managed."
---

# Traceforce

## Overview
Traceforce secures AI where it actually runs — on employee devices — covering browser AI, desktop apps, and CLI agents. It inventories the AI apps, MCPs, and skills in use, tracks prompts, tool calls, reasoning, and outcomes (TraceGraph), detects sensitive-data leakage, and stops dangerous actions before they complete, with auto-remediation and audit logs instead of remediation scripts. Deployment is via MDM partners (Jamf, JumpCloud, NinjaOne, Iru named on the homepage) with a stated 15-minute self-serve onboarding.

## When to use
- Employees run Claude Code, Cursor, Codex, desktop AI, and MCP servers across a device fleet and you need inventory plus runtime blocking, not just network logs.
- You need sensitive-data leakage detection and a security-approved MCP registry before staff connect third-party MCPs/skills.

## When to avoid
- Your fleet is servers/containers only, with no employee endpoints running AI apps or coding agents.
- Policy forbids an on-device agent with prompt/tool-call visibility, even under MDM-scoped deployment.

## Installation and setup
Start the free trial (10 devices, up to 30 days, no credit card) from the pricing page, or deploy through your MDM; the homepage claims fleet inventory in under 30 minutes and onboarding in about 15 minutes.

## Configuration and usage
Connect your MDM, then apply policy for connectors/MCP approvals and dangerous-action blocking. The trial includes API access to all telemetry, so feed findings into your existing SIEM/ticketing before enforcing blocks fleet-wide.

## Limitations and trade-offs
- Pro pricing is per device but the dollar rate was not displayed on the fetched pricing page — budget only after a quote.
- Free Trial caps at 10 devices and 30 days; fleet-wide runtime control is a Pro/Enterprise feature.
- Visibility is endpoint-based: unsanctioned personal devices outside the deployment are out of scope.

## Security and trust
- An on-device control that can stop actions and auto-patch packages is privileged infrastructure: scope policies narrowly, require approvals for connector/MCP changes, and audit every block/remediation.
- Homepage displays ISO 27001 and SOC 2 Type 2 badges and publishes security advisories; verify current reports on the official trust/legal pages before deployment.

## Version notes
- The hosted service is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site describes the product as summarized in Overview | www.traceforce.ai | 2026-12-12 |
| `ev-002` | Official pricing tiers/rates as summarized in pricing above | www.traceforce.ai/pricing | 2026-12-12 |
| `ev-003` | YC listing for Traceforce (per triage verification) | ycombinator.com/companies/traceforce | 2026-12-12 |

**Unknowns:** Per-device Pro price was not displayed on the fetched pricing page; obtain it from Traceforce before budgeting (no price invented here). Exact on-device agent permissions per OS were not pinned here; check official docs/security pages before fleet deployment. Hosted service license identifier recorded as unknown per record policy.
