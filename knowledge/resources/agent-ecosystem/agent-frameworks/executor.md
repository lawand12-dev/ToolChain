---
schema_version: "2.0.0"
id: "tech:executor"
record_revision: 2
kind: "cloud_service"
name: "Executor"
aliases: ["executor.sh", "UsefulSoftwareCo/executor"]
summary: "MCP integration layer where agents connect accounts once (Gmail, GitHub, Stripe, custom MCP/OpenAPI) and build runnable apps, automations, and tools on top without seeing credentials."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["managed-saas", "mcp", "api-first", "open-source", "self-hosted", "y-combinator"]
maintainer:
  name: "Useful Software Co."
  type: "company"
  url: "https://executor.sh"
links:
  official_site: "https://executor.sh"
  documentation: "https://executor.sh/docs"
  repository: "https://github.com/UsefulSoftwareCo/executor"
  changelog: null
  pricing: "https://executor.sh/pricing"
  security_advisories: "https://github.com/UsefulSoftwareCo/executor/blob/v2/SECURITY.md"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-003"]
pricing:
  model: "freemium"
  summary: "Cloud free for up to 3 members; Team is $15 per active member/month after a 14-day trial; Enterprise custom with self-hosted/SSO/audit logs."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0/month for small teams up to 3 members, unlimited integrations."
    - name: "Team"
      price_usd_month: 15
      summary: "$15 per member/month (14-day free trial); price_usd_month is the per-member rate, pending invitations are not billed."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom for self-hosted/dedicated deployment, SSO/SAML and SCIM, audit logs for every tool call, dedicated support."
platforms: ["cloud", "linux", "macos", "windows"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "MIT open-source; same code runs as Executor Cloud, desktop/CLI local server, or self-hosted Docker. Executor runs no AI itself — it extends your agent via one MCP server."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 1.6.11
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "Every agent client needs the same Gmail/GitHub/Stripe/MCP connections re-wired with separate OAuths and keys."
      evidence_ids: ["ev-001", "ev-003"]
    - statement: "You want automations written as code by your agent — tools, storage, schedules, webhooks, workflows, and small UIs — behind approvals."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You want a visual flow builder (n8n/Zapier style); Executor explicitly has no flow builder — your agent writes code."
      evidence_ids: ["ev-001"]
    - statement: "You expect Executor itself to run models/agents; it is an integration layer for the agent you already use."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Connect-once MCP access for all agents plus buildable apps, traded against an app/code model and per-member Team pricing."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:composio"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both connect SaaS accounts for agents; Executor additionally lets you modify tools and build apps/automations on the connections, Composio is connector-focused."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:mcp"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Executor exposes one MCP server that connects accounts for agents, so MCP clients can call its tools."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:make"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Executor and Make both connect services for automation, with Executor exposing an MCP server for agents while Make provides a visual workflow builder."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["third_party_oauth_accounts", "mcp_client_connection", "outbound_network"]
  trust_notes: "Credentials are attached inside apps and never handed to the agent/chat: connect accounts via secure links, keep approvals on risky tools, and prefer self-hosted for sensitive accounts."
evidence:
  - id: "ev-001"
    claim: "Official Executor site describes one MCP server connecting accounts once for every agent, with agent-built tools/apps, storage, schedules, webhooks, workflows, and approvals."
    source_url: "https://executor.sh"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free at $0 up to 3 members, Team at $15/member/month, and Enterprise custom with self-hosted/dedicated deployment, SSO/SAML/SCIM, and audit logs."
    source_url: "https://executor.sh/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official GitHub repo (UsefulSoftwareCo/executor) describes Executor as MIT-licensed integration layer for agents, runnable hosted, locally via CLI, or self-hosted with Docker."
    source_url: "https://github.com/UsefulSoftwareCo/executor"
    source_tier: "tier1_official_primary"
    version_scope: "v2"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "YC directory lists Executor (executor.sh) as a Summer 2026 company."
    source_url: "https://www.ycombinator.com/companies/executor"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-005"
    claim: "Official UsefulSoftwareCo/executor release v1.6.11 confirms latest stable version 1.6.11."
    source_url: "https://github.com/UsefulSoftwareCo/executor/releases/tag/v1.6.11"
    source_tier: "tier1_official_primary"
    version_scope: "1.6.11"
    observed_at: "2026-12-15"
unknowns:
  - "Hosted-cloud data residency and SOC 2 status were not pinned here beyond 'on request' on the pricing page."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["MCP server", "REST", "TypeScript apps/code mode", "CLI"]
  auth_methods: ["oauth2", "api_key", "sso", "saml"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Up to 3 members with unlimited integrations on Free."
  data_portability: "Apps are TypeScript code with storage/migrations; self-hostable with the same code, so apps/accounts can move between cloud and self-hosted."
---

# Executor

## Overview
Executor is your agents' cloud integration layer: connect Gmail, Calendar, GitHub, Linear, Stripe, an existing MCP server, or a custom API once through a secure link, and every agent you use reaches those accounts through one MCP server without credentials ever entering chat or code. On top of connections, your agent builds small TypeScript apps — tools, storage, schedules, webhooks, workflows, and pages — with per-tool approvals (always, never, or when input looks risky). It runs no AI itself; it extends the agent you already use.

## When to use
- You keep re-authenticating the same services into Claude Code, Codex, Cursor, and every new agent client.
- You want agent-written automations ("every Friday post shipped PRs to Slack", "when Sentry spikes, open a Linear ticket") running as durable code.

## When to avoid
- You want a no-code flow builder; Executor's answer is agent-written code it schedules or webhook-triggers.
- You need multi-step reasoning built in; bring your own agent/harness over MCP.

## Installation and setup
Use Executor Cloud with nothing to install, run it locally/on your server, or self-host one Docker container — all serve the same MCP endpoint:

```bash
# Hosted: sign in at app.executor.sh, then connect your MCP client, e.g.
claude mcp add --transport http --scope user executor 'https://mcp.executor.sh/mcp'
# Local: curl -fsSL https://executor.sh/docs/install.sh | sh  (or: npm i -g executor@beta)
```

## Configuration and usage
Connect accounts once, then ask your agent to search skills and execute across apps; build or install an app when a tool is missing:

```typescript
import { defineApp, router } from "apps";
import { github } from "./providers";

export const requirements = { user: { accounts: { github } } };
export default defineApp(requirements, {
  tools: router({ listBriefs, saveBrief, refreshBrief }),
  workflows: { refresh },
});
```

## Limitations and trade-offs
- Team pricing is per active member; pending invitations are not billed, but growing teams move off Free past 3 members.
- Apps are code you/your agent maintain; deploys are versioned and rollback-able, but they are yours to own.

## Security and trust
- Executor attaches stored credentials inside apps; agents never see them — keep approvals enabled for destructive tools.
- Report vulnerabilities via the repo SECURITY.md, not public issues; Enterprise adds audit logs for every tool call.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: cloud/local/self-hosted run the same MIT codebase (v2 branch); hosted releases roll continuously.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | One MCP connection for all accounts/tools/apps/automations | executor.sh | 2026-12-12 |
| `ev-002` | Free $0 (3 members), Team $15/member/mo, Enterprise custom | executor.sh/pricing | 2026-12-12 |
| `ev-003` | MIT repo, hosted/local/Docker self-hosted | github.com/UsefulSoftwareCo/executor | 2026-12-12 |
| `ev-004` | YC Summer 2026 company page | ycombinator.com/companies/executor | 2026-12-12 |

**Unknowns:** Hosted data residency and SOC 2 status were not pinned here beyond "on request".
