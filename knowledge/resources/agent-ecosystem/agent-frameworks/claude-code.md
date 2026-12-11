---
schema_version: 2.0.0
id: tech:claude-code
record_revision: 1
kind: developer_tool
name: Claude Code
aliases:
- claude-code
- '@anthropic-ai/claude-code'
summary: Anthropic's agentic coding tool in the terminal that reads and edits codebases, runs shell commands and tools, and handles Git workflows through natural-language sessions.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- coding-agent
- cli-first
- mcp
- terminal
maintainer:
  name: Anthropic
  type: company
  url: https://www.anthropic.com
external_ids:
  github_repo: anthropics/claude-code
  context7_id: /anthropics/claude-code
links:
  official_site: https://code.claude.com
  documentation: https://code.claude.com/docs/en/overview
  repository: https://github.com/anthropics/claude-code
  changelog: https://code.claude.com/docs/en/changelog
  pricing: https://claude.com/pricing
  security_advisories: https://trust.anthropic.com
license:
  spdx: Proprietary
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: freemium
  summary: Proprietary product under Anthropic Commercial Terms; included in Claude subscription plans or billed via Anthropic API usage.
  status: verified
  evidence_ids:
  - ev-001
  - ev-004
  - ev-005
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 for everyone with limited usage every 5 hours and every week.
    - name: Pro
      price_usd_month: 17
      summary: $17 per month with annual subscription ($20 billed monthly) with Claude Code included.
    - name: Max
      price_usd_month: 100
      summary: $100 per month with 5x Pro usage and $100 monthly API credits.
    - name: Ultra
      price_usd_month: 200
      summary: $200 per month with 10x Pro weekly usage and $200 monthly API credits.
    - name: Team Standard seat
      price_usd_month: 20
      summary: $20 per seat/month billed annually ($25 monthly) with more usage than Pro.
    - name: Team Premium seat
      price_usd_month: 100
      summary: $100 per seat/month billed annually ($125 monthly) with 5x Standard seat usage.
    - name: Enterprise
      price_usd_month: null
      summary: Custom seat price plus usage at API rates; contact sales.
platforms:
- linux
- macos
- windows
languages: []
software_status:
  state: active
  replaced_by: null
  note: Terminal coding agent (CLI) with headless/SDK modes and IDE integrations; distinct from the plugin-format record.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 2.1.345
  lts: null
  tracked_majors:
  - major: '2'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You want an autonomous terminal agent that explores a repo, edits multiple files, runs commands/tests, and iterates with tool approvals.
    evidence_ids:
    - ev-002
  - statement: You need headless CI/scripted runs and MCP tool integration from a first-party Anthropic client.
    evidence_ids:
    - ev-002
    - ev-003
  avoid_when:
  - statement: You need an OSI-licensed agent you can redistribute or fully self-host (consider Codex/Aider).
    evidence_ids:
    - ev-001
  - statement: Policy forbids sending codebase context to Anthropic's API.
    evidence_ids:
    - ev-004
  tradeoffs:
  - statement: Deep first-party integration with Anthropic models, plugins, and MCP, traded against proprietary terms and per-usage/subscription cost.
    evidence_ids:
    - ev-002
    - ev-004
relationships:
- target_id: tech:anthropic-api
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Claude Code sessions run against Anthropic models/APIs (subscription or API billing).
  status: verified
  evidence_ids:
  - ev-002
  - ev-004
- target_id: plugin:claude-code-plugins
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Claude Code is the host product for the .claude-plugin packaging format recorded separately.
  status: verified
  evidence_ids:
  - ev-003
- target_id: resource:mcp-specification
  relation: integrates_with
  source_version_range: null
  target_version_range: null
  conditions: Claude Code connects external MCP servers as tools inside sessions.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - workspace_filesystem
  - shell_execution
  - outbound_https_anthropic_api
  trust_notes: Tool and shell permissions default to user-level access; use permission modes, deny rules, and sandboxed environments for untrusted repositories.
evidence:
- id: ev-001
  claim: anthropics/claude-code LICENSE states Copyright Anthropic PBC, use subject to Anthropic Commercial Terms; latest GitHub release v2.1.345 (2026-12-10).
  source_url: https://github.com/anthropics/claude-code/releases/tag/v2.1.345
  source_tier: tier1_official_primary
  version_scope: 2.1.345
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Claude Code docs describe a terminal agentic coding tool that understands the codebase, executes tasks, and handles Git workflows.
  source_url: https://code.claude.com/docs/en/overview
  source_tier: tier1_official_primary
  version_scope: 2.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official changelog at code.claude.com/docs/en/changelog lists versioned Claude Code releases and feature changes.
  source_url: https://code.claude.com/docs/en/changelog
  source_tier: tier1_official_primary
  version_scope: 2.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official Claude pricing page lists Claude Code among paid plan features (Pro/Max etc.) alongside API-billed usage.
  source_url: https://claude.com/pricing
  source_tier: tier1_official_primary
  version_scope: 2.x
  observed_at: '2026-12-11'
- id: ev-005
  claim: Official Claude pricing page lists Free, Pro at $17 per month billed annually, Max at $100, Ultra at $200, Team seats at $20 and $100 per seat/month billed annually, and Enterprise custom pricing, with Claude Code included in paid plans.
  source_url: https://claude.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
unknowns:
- 'Rapid release cadence: pin or auto-update deliberately in managed deployments; exact plan quotas change frequently.'
spec:
  interface: cli
  install_methods:
  - native-installer
  - npm
  primary_workflows:
  - agentic_coding
  - code_editing
  - shell_tool_execution
  - mcp_tool_use
  - git_workflows
  config_files:
  - CLAUDE.md
  - ~/.claude/settings.json
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: null
---

# Claude Code

## Overview
Claude Code is Anthropic's proprietary agentic coding tool running in the terminal. It explores a codebase, edits files, runs shell commands and tests, uses MCP servers and plugins, and iterates on tasks described in natural language, with interactive approval gates and a headless mode for scripting/CI. This record covers the product itself; the `.claude-plugin` extension format is recorded separately as `plugin:claude-code-plugins`.

## When to use
- Multi-file agentic coding tasks in a terminal-first workflow.
- Scripted/headless runs and MCP-powered tool use backed by Anthropic models.

## When to avoid
- Redistribution or fully offline/self-hosted needs (proprietary, API-backed).
- Teams unwilling to send codebase context to Anthropic.

## Installation and setup
```bash
curl -fsSL https://claude.ai/install.sh | bash
# or: npm install -g @anthropic-ai/claude-code
claude --version
```

## Configuration and usage
Run `claude` inside a repository, describe the task, and approve tool calls as they are proposed. Project memory lives in `CLAUDE.md`; user settings in `~/.claude/settings.json`. Use `-p` headless mode for CI automation.

## Limitations and trade-offs
- Proprietary Commercial Terms apply; the GitHub repo publishes binaries/changelog, not an OSI licence.
- Fast release cadence can change behaviour under managed fleets unless versions are pinned.

## Security and trust
- Shell/edit tools run with your OS-user privileges; review proposed commands in untrusted repos.
- Keep API keys/subscription tokens out of committed config; prefer OS keychain/env injection.

## Version notes
Latest verified stable is `2.1.345` (GitHub release `v2.1.345`, 2026-12-10; official changelog at code.claude.com/docs/en/changelog).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Proprietary Commercial Terms; release 2.1.345 | anthropics/claude-code releases | 2026-12-11 |
| `ev-002` | Terminal agentic coding product overview | code.claude.com/docs/en/overview | 2026-12-11 |
| `ev-003` | Versioned official changelog | code.claude.com/docs/en/changelog | 2026-12-11 |
| `ev-004` | Subscription/API pricing including Claude Code | claude.com/pricing | 2026-12-11 |
| `ev-005` | Claude Free through Enterprise plan prices incl. Claude Code access | Claude pricing | 2026-12-11 |

**Unknowns:** Plan quotas and pricing change frequently; verify before budgeting.
