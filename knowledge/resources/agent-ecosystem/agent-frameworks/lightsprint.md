---
schema_version: "2.0.0"
id: "tech:lightsprint"
record_revision: 3
kind: "cloud_service"
name: "LightSprint"
aliases: []
summary: "Shared cloud workspace where PMs, designers, and ops build on an existing codebase with AI agents in isolated sandboxes while engineering approves every merge."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["managed-saas", "free-tier", "api-first", "mcp", "y-combinator"]
maintainer:
  name: "LightSprint"
  type: "company"
  url: "https://lightsprint.ai"
links:
  official_site: "https://lightsprint.ai"
  documentation: "https://app.lightsprint.ai/docs/"
  repository: null
  changelog: null
  pricing: "https://lightsprint.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium per-seat workspace pricing; inference is bring-your-own-key/subscription or OpenRouter with no markup, paid for as infrastructure, credits, and controls."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0/month, 5 free tasks and plans weekly, BYO AI key/subscription, live sandbox preview, 1 workspace, GitHub integration."
    - name: "Pro"
      price_usd_month: 40
      summary: "$40/month per seat (up to 20 seats), unlimited tasks/plans, 10M credits per seat shared across the team, multi-repo, automations, QA recordings, MCP integrations."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing; custom seats/sandboxes, SSO/SAML, audit logs, on-premise/VPC deployment, custom LLM gateway, egress proxy, priority support."
platforms: ["browser", "cloud", "linux", "macos", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted workspace rolls continuously; no pinned service version is recorded here."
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
    - statement: "Non-engineers (PMs/designers/ops) should ship changes on a real codebase via agents while engineering keeps merge approval."
      evidence_ids: ["ev-001"]
    - statement: "A team wants shared agent sessions, shared skills/context, live previews, and automated QA instead of solo IDE-bound agents."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "A single developer only needs a local coding agent with no team workspace, previews, or approval workflow."
      evidence_ids: ["ev-001"]
    - statement: "You cannot grant a hosted workspace access to your repositories/models, or need fully on-premise execution below Enterprise."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Team-wide agent collaboration and guardrails, traded against per-seat pricing plus your own model subscription/API costs."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:paradev"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "LightSprint is a shared cloud workspace where non-engineers build with agents on a codebase while engineering approves merges, while Paradev is a local-first desktop workspace running CLI coding agents in parallel worktrees."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:devin"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both use cloud agents to ship changes on a codebase; LightSprint is a shared team workspace where non-engineers build while engineering approves merges."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:replit"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both run agents in cloud sandboxes on your codebase; LightSprint focuses on team approval workflows and bring-your-own model keys."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["repository_access", "model_provider_credentials", "outbound_https"]
  trust_notes: "Work runs in isolated cloud sandboxes destroyed after completion per the homepage; control which repos/models are reachable, use egress controls on Enterprise, and keep engineering merge approval mandatory."
evidence:
  - id: "ev-001"
    claim: "Official LightSprint site describes a shared cloud workspace where PMs, designers and ops build with agents on an existing codebase while engineering approves every merge."
    source_url: "https://lightsprint.ai"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free at $0/month, Pro at $40/month per seat, and Enterprise custom, with BYO model keys/subscriptions and no inference markup."
    source_url: "https://lightsprint.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists LightSprint in the Spring 2026 batch (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/lightsprint"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official LightSprint terms page presents the terms governing the shared cloud workspace service."
    source_url: "https://lightsprint.ai/terms"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Public REST API/SDK surface and exact auth methods were not pinned here; check official docs before integrating."
  - "Hosted service license recorded as unknown per record policy; proprietary terms were not evaluated."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["hosted workspace", "MCP integrations", "GitHub/GitLab/Bitbucket delivery"]
  auth_methods: ["api_key", "sso (Enterprise)"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "5 free tasks and plans weekly, 1 workspace, BYO AI key/subscription."
  data_portability: "Changes ship as PRs to your existing Git hosting; shared skills/context and previews are provider-managed workspace state."
---

# LightSprint

## Overview
LightSprint is a shared cloud workspace — styled as a software factory for product teams — where PMs, designers, and ops request changes on an existing codebase, cloud agents build them in isolated sandboxes with live shared previews, automated QA runs, and an engineer approves the final PR. Engineering sets up the environment, shared skills (e.g. design/review conventions), and shared memory once; tasks can start from Slack, Linear, or Jira and ship to GitHub, GitLab, or Bitbucket. Model inference is bring-your-own (API keys, Claude/Codex subscriptions, or OpenRouter) with no markup.

## When to use
- Non-engineers (PMs/designers/ops) should ship changes on a real codebase via agents while engineering keeps merge approval.
- A team wants shared agent sessions, shared skills/context, live previews, and automated QA instead of solo IDE-bound agents.

## When to avoid
- A single developer only needs a local coding agent with no team workspace, previews, or approval workflow.
- You cannot grant a hosted workspace access to your repositories/models, or need fully on-premise execution below Enterprise.

## Installation and setup
Start for free from the official site and connect your repositories and model credentials; no local environment setup is required for the hosted workspace:

```bash
# Hosted workspace: sign up at https://app.lightsprint.ai/login, connect repos, and bring your own model key/subscription.
```

## Configuration and usage
Engineering defines shared skills, guardrails, and approval rules once. Anyone requests a change in plain language; agents plan from the real codebase, build in a sandbox with a shared preview teammates can refine, automated QA records screenshots/video, and an engineer approves the merge. Pro includes 10M credits per seat shared across the team for agent work and sandboxes when not using BYO inference.

## Limitations and trade-offs
- Per-seat pricing plus your own inference costs; Free is limited to 5 tasks/plans weekly and 1 workspace.
- On-premise/VPC deployment, SSO/SAML, and custom LLM gateway are Enterprise items.

## Security and trust
- Work runs in isolated cloud sandboxes destroyed after completion per the homepage; control which repos/models are reachable, use egress controls on Enterprise, and keep engineering merge approval mandatory.
- Every change remains auditable through your existing Git workflow per the homepage FAQ.

## Version notes
- The hosted workspace is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Shared cloud workspace; PMs/designers/ops build, engineering approves merges | lightsprint.ai | 2026-12-12 |
| `ev-002` | Free $0, Pro $40/seat/month, Enterprise custom; BYO inference, no markup | lightsprint.ai/pricing | 2026-12-12 |
| `ev-003` | YC Spring 2026 listing | ycombinator.com/companies/lightsprint | 2026-12-12 |

**Unknowns:** Public REST API/SDK surface and exact auth methods were not pinned here; check official docs before integrating. Hosted service license recorded as unknown per record policy.
