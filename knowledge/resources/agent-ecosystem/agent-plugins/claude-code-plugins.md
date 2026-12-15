---
schema_version: 2.0.0
id: plugin:claude-code-plugins
record_revision: 2
kind: plugin_extension
name: Claude Code Plugin Architecture
aliases:
  - Claude Code Plugins
  - .claude-plugin
summary: Structured extension packaging format for Claude Code bundling slash commands, agent skills, lifecycle hooks, subagents, and MCP server manifests into one shareable repository.
primary_category: agent-ecosystem
subcategory: agent-plugins
tags:
  - open-standard
  - agent-plugin
  - mcp
  - agent-skill
  - cli-first
  - extensible
maintainer:
  name: Anthropic, PBC
  type: company
  url: https://docs.anthropic.com
external_ids:
  context7_id: /anthropics/claude-code
  github_repo: anthropics/claude-code
links:
  official_site: null
  documentation: https://docs.anthropic.com/en/docs/claude-code/plugins
  repository: https://github.com/anthropics/claude-code/tree/main/plugins
  changelog: https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md
  pricing: null
  security_advisories: https://trust.anthropic.com
license:
  spdx: Proprietary
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Plugin format and open-source community plugins are free to author and install; requires a Claude Code subscription or Anthropic API usage.
  status: verified
  evidence_ids:
    - ev-001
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
  - macos
  - linux
  - windows
languages:
  - Markdown
  - JSON
  - Shell
  - TypeScript
software_status:
  state: active
  replaced_by: null
  note: Distributes reusable teams workflows via .claude-plugin/plugin.json and marketplace catalogs.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 120
versions:
  scheme: unversioned
  latest_stable: "1.0"
  lts: null
  tracked_majors:
    - major: "1"
      status: current
      released_at: null
fit:
  use_when:
    - statement: An engineering team wants to distribute curated MCP servers, slash commands, lifecycle hooks, and skills as one versioned installable bundle for Claude Code.
      evidence_ids:
        - ev-001
    - statement: You want team-wide guardrails (pre-tool-use hooks or post-edit linters) synced cleanly across developer machines.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You only need cross-agent Markdown instructions readable by Cursor, Codex, and Antigravity without Claude-specific hooks (publish a portable SKILL.md or AGENTS.md instead).
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Hooks and bundled MCP servers execute with local developer shell permissions, requiring strict code review before enabling third-party marketplaces.
      evidence_ids:
        - ev-001
relationships:
  - target_id: resource:mcp-specification
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Plugins can declare bundled .mcp.json server definitions.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: resource:agentskills-spec
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Plugins can ship SKILL.md skill folders alongside hooks and commands.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:anthropic-api
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Claude Code plugins run inside Claude Code sessions backed by Anthropic models and APIs.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - shell_execution
    - filesystem_read
    - filesystem_write
  trust_notes: Audit every hook script and .mcp.json command in a plugin before installing; pin plugin marketplace repos to vetted commits or internal org forks.
evidence:
  - id: ev-001
    claim: Claude Code plugins package commands, agents, skills, hooks, and MCP servers via .claude-plugin/plugin.json.
    source_url: https://docs.anthropic.com/en/docs/claude-code/plugins
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-002
    claim: Official changelog or releases page for Claude Code Plugin Architecture lists versioned releases and changes.
    source_url: https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: 2026-12-11
  - id: ev-003
    claim: Official repository for Claude Code Plugin Architecture contains source code, README, and project documentation.
    source_url: https://github.com/anthropics/claude-code
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official security page for Claude Code Plugin Architecture provides the project vulnerability reporting and advisory channel.
    source_url: https://trust.anthropic.com
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: Official Claude pricing page lists Free, Pro at $17 per month billed annually, Max at $100, Ultra at $200, Team seats at $20 and $100 per seat/month billed annually, and Enterprise custom pricing.
    source_url: https://claude.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
unknowns:
  - Cross-vendor convergence between Claude Code plugin manifests and other coding-agent extension registries is still evolving.
spec:
  host_product_id: claude-code
  extension_format: .claude-plugin/plugin.json + skills/hooks/commands/.mcp.json
  install_method: /plugin install <plugin-name>@<marketplace>
  marketplace_url: https://docs.anthropic.com/en/docs/claude-code/plugin-marketplaces
  permissions_manifest:
    - hooks
    - mcp_servers
    - commands
    - skills
  config_keys:
    - name
    - version
    - description
    - commands
    - agents
    - hooks
    - mcpServers
---

# Claude Code Plugin Architecture

## Overview
Claude Code plugins package reusable coding-agent extensions into a single versioned directory containing `.claude-plugin/plugin.json`, slash commands, subagent definitions, `SKILL.md` skills, lifecycle hooks, and `.mcp.json` server definitions. Engineering organizations use plugins to distribute standard tooling and guardrails across teams.

## When to use
- Packaging an internal engineering workflow combining a custom MCP server, automated post-edit formatting hooks, and domain skills into one install command.
- Sharing versioned extensions across repositories without copy-pasting `.claude/` folders.

## When to avoid
- Writing purely vendor-neutral instructions for teams using multiple heterogeneous coding agents (use `AGENTS.md` and standard `agentskills.io` `SKILL.md` bundles instead).

## Installation and setup
```bash
# Inside Claude Code CLI:
/plugin marketplace add your-org/agent-plugins
/plugin install toolchain-helper@your-org
```

## Configuration and usage
```json
{
  "name": "toolchain-helper",
  "version": "1.0.0",
  "description": "Internal engineering checks and MCP catalog bundle",
  "mcpServers": "./.mcp.json"
}
```

## Limitations and trade-offs
- Plugin hooks and MCP command bindings are host-specific to Claude Code, whereas pure Markdown skills remain portable across multiple agent hosts.
- Over-installing noisy plugins bloats slash commands and hook latency on every tool invocation.

## Security and trust
- Treat third-party plugins as executable code: inspect every shell hook and MCP server command before installation.
- Prefer read-only MCP servers and pin internal marketplace repositories to reviewed releases.

## Version notes
- Plugin manifest `1.0` specification (verified 2026-12-01 via Anthropic Claude Code documentation).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | `.claude-plugin/plugin.json` manifest packaging commands, hooks, skills, and MCP | Anthropic Claude Code docs | 2026-12-01 |
| `ev-002` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-003` | Official repository | GitHub repository | 2026-12-11 |
| `ev-004` | Security advisories | Security advisories | 2026-12-11 |
| `ev-005` | Claude Free through Enterprise plan prices incl. Claude Code access | Claude pricing | 2026-12-11 |

**Unknowns:** Cross-vendor convergence between Claude Code plugin manifests and other coding-agent extension registries is still evolving.
