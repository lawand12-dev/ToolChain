---
schema_version: "2.0.0"
id: "tech:memory-store"
record_revision: 2
kind: "cloud_service"
name: "Memory Store"
aliases: ["MemStore", "mem.store"]
summary: "Shared-memory MCP server where a team's agents check in, record decisions and progress, and recall work from teammates' stores with sources attached."
primary_category: "agent-ecosystem"
subcategory: "agent-memory-context"
tags: ["managed-saas", "mcp", "coding-agent", "memory", "y-combinator"]
maintainer:
  name: "Memory Store"
  type: "company"
  url: "https://mem.store"
links:
  official_site: "https://mem.store"
  documentation: "https://mem.store/guide"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Free 7-day trial for qualifying teams, then $150 per team member a month; every signed-in member is billed, invitations are not."
  status: "verified"
  evidence_ids: ["ev-001"]
  tiers:
    - name: "Trial"
      price_usd_month: 0
      summary: "$0 for a 7-day trial for qualifying teams (Series A/B, at least 10 employees)."
    - name: "Team"
      price_usd_month: 150
      summary: "$150 per team member a month after the trial; three people cost $450 a month."
platforms: ["cloud", "browser"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted MCP service at mem.store/mcp; YC lists the company as Memory Store (memory.store)."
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
    - statement: "Your team's agents work across sessions and need shared context: check-ins, recorded decisions, and recall of teammates' work."
      evidence_ids: ["ev-001"]
    - statement: "You want morning rollups of what changed, what is blocked, and who is waiting on whom, grounded in recorded memories."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Work must stay private per person by default; MemStore work is visible to the team and teammates' agents can search your store."
      evidence_ids: ["ev-001"]
    - statement: "You are a solo developer or very small team outside the stated Series A/B, 10+ employee target."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Cross-agent shared memory with sources, traded against per-member pricing and team-visible-by-default recording."
      evidence_ids: ["ev-001"]
relationships:
  - target_id: "tech:mem0"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both store agent memory retrievable across sessions; MemStore is a team-shared MCP memory with checkin/record/recall, Mem0 is an embeddable memory layer."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:supermemory"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both store agent memory retrievable across sessions; MemStore is team-shared and team-visible by default, while Supermemory provides a memory layer for agents and apps."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:letta"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both give agents persistent memory across sessions; MemStore records team-visible checkins via MCP, while Letta maintains agent state in its own runtime."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["mcp_connection", "github_connection", "fathom_connection"]
  trust_notes: "Teammates' agents can search your store including personal material you recorded: record deliberately, and review what agents check in before it becomes team-visible."
evidence:
  - id: "ev-001"
    claim: "Official MemStore site describes an MCP server (checkin/record/recall at mem.store/mcp), GitHub/Fathom connections, morning rollups, and $150 per team member a month after a 7-day trial."
    source_url: "https://mem.store"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "YC directory lists Memory Store as a Spring 2026 company building one memory for a team's agents, accessible via MCP."
    source_url: "https://www.ycombinator.com/companies/memory-store"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official site states MemStore works with Claude, Claude Code, ChatGPT, Codex, and any MCP client at https://mem.store/mcp."
    source_url: "https://mem.store"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official MemStore terms page presents the terms governing the shared-memory MCP service."
    source_url: "https://mem.store/terms"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Data retention, export/deletion behaviour, and auth details beyond MCP client sign-in were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["MCP server"]
  auth_methods: ["oauth2"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "7-day trial for qualifying teams"
  data_portability: "Memories are held in the hosted store; export path before leaving was not pinned here."
---

# Memory Store

## Overview
Memory Store (MemStore) is a shared-memory MCP server for a team's agents. At session start an agent calls `checkin` to learn where work stands and what teammates are on; as it works it calls `record` for decisions, progress, and commitments; when a question comes up, `recall` searches your store or teammates' stores with the source attached. It connects to GitHub and Fathom or imports past Claude chats, and sends a personal morning rollup email per person.

## When to use
- Your team shares work by default and agents should pick up where a teammate's agent left off.
- You want standup-ready rollups grounded in what agents actually recorded.

## When to avoid
- You need private-by-default memory: teammates' agents can search everything you record, including personal material.
- You are below the target profile (Series A/B, at least 10 employees) or need per-seat pricing below $150/member/month.

## Installation and setup
Apply for a trial, add the MemStore MCP server to your agents (Claude, Claude Code, ChatGPT, Codex, or any MCP client), then connect GitHub/Fathom or import chats:

```bash
# Add https://mem.store/mcp as an MCP server in your agent client,
# then instruct the agent to checkin/record/recall (see mem.store setup).
```

## Configuration and usage
Agents call three tools as they work — `checkin` at session start, `record` for decisions and progress, and `recall` to answer questions from your or teammates' stores with sources:

```bash
# checkin -> where does work stand, who is on what
# record  -> decisions, progress, commitments (team-visible by default)
# recall  -> search own + teammates' stores, with source attached
```

## Limitations and trade-offs
- Billing counts every signed-in team member, including read-only members; invitations alone are not billed.
- Slack decisions only enter memory if you or your agent record them.

## Security and trust
- Recorded material is searchable by teammates' agents: keep secrets and personal notes out of records.
- Verify deletion/retention terms before recording sensitive customer or investor material.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: the hosted MCP service rolls continuously.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MCP checkin/record/recall, GitHub/Fathom, $150/member/month after trial | mem.store | 2026-12-12 |
| `ev-002` | YC Spring 2026 company page | ycombinator.com/companies/memory-store | 2026-12-12 |
| `ev-003` | Works with Claude Code, ChatGPT, Codex and any MCP client | mem.store | 2026-12-12 |

**Unknowns:** Retention, export, and deletion behaviour were not pinned here.
