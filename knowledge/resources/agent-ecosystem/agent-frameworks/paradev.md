---
schema_version: "2.0.0"
id: "tech:paradev"
record_revision: 4
kind: "developer_tool"
name: "Paradev"
aliases: ["ParadevAI"]
summary: "Local-first desktop workspace for running many CLI coding agents in parallel, each in its own Git worktree, with diff/PR review and optional cloud workspaces and automations."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["desktop", "coding-agent", "cli-first", "mcp", "y-combinator"]
maintainer:
  name: "Paradev"
  type: "company"
  url: "https://paradev.com"
external_ids:
  github_repo: "paradevai/paradev"
links:
  official_site: "https://paradev.com"
  documentation: "https://docs.paradev.com"
  repository: "https://github.com/Paradevai/paradev"
  changelog: "https://paradev.com/changelog"
  pricing: "https://paradev.com/pricing"
  security_advisories: null
license:
  spdx: MIT
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free local tier plus per-seat paid plans; Paradev never proxies model calls, so agent subscriptions/API keys are yours on every plan."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0, 1 user, local workspaces, desktop app and CLI."
    - name: "Pro"
      price_usd_month: 20
      summary: "$20 per user/month ($16 billed yearly), up to 5 members, remote access, automations, mobile, Linear/Slack integrations."
    - name: "Team"
      price_usd_month: 60
      summary: "$60 per user/month ($54 billed yearly), unlimited members, cloud workspaces (150 hours/1,200 GB-hours per seat/month shared)."
    - name: "Ultra"
      price_usd_month: 200
      summary: "$200 per user/month, unlimited members, cloud workspaces (500 hours/4,000 GB-hours per seat/month shared)."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom annual pricing; SAML SSO & SCIM, audit logs, SOC 2 Type II report, uptime SLA, priority support."
platforms: ["macos", "linux", "ios", "android"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Desktop app runs locally (macOS and Linux AppImage; Windows not yet available per homepage); cloud workspaces are a paid option where your machine need not stay online."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "You need to run several CLI coding agents (Claude Code, Codex, OpenCode, any terminal agent) at once on one repo without them editing the same files."
      evidence_ids: ["ev-001"]
    - statement: "You want programmatic control (CLI, TypeScript SDK, MCP server) to launch agents, manage workspaces/terminals, and track tasks from scripts or other agents."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You need a single coding agent only — Paradev is the workspace/orchestration layer, not an agent itself."
      evidence_ids: ["ev-001"]
    - statement: "You need process sandboxing per task: worktrees separate files but do not sandbox processes or prevent merge conflicts, per the homepage."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Parallel agents with per-task worktrees and one review surface, traded against your own agent subscriptions and GB-hour cloud-workspace metering on paid plans."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:openwork"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Paradev is a local-first desktop workspace running many CLI coding agents in parallel worktrees, while OpenWork is a desktop app built on OpenCode running agents on local files."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:cursor"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Paradev orchestrates CLI coding agents in desktop workspaces while Cursor is an AI code editor."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:claude-code"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Paradev orchestrates CLI coding agents in separate Git worktrees, a workflow Claude Code sessions can run inside."
    status: "verified"
    evidence_ids: ["ev-001"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_filesystem", "git_credentials", "agent_cli_credentials", "outbound_https"]
  trust_notes: "Repos, worktrees, terminal output, and sessions stay local by default and Paradev does not proxy API calls per pricing FAQ; agents run with your OS-user privileges, so gate untrusted repos/prompts and keep BYO keys out of committed config."
evidence:
  - id: "ev-001"
    claim: "Official Paradev homepage describes a local-first desktop workspace orchestrating CLI coding agents, each task in its own Git worktree, with diff/PR review, CLI, TypeScript SDK, and MCP server."
    source_url: "https://paradev.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free $0, Pro $20/user/month ($16 yearly), Team $60 ($54 yearly), Ultra $200, and Enterprise custom; cloud workspaces metered in GB-hours."
    source_url: "https://paradev.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Paradev in the Spring 2026 batch (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/paradev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official ParadevAI/Paradev LICENSE.md file states the MIT License terms for the Paradev repository."
    source_url: "https://raw.githubusercontent.com/ParadevAI/Paradev/main/LICENSE.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact open-source license identifier was not pinned here (record policy) despite open-source claims on the homepage; verify in the GitHub repo before redistribution."
  - "Windows desktop availability was listed as not yet available on the homepage; re-check before planning Windows fleets."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew"]
  primary_workflows: ["parallel_coding_agents", "agentic_coding", "git_worktree_isolation", "diff_and_pr_review", "automations", "mcp_tool_use"]
  config_files: []
  ci_integration: null
  offline_capable: null
  lsp_or_ide_support: null
---

# Paradev

## Overview
Paradev (formerly Superset, unrelated to Apache Superset) is a local-first desktop workspace for orchestrating any CLI-based coding agent — Claude Code, OpenCode, Codex, and others — in a chat interface or terminal beside a Changes pane, PR pane, file editor, and in-app browser. Each task runs in its own Git worktree and branch so many agents can work side by side on one repository; sessions persist across restarts. A CLI, TypeScript SDK, and MCP server drive it programmatically, paid plans add remote hosts, scheduled/event automations, mobile apps, and cloud workspaces, and model calls are never proxied (bring your own agent subscriptions/keys).

## When to use
- You need to run several CLI coding agents (Claude Code, Codex, OpenCode, any terminal agent) at once on one repo without them editing the same files.
- You want programmatic control (CLI, TypeScript SDK, MCP server) to launch agents, manage workspaces/terminals, and track tasks from scripts or other agents.

## When to avoid
- You need a single coding agent only — Paradev is the workspace/orchestration layer, not an agent itself.
- You need process sandboxing per task: worktrees separate files but do not sandbox processes or prevent merge conflicts, per the homepage.

## Installation and setup
Download the desktop app for macOS or Linux from the official site, or install the CLI via Homebrew:

```bash
brew install paradevai/tap/paradev
# alternative: curl -fsSL https://paradev.com/cli/install.sh | sh
```

## Configuration and usage
Open a repository, create a workspace/task, pick an agent, and give it a prompt; each task gets its own worktree/branch while you monitor sessions and review diffs in the Changes pane before committing/pushing/opening PRs. For automation, drive workspaces, agents, automations, and terminals through the MCP server (OAuth or API key) or the TypeScript SDK (`npm install @superset_sh/sdk`).

## Limitations and trade-offs
- Worktree isolation separates files only; concurrent agents can still conflict at merge time and processes are not sandboxed.
- Cloud workspaces meter GB-hours (bigger machines burn hours faster); Windows desktop was listed as not yet available.

## Security and trust
- Repos, worktrees, terminal output, and sessions stay local by default and Paradev does not proxy API calls per the pricing FAQ; agents run with your OS-user privileges, so gate untrusted repos/prompts and keep BYO keys out of committed config.
- The homepage states a completed SOC 2 Type II audit (report via trust.paradev.com); verify scope before relying on it.

## Version notes
- Recorded as `unversioned`: no pinned stable version was verified during this pass; check official releases/changelog before fleet rollout.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Local-first desktop workspace; per-task worktrees; CLI/SDK/MCP | paradev.com | 2026-12-12 |
| `ev-002` | Free $0, Pro $20, Team $60, Ultra $200/user/month, Enterprise custom | paradev.com/pricing | 2026-12-12 |
| `ev-003` | YC Spring 2026 listing | ycombinator.com/companies/paradev | 2026-12-12 |

**Unknowns:** Exact open-source license identifier was not pinned here (record policy); verify in the GitHub repo before redistribution. Windows desktop availability was listed as not yet available on the homepage.
