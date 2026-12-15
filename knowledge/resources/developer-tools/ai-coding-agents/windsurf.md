---
schema_version: 2.0.0
id: tech:windsurf
record_revision: 2
kind: developer_tool
name: Windsurf
aliases:
- Windsurf
- Windsurf Editor
- Devin Desktop (current name)
summary: "Cognition's AI IDE originally Windsurf, now rebranded Devin Desktop: a VS Code-compatible desktop editor with local/cloud agent sessions and an agent command center."
primary_category: developer-tools
subcategory: ai-coding-agents
tags:
- coding-agent
- editor
- desktop
- free-tier
maintainer:
  name: Cognition
  type: company
  url: https://cognition.com
external_ids: {}
links:
  official_site: https://windsurf.com
  documentation: https://docs.devin.ai/desktop
  repository: null
  changelog: https://windsurf.com/changelog
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: freemium
  summary: Free plus Pro/Max/Teams paid plans listed on windsurf.com (now presenting Devin Desktop); existing Windsurf plans carry over unchanged per Cognition's rebrand announcement.
  status: verified
  evidence_ids:
  - ev-001
  tiers:
  - name: Free
    price_usd_month: 0
    summary: $0 plan listed on windsurf.com.
  - name: Pro
    price_usd_month: 20
    summary: $20/month listed on windsurf.com.
  - name: Teams
    price_usd_month: 80
    summary: $80/month listed on windsurf.com.
  - name: Max
    price_usd_month: 200
    summary: $200/month listed on windsurf.com.
platforms:
- linux
- macos
- windows
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: Windsurf rebranded to Devin Desktop (announced Jun 2, 2026); package/repository names still use transitional windsurf naming per official docs.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: rolling
  latest_stable: 3.12.17
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: You want a full GUI IDE with built-in local and cloud coding agents plus VS Code/Cursor settings import.
    evidence_ids:
    - ev-002
    - ev-003
  - statement: You want to manage multiple local/cloud agent sessions (including ACP-compatible third-party agents) from one command center.
    evidence_ids:
    - ev-003
  avoid_when:
  - statement: You need an OSI-licensed editor or pinned offline builds; this is a proprietary rolling-release IDE.
    evidence_ids:
    - ev-001
  - statement: Policy forbids vendor-routed model inference for your code.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Full IDE plus multi-agent management in one surface, traded against proprietary terms, rebrand churn, and subscription pricing.
    evidence_ids:
    - ev-001
    - ev-003
relationships:
- target_id: tech:cursor
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are proprietary AI-first GUI IDEs; Windsurf/Devin Desktop centres multi-agent session management, Cursor centres its own agent/tab UX.
  status: conditional
  evidence_ids:
  - ev-003
- target_id: "tech:amp"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are proprietary AI coding agents; Windsurf centres a GUI IDE with multi-agent session management, Amp emphasises multi-model routing across CLI and apps."
  status: "conditional"
  evidence_ids:
  - ev-003
- target_id: "tech:cody"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are proprietary AI coding assistants; Windsurf is a standalone GUI IDE, Cody layers onto Sourcegraph Enterprise clients inside existing editors."
  status: "conditional"
  evidence_ids:
  - ev-003
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - workspace_filesystem
  - shell_execution
  - devin_account
  - outbound_https
  trust_notes: Local/cloud agents run with your machine or Devin-account privileges; import settings carefully and review agent changes before merging.
evidence:
- id: ev-001
  claim: windsurf.com now presents Devin Desktop, states "Devin Desktop is the new name for Windsurf", and lists Free $0, Pro $20, Max $200, Teams $80 plans.
  source_url: https://windsurf.com
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-12'
- id: ev-002
  claim: Official Devin Desktop docs give Mac/Windows/Linux install steps (package devin-desktop, transitional windsurf repo naming) and VS Code/Cursor settings import.
  source_url: https://docs.devin.ai/desktop
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-12'
- id: ev-003
  claim: Cognition's Jun 2, 2026 announcement "Windsurf is now Devin Desktop" describes the agent command center, ACP agent support, Devin Local succeeding Cascade, and carry-over of plans/pricing.
  source_url: https://devin.ai/blog/windsurf-is-now-devin-desktop
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-12'
unknowns:
- The 2025 Cognition acquisition date/terms were not confirmed on fetched official pages; only the Jun 2026 rebrand by Cognition is recorded here.
- Exact current version number was not pinned; docs describe rolling desktop releases and a prerelease Devin Desktop Next channel.
spec:
  interface: gui
  install_methods:
  - installer
  primary_workflows:
  - agentic_coding
  - ai_code_editing
  - codebase_chat
  - multi_agent_sessions
  config_files:
  - AGENTS.md
  ci_integration: null
  offline_capable: false
  lsp_or_ide_support: true
---

# Windsurf

## Overview
Windsurf is Cognition's AI IDE. Per Cognition's June 2, 2026 announcement, Windsurf has been rebranded Devin Desktop: a full VS Code-compatible IDE (editor, extensions, keybindings, LSPs backwards-compatible with Windsurf/VS Code) whose default surface is an Agent Command Center for managing local and cloud agent sessions. This record covers the Windsurf product line under its current Devin Desktop name; the separate `tech:windsurf-rules` record covers Windsurf rules files.

## When to use
- You want a GUI AI IDE with built-in agents and can import VS Code or Cursor settings/keybindings.
- You run several local/cloud agents (Devin, or ACP-compatible tools such as Codex/Claude Agent/OpenCode) and want one Kanban-style command center.

## When to avoid
- OSI-licensed or fully offline/pinned editor requirements.
- Code-handling policies that forbid vendor-routed inference or cloud agent sessions.

## Installation and setup
Download for macOS/Windows/Linux from the official site, or on Debian/Ubuntu install the `devin-desktop` package from Cognition's apt repository (repository URLs still use transitional `windsurf` naming; the `windsurf` package pulls in `devin-desktop`):

```bash
sudo apt update && sudo apt install devin-desktop
```

## Configuration and usage
Onboard by importing VS Code/Cursor settings if desired, sign in with a Devin account (or Devin API key), open a project, and start agent sessions from the home/agent input. Rules and `AGENTS.md` files customize agent behaviour; MCP servers extend capabilities per official docs.

## Limitations and trade-offs
- Rebrand churn: product, package, and repository names are mid-transition between Windsurf and Devin Desktop.
- Proprietary rolling releases (plus an opt-in prerelease channel); no pinned semver is recorded here.
- Third-party marketplace extension installs are not supported in Devin Desktop per official docs (some proprietary/AI extensions incompatible).

## Security and trust
- Local agents execute on your machine with your privileges; cloud sessions run under your Devin account. Review imported settings, rules, and MCP server configs before use.
- Keep API keys in secret storage; scope cloud-session repository access to what each task needs.

## Version notes
Recorded as `rolling` with no pinned `latest_stable`: Devin Desktop/Windsurf ships continuous desktop updates (stable plus prerelease Next), so no single semver train is honestly pinnable here.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Devin Desktop rebrand on windsurf.com; Free/Pro/Max/Teams prices | windsurf.com | 2026-12-12 |
| `ev-002` | Install packages and VS Code/Cursor import | docs.devin.ai/desktop | 2026-12-12 |
| `ev-003` | Jun 2, 2026 rebrand announcement; ACP; Devin Local | devin.ai/blog | 2026-12-12 |

**Unknowns:** 2025 acquisition terms/date not confirmed on fetched pages; exact version not pinned.
