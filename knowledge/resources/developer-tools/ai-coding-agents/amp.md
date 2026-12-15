---
schema_version: 2.0.0
id: tech:amp
record_revision: 2
kind: developer_tool
name: Amp
aliases:
- Amp Code
- Amp (Sourcegraph)
summary: Multi-model coding agent (CLI, desktop/mobile apps, web) that runs agents in per-thread cloud computers called Orbs, with BYOK/subscription model routing and shared Threads/Spaces.
primary_category: developer-tools
subcategory: ai-coding-agents
tags:
- coding-agent
- cli-first
- managed-saas
- mcp
maintainer:
  name: Amp
  type: company
  url: https://ampcode.com
external_ids: {}
links:
  official_site: https://ampcode.com
  documentation: https://ampcode.com/docs
  repository: null
  changelog: https://ampcode.com/chronicle
  pricing: https://ampcode.com/pricing
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: freemium
  summary: Hobby free tier (BYOK/subscriptions, pay-as-you-go Orb credits) plus Individual $20/month (Megawatt, incl. $20 credits and 45,000 Orb minutes), Teams at no extra charge per member tier, Enterprise custom.
  status: verified
  evidence_ids:
  - ev-001
  tiers:
  - name: Hobby
    price_usd_month: 0
    summary: Free; bring your own keys/subscriptions, pay-as-you-go Amp-hosted Orbs, unlimited self-hosted Orbs/runners free per pricing page.
  - name: Megawatt (Individual)
    price_usd_month: 20
    summary: $20/month; everything in Hobby plus $20 Amp credits/month and 45,000 Orb minutes/month (student price $10/month documented).
  - name: Enterprise
    price_usd_month: null
    summary: Custom rates for Orbs/inference; SCIM, audit logs, SIEM, network/MCP/IP controls per pricing page.
platforms:
- linux
- macos
- windows
- ios
- android
- browser
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: Frontier-model coding agent with cloud Orb VMs, native apps, CLI/TUI, plugins/skills, and model routing across providers.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: You want a multi-model agent usable from CLI, desktop/mobile apps, and web, with per-thread cloud machines (Orbs) that keep working after you close your laptop.
    evidence_ids:
    - ev-002
  - statement: You already pay for model subscriptions/API keys (BYOK) and want an agent harness with no added fee on that usage (Hobby/Individual/Teams).
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need OSI-licensed agent source or a pinned offline agent; Amp is proprietary and frontier-model routed.
    evidence_ids:
    - ev-002
  - statement: Upload/retention policies forbid cloud Orb execution of your repos (self-hosted Orbs exist, but Enterprise pricing/terms differ).
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Model-agnostic frontier routing plus cloud Orbs/apps, traded against Orb-minute/credit metering, opinionated no-backward-compatibility releases, and proprietary terms.
    evidence_ids:
    - ev-001
    - ev-002
relationships:
- target_id: tech:devin
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both run hosted/cloud coding agents; Amp emphasises multi-model routing, Orbs, and BYOK across CLI/apps, Devin emphasises delegated autonomous cloud sessions.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:cursor"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are AI coding agents with editor and CLI surfaces; Amp emphasises multi-model routing and cloud Orbs, Cursor is an AI-first IDE."
  status: "conditional"
  evidence_ids:
  - ev-002
- target_id: "tech:cody"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both assist developers in editors with codebase context; Amp is a standalone multi-model agent, Cody runs through Sourcegraph clients and Enterprise."
  status: "conditional"
  evidence_ids:
  - ev-002
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - amp_account
  - git_repository_access
  - model_provider_keys_or_subscriptions
  - outbound_https
  trust_notes: Official pricing states a zero/minimal data-retention policy and SOC 2 Type 2 coverage for all users; still scope repo access, protect BYOK keys, and review agent output before merging.
evidence:
- id: ev-001
  claim: Official pricing lists Hobby Free, Individual $20/month (Megawatt; $20 credits and 45,000 Orb minutes), Teams no extra charge, Enterprise custom, with BYOK/subscription routing and Orb-minute metering.
  source_url: https://ampcode.com/pricing
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-12'
- id: ev-002
  claim: Official docs introduce Amp as a multi-model coding agent/environment with Orbs (per-thread cloud machines), apps for Mac/Windows/Linux/iOS/Android, web, and CLI/TUI.
  source_url: https://ampcode.com/docs
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-12'
- id: ev-003
  claim: Official About page describes Amp's maker as "an independent agent research lab" that also operates Amp Labs.
  source_url: https://ampcode.com/about
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-12'
- id: ev-004
  claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://www.gradually.ai/en/changelogs/ampcode/). Amp changelog tracks 179 dated/feature releases (''Latest Version: 2026-12-03'', entries like ''Use Your Cla…'
  source_url: https://www.gradually.ai/en/changelogs/ampcode/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-14'
unknowns:
- Gigawatt tier monthly price was not stated in fetched pricing text (FAQ states Gigawatt includes $200/month credits); no Gigawatt price is recorded here.
- Historical Sourcegraph ownership/rebrand details were not confirmed on fetched official pages; About presents Amp as an independent lab, recorded here without a Sourcegraph-ownership claim.
spec:
  interface: cli
  install_methods:
  - installer
  primary_workflows:
  - agentic_coding
  - ai_code_editing
  - cloud_agents
  - multi_agent_sessions
  config_files:
  - AGENTS.md
  ci_integration: null
  offline_capable: false
  lsp_or_ide_support: true
---

# Amp

## Overview
Amp is a multi-model coding agent and development environment (originally from the Sourcegraph team; the official About page now describes its maker as an independent agent research lab). You run the same agent/threads from the CLI/TUI, native Mac/Windows/Linux/iOS/Android apps, or the web. Cloud-backed work runs in Orbs — per-thread cloud computers with your code and tools set up — while model routing can use your own subscriptions/API keys (BYOK) or Amp credits across multiple providers.

## When to use
- You want one agent across terminal, apps, and web, with cloud Orb machines that continue work asynchronously.
- You prefer bringing existing model subscriptions/keys (no Amp fee on that usage on Hobby/Individual/Teams) or buying Amp credits pooled across models.

## When to avoid
- Open-source/pinned/offline agent requirements; Amp is proprietary, frontier-moving, and explicitly low on backward compatibility per official docs.
- Workloads that cannot run in vendor cloud Orbs (consider self-hosted Orbs/runners, free on non-Enterprise tiers per pricing page).

## Installation and setup
Create an Amp account, optionally connect a model subscription (e.g. ChatGPT) or add provider API keys, create a project from a Git repository, and install the Amp apps/CLI following official docs:

```bash
# Start at https://ampcode.com and follow the CLI/apps quickstart in the official docs:
# https://ampcode.com/docs (CLI, apps, and Orbs sections)
```

## Configuration and usage
Route models per task (model selector/subagents, BYOK or Amp credits), configure plugins/skills and `AGENTS.md`, connect MCP servers and GitHub/GitLab/Linear/Slack integrations, and run tasks in Orbs (or self-hosted runners) from any device. Spaces coordinate fleets of threads; Puck is a meta-agent for managing other agents per official docs.

## Limitations and trade-offs
- Metering complexity: paid tiers bundle Amp credits and Orb minutes; overage is pay-as-you-go, and provider subscription limits still apply to BYOK usage.
- Opinionated rapid churn ("no backward compatibility, no legacy features" per official docs) favours frontier models over stability.
- Upload quotas (daily/monthly) apply across threads per pricing page.

## Security and trust
- Official pricing page states all users/workspaces are covered by a zero/minimal data-retention policy and SOC 2 Type 2 certification (see its Security Reference); Enterprise adds SCIM/audit/SIEM and network/MCP/IP controls.
- Orbs execute with granted repo/tool access and any BYOK keys you configure; scope projects narrowly, keep keys in Amp's secret handling, and review all agent-produced changes before merging.

## Version notes
Recorded as `rolling` with no pinned `latest_stable`: Amp ships continuous frontier-model/agent updates without a pinned semver train recorded here.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Hobby free / Megawatt $20 / Teams / Enterprise pricing; BYOK; Orb minutes | ampcode.com/pricing | 2026-12-12 |
| `ev-002` | Multi-model agent with Orbs, apps, web, and CLI | ampcode.com/docs | 2026-12-12 |
| `ev-003` | Maker described as an independent agent research lab | ampcode.com/about | 2026-12-12 |

**Unknowns:** Gigawatt monthly price not stated in fetched text ($200 credits documented, price not); Sourcegraph history not confirmed on fetched pages.
