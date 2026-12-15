---
schema_version: "2.0.0"
id: "tech:gbrain"
record_revision: 2
kind: "cloud_service"
name: "GBrain"
aliases: []
summary: "Hosted team workspace giving every AI (Claude, ChatGPT, Codex, Cursor, terminal) one shared, plain-file memory plus connected accounts and scheduled skills under per-AI permissions."
primary_category: "agent-ecosystem"
subcategory: "agent-memory-context"
tags: ["managed-saas", "api-first", "mcp", "memory", "y-combinator"]
maintainer:
  name: "GBrain"
  type: "company"
  url: "https://gbrain.io"
links:
  official_site: "https://gbrain.io"
  documentation: "https://gbrain.io/docs"
  repository: "https://github.com/garrytan/gbrain"
  changelog: null
  pricing: "https://gbrain.io/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Paid monthly workspace plans (Personal/Team billed monthly; Enterprise by conversation); the memory underneath is plain files you own, and the underlying memory/skills are described as open source on the pricing page."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Personal"
      price_usd_month: 49
      summary: "$49/month, memory/skills/connectors in every AI you use, one shared memory across Claude/ChatGPT/terminal, ready-made skills."
    - name: "Team"
      price_usd_month: 199
      summary: "$199/month, everything in Personal plus GBrain's own AI chat, cloud-scheduled skills, whole team in one workspace at no extra cost, $100/month AI credit."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing; every team's GBrain under one organization, Mission Control, a workspace per employee and team, one bill and planned rollout."
platforms: ["browser", "cloud", "linux", "macos", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted workspace rolls continuously; no pinned service version is recorded here. Exact open-source license identifier for the underlying memory/skills was not pinned here (record policy)."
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
    - statement: "A team's knowledge is scattered across individual chats and every member's AI should read one shared, correctable memory."
      evidence_ids: ["ev-001"]
    - statement: "You want connected accounts (Gmail, calendar, Drive, Stripe, MCP servers) usable by team AIs under per-AI permission levels without handing over passwords."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You only need in-app/ephemeral memory for one agent with no shared team knowledge base."
      evidence_ids: ["ev-001"]
    - statement: "You need a developer-embeddable memory SDK/library inside your own app rather than a hosted workspace (see Mem0)."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "One plain-file team memory readable by every AI plus scheduled skills, traded against monthly workspace pricing and hosted account custody."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:mem0"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both give agents persistent memory across tools; GBrain is a hosted team workspace with plain-file memory, connector custody, and scheduled skills, while Mem0 is an embeddable open-source memory library you operate providers for."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: "tech:obsidian"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both store knowledge in plain files; GBrain gives AI agents one shared team memory while Obsidian is a personal knowledge application."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:cursor"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "GBrain memory is readable by AI tools including Cursor, Claude, ChatGPT, Codex, and terminal agents."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["connected_account_tokens", "outbound_https"]
  trust_notes: "GBrain holds connected-account sign-ins and hands AIs call results, never passwords, per the homepage; set the lowest sufficient permission level per AI/account, review the per-action activity record, keep personal accounts in a separate personal workspace, and export plain files before leaving."
evidence:
  - id: "ev-001"
    claim: "Official GBrain site describes one shared team memory (plain files: people, companies, meetings, projects, ideas, sources) readable by every AI the team uses, connected accounts with per-AI permission levels, scheduled one-click skills, and one MCP address."
    source_url: "https://gbrain.io"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Personal at $49/month, Team at $199/month (including $100/month AI credit), and Enterprise custom; memory is plain files you can read/correct/export."
    source_url: "https://gbrain.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists GBrain in the Spring 2026 batch (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/gbrain"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official GBrain GitHub repository describes GBrain shared plain-file agent memory."
    source_url: "https://github.com/garrytan/gbrain"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact REST API/CLI auth scopes, retention periods, and compliance certifications were not pinned here; check official docs/security pages before connecting production accounts."
  - "Hosted service license identifier recorded as unknown per record policy, despite the pricing page describing underlying memory/skills as open source."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["hosted MCP server (one address)", "CLI", "hosted workspace"]
  auth_methods: ["oauth2", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Memory is a folder of plain Markdown-style files you can read, correct, and export at any time per the pricing page; connected-account custody and scheduled-skill state are provider-managed."
---

# GBrain

## Overview
GBrain is a hosted workspace that remembers for the whole team: as the team's AIs work, GBrain files what they learn onto plain-file pages (people, companies, meetings, projects, ideas, originals, sources) in one shared memory that every member's AI — Claude, ChatGPT, Claude Code, Codex, Cursor, terminal — reads, including a new hire's. Accounts (Gmail, calendar, Drive, Stripe, and any MCP server) are connected once for the team; GBrain holds the sign-in, hands an AI the result of a call (never the password), and enforces a per-AI permission level (Off/Read/Draft/Manage/Read & Write) with every action on one activity record. One-click skills run tedious jobs on a schedule in the cloud, and the memory underneath is plain files the team owns and can export.

## When to use
- A team's knowledge is scattered across individual chats and every member's AI should read one shared, correctable memory.
- You want connected accounts (Gmail, calendar, Drive, Stripe, MCP servers) usable by team AIs under per-AI permission levels without handing over passwords.

## When to avoid
- You only need in-app/ephemeral memory for one agent with no shared team knowledge base.
- You need a developer-embeddable memory SDK/library inside your own app rather than a hosted workspace (see Mem0).

## Installation and setup
Sign in with Google or an email link and a workspace is up in about two minutes per the homepage; nothing to install. Point each AI at GBrain's one MCP address (or use the CLI) and connect accounts once:

```bash
# Hosted workspace: sign up at https://gbrain.io, then connect your AIs via the one MCP address / CLI per official docs.
```

## Configuration and usage
As AIs work, GBrain files learnings onto the right pages; anyone can read/correct/export the plain files. Connect an account once, then set what each AI may do with it (e.g. Gmail Manage, Calendar Read, Stripe Read) — changes take effect at the next call and every action lands on one record. Pick a skill, answer its setup questions, and it runs on a schedule or once in the cloud.

## Limitations and trade-offs
- Monthly workspace pricing (Personal $49, Team $199 with $100 AI credit); Enterprise is conversation-priced.
- Value depends on routing team AI work through one workspace; personal accounts belong in a separate personal workspace to stay out of team memory.

## Security and trust
- GBrain holds connected-account sign-ins and hands AIs call results, never passwords, per the homepage; set the lowest sufficient permission level per AI/account, review the per-action activity record, keep personal accounts in a separate personal workspace, and export plain files before leaving.
- Any AI can be turned off in one press per the pricing page; treat permission changes as access changes and audit them.

## Version notes
- The hosted workspace is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Shared plain-file team memory; connected accounts with per-AI permissions; skills; MCP/CLI | gbrain.io | 2026-12-12 |
| `ev-002` | Personal $49/month, Team $199/month, Enterprise custom; exportable plain files | gbrain.io/pricing | 2026-12-12 |
| `ev-003` | YC Spring 2026 listing | ycombinator.com/companies/gbrain | 2026-12-12 |

**Unknowns:** Exact REST API/CLI auth scopes, retention periods, and compliance certifications were not pinned here; check official docs/security pages before connecting production accounts. Hosted service license identifier recorded as unknown per record policy.
