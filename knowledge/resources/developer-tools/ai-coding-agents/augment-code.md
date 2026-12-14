---
schema_version: 2.0.0
id: tech:augment-code
record_revision: 1
kind: developer_tool
name: Augment Code
aliases:
- Augment
- Augment Code
- Auggie (CLI)
summary: "Augment Code's enterprise coding-agent platform: Context Engine plus coding agents in IDE extensions and the Auggie CLI, with cloud Cosmos automations, sold as flat team plans."
primary_category: developer-tools
subcategory: ai-coding-agents
tags:
- coding-agent
- managed-saas
- mcp
maintainer:
  name: Augment Code
  type: company
  url: https://www.augmentcode.com
external_ids: {}
links:
  official_site: https://www.augmentcode.com
  documentation: https://docs.augmentcode.com
  repository: null
  changelog: https://www.augmentcode.com/changelog
  pricing: https://www.augmentcode.com/pricing
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: paid
  summary: "Flat team pricing (no per-seat charge) with pooled usage: Standard $20/month and Business $100/month including equal usage, up to 50 seats; Enterprise custom. No free tier listed on the pricing page."
  status: verified
  evidence_ids:
  - ev-002
  tiers:
  - name: Standard
    price_usd_month: 20
    summary: $20/month flat (no per-seat charge), includes $20/month usage pooled across up to 50 seats; CLI, Cosmos, MCP tools, pay-as-you-go top-ups.
  - name: Business
    price_usd_month: 100
    summary: $100/month flat (no per-seat charge), includes $100/month usage pooled across up to 50 seats; same platform features as Standard.
  - name: Enterprise
    price_usd_month: null
    summary: Custom pricing; unlimited users, SSO/OIDC/SCIM, CMEK/ISO 42001 options per pricing page.
platforms:
- linux
- macos
- windows
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: Proprietary agent platform (IDE extensions, Auggie CLI, Cosmos cloud automations) sold as flat pooled-usage team plans.
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: rolling
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
  - statement: You want a coding agent with deep codebase context (Context Engine) inside VS Code/JetBrains or the terminal CLI.
    evidence_ids:
    - ev-003
  - statement: You prefer flat pooled team pricing (up to 50 seats) over per-seat AI IDE licensing.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a free tier or OSI-licensed agent; the pricing page lists paid plans only.
    evidence_ids:
    - ev-002
  - statement: Code cannot leave your perimeter for a vendor context-engine/cloud-agent service.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Pooled flat pricing and enterprise context tooling, traded against usage metering (LLM list price plus service fee) and proprietary hosted terms.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:cursor
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both bring coding agents into IDEs; Augment Code is an agent/context platform with CLI and cloud automations, Cursor is a full proprietary IDE.
  status: conditional
  evidence_ids:
  - ev-003
- target_id: resource:mcp-specification
  relation: integrates_with
  source_version_range: null
  target_version_range: null
  conditions: Augment pricing/docs state MCP and native tools support across its plans and CLI.
  status: conditional
  evidence_ids:
  - ev-002
  - ev-003
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - workspace_filesystem
  - shell_execution
  - augment_account
  - outbound_https
  trust_notes: Pricing page states paid plans exclude AI training on customer data and cites SOC 2 Type II; agents still run code locally and in vendor cloud sandboxes, so scope repo access and review output.
evidence:
- id: ev-001
  claim: Official site presents Augment Code/Cosmos as a platform for running coding agents across the SDLC with shared context, runtimes, permissions, and audit trails.
  source_url: https://www.augmentcode.com
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-12'
- id: ev-002
  claim: Official pricing page lists Standard $20/month and Business $100/month flat (no per-seat charge, pooled usage, up to 50 seats), Enterprise custom; paid plans state no AI training on customer data.
  source_url: https://www.augmentcode.com/pricing
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-12'
- id: ev-003
  claim: Official docs introduce the Context Engine coding platform, Auggie CLI, and IDE docs for Visual Studio Code and JetBrains IDEs.
  source_url: https://docs.augmentcode.com
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-12'
unknowns:
- Pricing page footer shows copyright Harness, Inc.; ownership/parent-company relationship was not pinned from fetched pages beyond that footer.
- Exact current version numbers for extensions/CLI were not pinned; recorded as rolling.
spec:
  interface: cli
  install_methods:
  - ide_extension
  - cli
  primary_workflows:
  - agentic_coding
  - codebase_chat
  - codebase_context
  - cloud_automations
  config_files: []
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: true
---

# Augment Code

## Overview
Augment Code is a proprietary coding-agent platform built around its Context Engine: agents run in editor extensions (VS Code, JetBrains) and via the Auggie CLI in the terminal, with Cosmos cloud automations for tasks such as ticket-to-PR, code review, and vulnerability remediation. Pricing is flat per team (not per seat) with pooled usage; the official pricing page lists Standard at $20/month and Business at $100/month, each including an equal amount of pooled usage for up to 50 seats.

## When to use
- You want IDE/CLI coding agents backed by a codebase context engine, optionally with MCP tools.
- Your team prefers flat pooled-usage pricing over per-seat AI IDE licences.

## When to avoid
- Free-tier or open-source requirements: the pricing page lists paid plans only.
- Code-handling policies that forbid vendor context indexing or cloud agent execution.

## Installation and setup
Install the Augment extension for VS Code or JetBrains IDEs, or use the Auggie CLI from the terminal, following the official docs (https://docs.augmentcode.com), then sign in to your Augment workspace.

```bash
# Follow official docs for your IDE/CLI setup:
# https://docs.augmentcode.com (VS Code, JetBrains, and Auggie CLI sections)
```

## Configuration and usage
Connect repositories, configure agents/context sources and MCP servers in your workspace, then prompt agents in-IDE or from the CLI. Cosmos automations can be triggered from GitHub/GitLab/Slack/Linear/Jira, schedules, and webhooks per the official site.

## Limitations and trade-offs
- Usage is metered in dollars (LLM usage at provider list price plus a service fee, plus compute); pooled balances and 12-month top-up expiry apply per pricing FAQ.
- Standard/Business cap at 50 seats; larger teams need Enterprise (custom pricing).
- Rolling proprietary releases; no pinned version recorded here.

## Security and trust
- Official pricing page states all paid plans exclude AI training on customer data, with SOC 2 Type II audits; Enterprise adds CMEK/ISO 42001 options.
- Agents execute locally (IDE/CLI) and in vendor cloud sandboxes with granted repo access; scope connections, review changes, and protect API keys/tokens.

## Version notes
Recorded as `rolling` with no pinned `latest_stable`: Augment ships continuous extension/CLI/platform updates, so no single semver train is honestly pinnable here.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Cosmos/agent platform across the SDLC | augmentcode.com | 2026-12-12 |
| `ev-002` | Standard $20 / Business $100 flat pooled plans; no-training statement | augmentcode.com/pricing | 2026-12-12 |
| `ev-003` | Context Engine, Auggie CLI, VS Code/JetBrains docs | docs.augmentcode.com | 2026-12-12 |

**Unknowns:** Harness, Inc. footer ownership not pinned beyond the pricing page; exact versions not pinned.
