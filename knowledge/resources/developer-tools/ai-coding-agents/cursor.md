---
schema_version: 2.0.0
id: tech:cursor
record_revision: 3
kind: developer_tool
name: Cursor
aliases:
- cursor
- Cursor IDE
summary: Anysphere's commercial AI-first code editor (VS Code-based) combining agent mode, codebase chat, tab completion, and MCP tool support in a GUI IDE.
primary_category: developer-tools
subcategory: ai-coding-agents
tags:
- editor
- coding-agent
- desktop
maintainer:
  name: Anysphere
  type: company
  url: https://cursor.com
external_ids: {}
links:
  official_site: https://cursor.com
  documentation: https://docs.cursor.com
  repository: https://github.com/cursor/cursor
  changelog: https://cursor.com/changelog
  pricing: https://cursor.com/pricing
  security_advisories: null
license:
  spdx: Proprietary
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: freemium
  summary: Proprietary commercial product with a free tier and paid individual/team plans including metered model usage (see cursor.com/pricing).
  status: verified
  evidence_ids:
  - ev-001
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0; limited included usage.
    - name: Plus
      price_usd_month: 8
      summary: $8/mo monthly ($80/yr annual); base included usage.
    - name: Premium
      price_usd_month: 30
      summary: $30/mo monthly ($300/yr annual); 4x Plus included usage.
    - name: Super
      price_usd_month: 100
      summary: $100/mo monthly ($1,000/yr annual); 15x Plus included usage.
    - name: Ultra
      price_usd_month: 200
      summary: $200/mo monthly ($2,000/yr annual); 50x Plus included usage.
    - name: Teams
      price_usd_month: null
      summary: $30, $100, or $200 per seat/mo matching the seat's tier (Premium/Super/Ultra); included usage matches seat tier.
platforms:
- linux
- macos
- windows
languages: []
software_status:
  state: active
  replaced_by: null
  note: Continuously updated commercial AI IDE; shipped as rolling desktop releases rather than a pinned semver train.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: rolling
  latest_stable: '3.34'
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: You want a GUI AI IDE with agents, codebase-aware chat, and tab autocomplete in one editor (VS Code-compatible extensions/settings).
    evidence_ids:
    - ev-002
    - ev-003
  - statement: Your team standardises on per-seat AI IDE plans with managed rules/MCP support.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need an OSI-licensed, fully reproducible editor build or pinned offline updates.
    evidence_ids:
    - ev-001
  - statement: Policy forbids sending code context to a vendor's model routing (consider self-hosted Continue/Ollama).
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Polished agent UX and fast model routing, traded against proprietary terms, subscription cost, and rolling forced updates.
    evidence_ids:
    - ev-001
    - ev-003
relationships:
- target_id: tech:vscode
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Cursor is a VS Code-derived AI editor; VS Code is the upstream general editor without Cursor's built-in agent billing.
  status: verified
  evidence_ids:
  - ev-002
- target_id: plugin:continue
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both bring agents into editors; Cursor is a full proprietary IDE, Continue is an open-source extension for stock VS Code/JetBrains.
  status: verified
  evidence_ids:
  - ev-002
- target_id: resource:mcp-specification
  relation: integrates_with
  source_version_range: null
  target_version_range: null
  conditions: Cursor supports configuring MCP servers for agent tool use in the IDE.
  status: verified
  evidence_ids:
  - ev-003
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - workspace_filesystem
  - shell_execution
  - outbound_https_cursor_api
  trust_notes: Agent tools and terminal run with user privileges; review .cursor rules/MCP server configs in cloned repos and keep API keys in secret storage.
evidence:
- id: ev-001
  claim: Official Cursor pricing page lists Free and paid plans for the proprietary Cursor product (cursor.com/pricing).
  source_url: https://cursor.com/pricing
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Cursor changelog documents numbered interface/agent releases (e.g. 2.0, 3.0, 3.4) and ongoing feature rollouts.
  source_url: https://cursor.com/changelog
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official Cursor docs describe MCP server configuration and agent features in the Cursor IDE (docs.cursor.com).
  source_url: https://docs.cursor.com/context/model-context-protocol
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-11'
unknowns:
- Official changelog mixes numbered (3.x) and date-based slugs with continuous rollouts; no single pinned semver latest is recorded here.
- Plan prices and included usage change frequently; check cursor.com/pricing before budgeting.
spec:
  interface: gui
  install_methods:
  - installer
  primary_workflows:
  - ai_code_editing
  - agentic_coding
  - codebase_chat
  - tab_autocomplete
  - mcp_tool_use
  config_files:
  - .cursor/rules
  - .cursorrules
  ci_integration: null
  offline_capable: false
  lsp_or_ide_support: true
---

# Cursor

## Overview
Cursor is Anysphere's commercial AI-first editor: a VS Code-derived GUI IDE with built-in coding agents, codebase-aware chat, Tab autocomplete, background agents, and MCP server support. Teams buy per-seat plans (with a free tier) rather than self-hosting the editor.

## When to use
- GUI-first development wanting agents plus autocomplete without leaving the editor.
- Teams adopting managed AI-IDE subscriptions with project rules and MCP servers.

## When to avoid
- Offline/reproducible or OSI-licensed editor requirements.
- Bring-your-own-local-model-only setups (prefer Continue + Ollama in stock VS Code).

## Installation and setup
```bash
# Download the installer for your OS from https://cursor.com
# (Linux/macOS/Windows builds track the rolling release train)
```

## Configuration and usage
Open a project, configure rules under `.cursor/rules`, connect MCP servers in Cursor settings, and use Agent/Chat/Tab modes. Manage seats, privacy mode, and model routing from Cursor account settings.

## Limitations and trade-offs
- Rolling releases: the official changelog mixes numbered releases (2.0, 3.0, 3.4...) and date-slug posts, so this record pins no semver.
- Proprietary terms and usage-metered plans; costs vary by model/seat tier.

## Security and trust
- Agent/terminal tools run locally with your privileges; audit repository `.cursor` configs and MCP commands.
- Enable privacy controls according to your code-handling policy before indexing private repos.

## Version notes
Recorded as `rolling` with no pinned `latest_stable`: Cursor ships continuous desktop updates and its public changelog mixes numbered and date-based entries, so no single semver train is honestly pinnable here.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Free and paid proprietary plans | cursor.com/pricing | 2026-12-11 |
| `ev-002` | Numbered and rolling changelog releases | cursor.com/changelog | 2026-12-11 |
| `ev-003` | MCP and agent IDE features | docs.cursor.com | 2026-12-11 |

**Unknowns:** No pinned version; pricing/quotas change frequently.
